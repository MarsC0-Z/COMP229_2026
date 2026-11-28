import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './auth/AuthContext.jsx';

export default function Signup() {
	const { signup } = useAuth();
	const navigate = useNavigate();
	const [values, setValues] = useState({ name: '', email: '', password: '', confirm: '' });
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);

	function handleChange(event) {
		const { name, value } = event.target;
		setValues((current) => ({ ...current, [name]: value }));
	}

	async function handleSubmit(event) {
		event.preventDefault();
		setError('');
		if (values.password.length < 6) return setError('Password must be at least 6 characters.');
		if (values.password !== values.confirm) return setError('Passwords do not match.');
		setLoading(true);
		try {
			// POST /api/users, then signs in automatically. New accounts get the "user" role.
			await signup(values.name, values.email, values.password);
			navigate('/');
		} catch (err) {
			setError(err.message);
			setLoading(false);
		}
	}

	return (
		<main className="page-content detail-page auth-page">
			<p className="eyebrow">Join</p>
			<h1 className="page-title">Create an account</h1>
			<form className="contact-form auth-form" onSubmit={handleSubmit}>
				<label>Name<input name="name" value={values.name} onChange={handleChange} autoComplete="name" required /></label>
				<label>Email<input name="email" type="email" value={values.email} onChange={handleChange} autoComplete="email" required /></label>
				<label>Password<input name="password" type="password" value={values.password} onChange={handleChange} autoComplete="new-password" required /></label>
				<label>Confirm password<input name="confirm" type="password" value={values.confirm} onChange={handleChange} autoComplete="new-password" required /></label>
				{error && <p className="form-error" role="alert">{error}</p>}
				<button className="button button-primary form-submit" type="submit" disabled={loading}>
					{loading ? 'Creating account…' : 'Sign up'}
				</button>
				<p className="helper-note">Already have an account? <Link to="/signin">Sign in</Link></p>
			</form>
		</main>
	);
}
