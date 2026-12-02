import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { getAllForms } from '../../services/forms/mockFormsApi';

export default function FormsListPage() {
  const [forms, setForms] = useState(null);

  useEffect(() => {
    getAllForms().then(setForms);
  }, []);

  if (forms === null) return <p style={{ padding: 16 }}>Loading…</p>;

  if (forms.length === 0) {
    return (
      <div style={{ padding: 16 }}>
        <p>No forms saved yet.</p>
        <Link to="/builder">Create your first form →</Link>
      </div>
    );
  }

  return (
    <div style={{ padding: 16 }}>
      <h2>Saved Forms</h2>
      <ul style={{ listStyle: 'none', padding: 0 }}>
        {forms.map(form => (
          <li key={form.id} style={{ padding: '8px 0', borderBottom: '1px solid #eee' }}>
            <strong>{form.name}</strong>{' '}
            <Link to={`/forms/${form.id}/fill`}>Fill out</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}