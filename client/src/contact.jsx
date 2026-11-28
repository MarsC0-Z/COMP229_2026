import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createItem } from './api/api.js';
import { useAuth } from './auth/AuthContext.jsx';
import useCollection from './useCollection.js';

const emptyForm = { firstname: '', lastname: '', email: '', phone: '', message: '' };

export default function Contact() {
	const navigate = useNavigate();
	const { isAdmin } = useAuth();
	// Controlled form: React state holds every field's value.
	const [form, setForm] = useState(emptyForm);
	const [error, setError] = useState('');
	const [sending, setSending] = useState(false);

	function handleChange(event) {
		const { name, value } = event.target;
		setForm((current) => ({ ...current, [name]: value }));
	}

	async function handleSubmit(event) {
		event.preventDefault();
		setError('');
		setSending(true);
		try {
			// POST /api/contacts saves the message in MongoDB.
			await createItem('contacts', form);
			setForm(emptyForm);
			navigate('/', { state: { contactSubmission: { firstName: form.firstname } } });
		} catch (err) {
			setError(err.message);
			setSending(false);
		}
	}

	return (
		<main className="page-content detail-page contact-page">
			<p className="eyebrow">Get in touch</p>
			<div className="page-heading-row">
				<h1 className="page-title">Have a good<br /><span>idea in mind?</span></h1>
				<p className="page-intro">Questions, project ideas, or just saying hello are all welcome.</p>
			</div>
			<div className="contact-layout">
				<aside className="contact-panel">
					<p className="eyebrow">Contact details</p>
					<h2>Let&apos;s start<br />a conversation.</h2>
					<div className="contact-detail"><span className="contact-icon" aria-hidden="true">@</span><div><span>Email</span><strong>Add your email address</strong></div></div>
					<div className="contact-detail"><span className="contact-icon" aria-hidden="true">+</span><div><span>Phone</span><strong>Add your contact number</strong></div></div>
					<div className="contact-detail"><span className="contact-icon" aria-hidden="true">⌖</span><div><span>Location</span><strong>Add your city or region</strong></div></div>
					<p className="contact-aside-note">Messages sent with this form are saved securely and read by the site owner.</p>
				</aside>
				<form className="contact-form" onSubmit={handleSubmit}>
					<div className="form-heading"><span>01 / YOUR DETAILS</span><p>Tell me how to reach you.</p></div>
					<div className="form-row">
						<label>First name<input name="firstname" value={form.firstname} onChange={handleChange} autoComplete="given-name" required /></label>
						<label>Last name<input name="lastname" value={form.lastname} onChange={handleChange} autoComplete="family-name" required /></label>
					</div>
					<div className="form-row">
						<label>Email address<input name="email" type="email" value={form.email} onChange={handleChange} autoComplete="email" required /></label>
						<label>Contact number<input name="phone" type="tel" value={form.phone} onChange={handleChange} autoComplete="tel" /></label>
					</div>
					<label>Message<textarea name="message" rows="5" value={form.message} onChange={handleChange} required /></label>
					{error && <p className="form-error" role="alert">{error}</p>}
					<button className="button button-primary form-submit" type="submit" disabled={sending}>
						{sending ? 'Sending…' : 'Send message'} <span aria-hidden="true">↗</span>
					</button>
				</form>
			</div>

			{isAdmin && <ContactMessages />}
		</main>
	);
}

// Admin-only list of saved messages with edit and delete (GET/PUT/DELETE /api/contacts).
function ContactMessages() {
	const { items: messages, loading, error, update, remove } = useCollection('contacts');
	const [editingId, setEditingId] = useState(null);
	const [draft, setDraft] = useState(emptyForm);
	const [actionError, setActionError] = useState('');

	function startEdit(message) {
		setEditingId(message._id);
		setDraft({ ...emptyForm, ...message });
		setActionError('');
	}

	function handleDraftChange(event) {
		const { name, value } = event.target;
		setDraft((current) => ({ ...current, [name]: value }));
	}

	async function saveEdit(event) {
		event.preventDefault();
		try {
			const { firstname, lastname, email, phone, message } = draft;
			await update(editingId, { firstname, lastname, email, phone, message });
			setEditingId(null);
		} catch (err) {
			setActionError(err.message);
		}
	}

	async function handleDelete(message) {
		if (!window.confirm(`Delete the message from ${message.firstname} ${message.lastname}?`)) return;
		setActionError('');
		try {
			await remove(message._id);
		} catch (err) {
			setActionError(err.message);
		}
	}

	return (
		<section className="admin-section">
			<div className="admin-bar"><span>Admin · messages received ({messages.length})</span></div>
			{loading && <p className="status-message">Loading messages…</p>}
			{error && <p className="form-error" role="alert">{error}</p>}
			{actionError && <p className="form-error" role="alert">{actionError}</p>}
			{!loading && !error && messages.length === 0 && <p className="status-message">No messages yet.</p>}
			<div className="message-list">
				{messages.map((message) => (
					<article className="message-card" key={message._id}>
						{editingId === message._id ? (
							<form className="contact-form item-form" onSubmit={saveEdit}>
								<div className="form-row">
									<label>First name<input name="firstname" value={draft.firstname} onChange={handleDraftChange} required /></label>
									<label>Last name<input name="lastname" value={draft.lastname} onChange={handleDraftChange} required /></label>
								</div>
								<div className="form-row">
									<label>Email<input name="email" type="email" value={draft.email} onChange={handleDraftChange} required /></label>
									<label>Phone<input name="phone" value={draft.phone || ''} onChange={handleDraftChange} /></label>
								</div>
								<label>Message<textarea name="message" rows="3" value={draft.message || ''} onChange={handleDraftChange} /></label>
								<div className="form-actions">
									<button className="button button-primary" type="submit">Save changes</button>
									<button className="button button-secondary" type="button" onClick={() => setEditingId(null)}>Cancel</button>
								</div>
							</form>
						) : (
							<>
								<h3>{message.firstname} {message.lastname}</h3>
								<p className="message-meta">{message.email}{message.phone ? ` · ${message.phone}` : ''}</p>
								{message.message && <p>{message.message}</p>}
								<div className="item-actions">
									<button className="button button-secondary" type="button" onClick={() => startEdit(message)}>Edit</button>
									<button className="button button-danger" type="button" onClick={() => handleDelete(message)}>Delete</button>
								</div>
							</>
						)}
					</article>
				))}
			</div>
		</section>
	);
}
