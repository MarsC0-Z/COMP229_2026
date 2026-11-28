import { useState } from 'react';

// Shared add/edit form for projects and qualifications (same fields).
// It's a controlled form: every input's value lives in React state.
const emptyItem = { title: '', firstname: '', lastname: '', email: '', completion: '', description: '' };

// <input type="date"> needs "YYYY-MM-DD"; the API sends a full ISO date.
const toDateInput = (value) => (value ? String(value).slice(0, 10) : '');

export default function ItemForm({ initial, onSubmit, onCancel, submitLabel = 'Save' }) {
  const [values, setValues] = useState(() => ({
    ...emptyItem,
    ...initial,
    completion: toDateInput(initial?.completion),
  }));
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');
    setSaving(true);
    try {
      const { title, firstname, lastname, email, completion, description } = values;
      await onSubmit({ title, firstname, lastname, email, completion: completion || null, description });
    } catch (err) {
      setError(err.message);
      setSaving(false);
    }
  }

  return (
    <form className="contact-form item-form" onSubmit={handleSubmit}>
      <label>Title<input name="title" value={values.title} onChange={handleChange} required /></label>
      <div className="form-row">
        <label>First name<input name="firstname" value={values.firstname} onChange={handleChange} /></label>
        <label>Last name<input name="lastname" value={values.lastname} onChange={handleChange} /></label>
      </div>
      <div className="form-row">
        <label>Email<input name="email" type="email" value={values.email} onChange={handleChange} /></label>
        <label>Completion date<input name="completion" type="date" value={values.completion} onChange={handleChange} /></label>
      </div>
      <label>Description<textarea name="description" rows="4" value={values.description} onChange={handleChange} /></label>
      {error && <p className="form-error" role="alert">{error}</p>}
      <div className="form-actions">
        <button className="button button-primary" type="submit" disabled={saving}>
          {saving ? 'Saving…' : submitLabel}
        </button>
        <button className="button button-secondary" type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}
