export const sampleSchema = {
  type: 'default',
  components: [
    { key: 'name', label: 'Full Name', type: 'textfield', validate: { required: true } },
    { key: 'email', label: 'Email', type: 'textfield', validate: { required: true } },
    {
      key: 'department',
      label: 'Department',
      type: 'select',
      values: [
        { label: 'Engineering', value: 'engineering' },
        { label: 'HR', value: 'hr' },
        { label: 'Sales', value: 'sales' }
      ]
    },
    { key: 'submit', label: 'Submit', type: 'button', action: 'submit' }
  ]
};

export const sampleSubmissionData = {
  name: 'Shubhradeep',
  email: 'shubhradeep@example.com',
  department: 'engineering'
};