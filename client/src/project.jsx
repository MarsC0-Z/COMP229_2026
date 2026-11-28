import { useState } from 'react';
import { useAuth } from './auth/AuthContext.jsx';
import useCollection from './useCollection.js';
import ItemForm from './ItemForm.jsx';
import formatDate from './formatDate.js';

// The card art styles cycle through the three designs from the original page.
const artStyles = ['project-art--portfolio', 'project-art--widgets', 'project-art--data'];
const artMarks = ['P/', '{ }', '↗'];

export default function Project() {
	const { isAdmin } = useAuth();
	const { items: projects, loading, error, create, update, remove } = useCollection('projects');
	// null = no form open, 'new' = adding, otherwise the _id being edited.
	const [editing, setEditing] = useState(null);
	const [actionError, setActionError] = useState('');

	async function handleDelete(project) {
		if (!window.confirm(`Delete "${project.title}"?`)) return;
		setActionError('');
		try {
			await remove(project._id);
		} catch (err) {
			setActionError(err.message);
		}
	}

	return (
		<main className="page-content detail-page">
			<p className="eyebrow">Selected work · 2026</p>
			<div className="page-heading-row">
				<h1 className="page-title">Projects that turn<br /><span>practice into progress.</span></h1>
				<p className="page-intro">A few experiments and coursework projects, each one a chance to learn by making.</p>
			</div>

			{isAdmin && (
				<div className="admin-bar">
					<span>Admin · you can add, edit and delete projects</span>
					{editing !== 'new' && (
						<button className="button button-primary" type="button" onClick={() => setEditing('new')}>
							Add project <span aria-hidden="true">+</span>
						</button>
					)}
				</div>
			)}
			{isAdmin && editing === 'new' && (
				<ItemForm
					submitLabel="Add project"
					onSubmit={async (item) => { await create(item); setEditing(null); }}
					onCancel={() => setEditing(null)}
				/>
			)}

			{loading && <p className="status-message">Loading projects…</p>}
			{error && <p className="form-error" role="alert">Could not load projects: {error}</p>}
			{actionError && <p className="form-error" role="alert">{actionError}</p>}
			{!loading && !error && projects.length === 0 && (
				<p className="status-message">No projects yet.</p>
			)}

			<div className="project-grid">
				{projects.map((project, index) => (
					<article className="project-card" key={project._id}>
						<div className={`project-art ${artStyles[index % 3]}`} aria-hidden="true">
							<span className="project-art-grid" />
							<span className="project-art-mark">{artMarks[index % 3]}</span>
							<span className="project-number">{String(index + 1).padStart(2, '0')}</span>
						</div>
						<div className="project-card-body">
							{editing === project._id ? (
								<ItemForm
									initial={project}
									submitLabel="Save changes"
									onSubmit={async (changes) => { await update(project._id, changes); setEditing(null); }}
									onCancel={() => setEditing(null)}
								/>
							) : (
								<>
									<p className="eyebrow">Completed · {formatDate(project.completion)}</p>
									<h2>{project.title}</h2>
									<p>{project.description}</p>
									<div className="project-meta">
										<span>By {[project.firstname, project.lastname].filter(Boolean).join(' ') || '—'}</span>
										{project.email && <span>{project.email}</span>}
									</div>
									{isAdmin && (
										<div className="item-actions">
											<button className="button button-secondary" type="button" onClick={() => setEditing(project._id)}>Edit</button>
											<button className="button button-danger" type="button" onClick={() => handleDelete(project)}>Delete</button>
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
