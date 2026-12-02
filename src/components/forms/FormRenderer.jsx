import { useEffect, useRef, useState } from 'react';
import { Form } from '@bpmn-io/form-js-viewer';
import '@bpmn-io/form-js/dist/assets/form-js.css';

export default function FormRenderer({ schema, data, onSubmit, readOnly = false }) {
  const containerRef = useRef(null);
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    const form = new Form({ container: containerRef.current });
    formRef.current = form;

    form.importSchema(schema, data || {})
      .then(() => {
        if (readOnly) form.setProperty('readOnly', true);
      })
      .catch(err => console.error('Failed to import schema', err));

    const handleSubmit = (e) => {
      setErrors(e.errors);
      if (Object.keys(e.errors).length === 0 && onSubmit) {
        onSubmit(e.data);
      }
    };

    form.on('submit', handleSubmit);

    return () => form.destroy();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [schema]);

  useEffect(() => {
    if (formRef.current && data) {
      formRef.current.setData(data);
    }
  }, [data]);

  const hasErrors = Object.keys(errors).length > 0;

  return (
    <div>
      {hasErrors && (
        <div style={{ background: '#fee2e2', color: '#991b1b', padding: '8px 12px', borderRadius: 4, marginBottom: 12, fontSize: 13 }}>
          Please fix the highlighted fields before submitting.
        </div>
      )}
      <div ref={containerRef} />
    </div>
  );
}