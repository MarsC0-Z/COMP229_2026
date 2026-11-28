import { useState } from 'react';
import { useAuth } from './auth/AuthContext.jsx';
import useCollection from './useCollection.js';
import ItemForm from './ItemForm.jsx';
import formatDate from './formatDate.js';

// Education entries come from /api/qualifications.
export default function Education() {
	const { isAdmin } = useAuth();
	const { items: qualifications, loading, error, create, update, remove } = useCollection('qualifications');
	const [editing, setEditing] = useState(null); // null | 'new' | an _id
	const [actionError, setActionError] = useState('');

	async function handleDelete(item) {
		if (!window.confirm(`Delete "${item.title}"?`)) return;
		setActionError('');
		try {
			await remove(item._id);
		} catch (err) {
			setActionError(err.message);
		}
	}

	return (
		<main className="page-content detail-page">
			<p className="eyebrow">Education & qualifications</p>
			<div className="page-heading-row">
				<h1 className="page-title">Learning is<br /><span>part of the work.</span></h1>
				<p className="page-intro">Formal study and ongoing learning that shape how I build.</p>
			</div>

			{isAdmin && (
				<div className="admin-bar">
					<span>Admin · you can add, edit and delete qualifications</span>
					{editing !== 'new' && (
						<button className="button button-primary" type="button" onClick={() => setEditing('new')}>
							Add qualification <span aria-hidden="true">+</span>
						</button>
					)}
				</div>
			)}
			{isAdmin && editing === 'new' && (
				<ItemForm
					submitLabel="Add qualification"
					onSubmit={async (item) => { await create(item); setEditing(null); }}
					onCancel={() => setEditing(null)}
				/>
			)}

			{loading && <p className="status-message">Loading qualifications…</p>}
			{error && <p className="form-error" role="alert">Could not load qualifications: {error}</p>}
			{actionError && <p className="form-error" role="alert">{actionError}</p>}
			{!loading && !error && qualifications.length === 0 && (
				<p className="status-message">No qualifications yet.</p>
			)}

			<div className="timeline">
				{qualifications.map((item, index) => (
					<article className="timeline-item" key={item._id}>
						<span className="timeline-index">{String(index + 1).padStart(2, '0')}</span>
						<div className="timeline-period">{formatDate(item.completion)}</div>
						<div>
							{editing === item._id ? (
								<ItemForm
									initial={item}
									submitLabel="Save changes"
									onSubmit={async (changes) => { await update(item._id, changes); setEditing(null); }}
									onCancel={() => setEditing(null)}
								/>
							) : (
								<>
									<h2>{item.title}</h2>
									<p className="timeline-institution">
										{[item.firstname, item.lastname].filter(Boolean).join(' ')}
										{item.email ? ` · ${item.email}` : ''}
									</p>
									<p>{item.description}</p>
									{isAdmin && (
										<div className="item-actions">
											<button className="button button-secondary" type="button" onClick={() => setEditing(item._id)}>Edit</button>
											<button className="button button-danger" type="button" onClick={() => handleDelete(item)}>Delete</button>
										</div>
									)}
								</>
							)}
						</div>
					</article>
				))}
			</div>
		</main>
	);
};
