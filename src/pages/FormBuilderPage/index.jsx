import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FormEditor } from '@bpmn-io/form-js-editor';
import { sampleSchema } from '../../data/sampleSchema';
import { saveForm } from '../../services/forms/mockFormsApi';
import '@bpmn-io/form-js/dist/assets/form-js.css';
import '@bpmn-io/form-js-editor/dist/assets/form-js-editor.css';
import './FormBuilderPage.css';

export default function FormBuilderPage() {
  const containerRef = useRef(null);
  const editorRef = useRef(null);
  const fileInputRef = useRef(null);
  const [saving, setSaving] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const editor = new FormEditor({ container: containerRef.current });
    editorRef.current = editor;
    editor.importSchema(sampleSchema).catch(err => console.error('Import failed', err));
    return () => editor.destroy();
  }, []);

  const handleSave = async () => {
    setSaving(true);
    try {
      const schema = editorRef.current.saveSchema();
      const name = window.prompt('Form name?', 'Untitled Form') || 'Untitled Form';
      const result = await saveForm({ name, schema });
      navigate('/'); // back to the saved forms list
      void result;
    } finally {
      setSaving(false);
    }
  };

  const handleDownload = () => {
    const schema = editorRef.current.saveSchema();
    const blob = new Blob([JSON.stringify(schema, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'form.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportClick = () => fileInputRef.current?.click();

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    try {
      const schema = JSON.parse(await file.text());
      await editorRef.current.importSchema(schema);
    } catch (err) {
      console.error('Invalid schema file', err);
      alert('Could not import — invalid form schema JSON.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div className="builder-page">
      <div className="builder-toolbar">
        <input type="file" accept="application/json" ref={fileInputRef} onChange={handleFileChange} hidden />
        <button className="btn btn--ghost" onClick={handleImportClick}>Import</button>
        <button className="btn btn--ghost" onClick={handleDownload}>Download</button>
        <button className="btn btn--primary" onClick={handleSave} disabled={saving}>
          {saving ? 'Saving…' : 'Save Form'}
        </button>
      </div>
      <div className="builder-editor" ref={containerRef} />
    </div>
  );
}