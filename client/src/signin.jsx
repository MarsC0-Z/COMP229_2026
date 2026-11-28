import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './auth/AuthContext.jsx';

export default function Signin() {
	const { signin } = useAuth();
	const navigate = useNavigate();
	const [values, setValues] = useState({ email: '', password: '' });
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);

	function handleChange(event) {
		const { name, value } = event.target;
		setValues((current) => ({ ...current, [name]: value }));
	}

	async function handleSubmit(event) {
		event.preventDefault();
		setError('');
		setLoading(true);
		try {
			await signin(values.email, values.password); // POST /auth/signin
			navigate('/');
		} catch (err) {
			setError(err.message);
			setLoading(false);
		}
	}

	return (
		<main className="page-content detail-page auth-page">
			<p className="eyebrow">Welcome back</p>
			<h1 className="page-title">Sign in</h1>
			<form className="contact-form auth-form" onSubmit={handleSubmit}>
				<label>Email<input name="email" type="email" value={values.email} onChange={handleChange} autoComplete="email" required /></label>
				<label>Password<input name="password" type="password" value={values.password} onChange={handleChange} autoComplete="current-password" required /></label>
				{error && <p className="form-error" role="alert">{error}</p>}
				<button className="button button-primary form-submit" type="submit" disabled={loading}>
					{loading ? 'Signing in…' : 'Sign in'}
				</button>
				<p className="helper-note">New here? <Link to="/signup">Create an account</Link></p>
			</form>
		</main>
	);
}
