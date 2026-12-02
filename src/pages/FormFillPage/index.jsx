import { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import FormRenderer from '../../components/forms/FormRenderer';
import { getForm, getSubmission, saveSubmission } from '../../services/forms/mockFormsApi';

export default function FormFillPage() {
  const { formId, submissionId } = useParams();
  const [schema, setSchema] = useState(null);
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    async function load() {
      const form = await getForm(formId);
      setSchema(form.schema);
      if (submissionId) {
        const submission = await getSubmission(submissionId);
        setData(submission.data);
      }
      setLoading(false);
    }
    load();
  }, [formId, submissionId]);

  const handleSubmit = async (values) => {
    await saveSubmission({ formId, data: values });
    setSubmitted(true);
  };

  if (loading) return <p style={{ padding: 16 }}>Loading form…</p>;

  return (
    <div style={{ padding: 16, maxWidth: 700, margin: '0 auto' }}>
      {submitted && <p style={{ color: 'green' }}>Submitted successfully.</p>}
      <FormRenderer schema={schema} data={data} onSubmit={handleSubmit} />
    </div>
  );
}