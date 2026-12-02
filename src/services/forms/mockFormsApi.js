const FORMS_KEY = 'mock_form_definitions';
const SUBMISSIONS_KEY = 'mock_form_submissions';

function readStore(key) {
  const raw = localStorage.getItem(key);
  return raw ? JSON.parse(raw) : [];
}

function writeStore(key, data) {
  localStorage.setItem(key, JSON.stringify(data));
}

const delay = (ms = 300) => new Promise(res => setTimeout(res, ms));

export async function saveForm({ name, schema }) {
  await delay();
  const forms = readStore(FORMS_KEY);
  const newForm = { id: Date.now(), name, schema };
  forms.push(newForm);
  writeStore(FORMS_KEY, forms);
  return newForm;
}

export async function getForm(id) {
  await delay();
  const forms = readStore(FORMS_KEY);
  const form = forms.find(f => f.id === Number(id));
  if (!form) throw new Error(`Form ${id} not found`);
  return form;
}

export async function getAllForms() {
  await delay();
  return readStore(FORMS_KEY);
}

export async function saveSubmission({ formId, data }) {
  await delay();
  const submissions = readStore(SUBMISSIONS_KEY);
  const newSubmission = {
    id: Date.now(),
    formId: Number(formId),
    data,
    submittedAt: new Date().toISOString()
  };
  submissions.push(newSubmission);
  writeStore(SUBMISSIONS_KEY, submissions);
  return newSubmission;
}

export async function getSubmission(id) {
  await delay();
  const submissions = readStore(SUBMISSIONS_KEY);
  const submission = submissions.find(s => s.id === Number(id));
  if (!submission) throw new Error(`Submission ${id} not found`);
  return submission;
}