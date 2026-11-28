import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../src/auth/AuthContext.jsx';

// Keep menu labels and destinations together for consistent navigation.
const navigationItems = [
	{ label: 'Home', path: '/' },
	{ label: 'About', path: '/about' },
	{ label: 'Projects', path: '/project' },
	{ label: 'Education', path: '/education' },
	{ label: 'Services', path: '/services' },
	{ label: 'Contact', path: '/contact' },
];

export default function Layout() {
	const { user, isAdmin, signout } = useAuth();
	const navigate = useNavigate();

	async function handleSignout() {
		await signout();
		navigate('/');
	}

	return (
		<header className="site-header">
			<NavLink className="brand" to="/" aria-label="Portfolio home">
				<span className="brand-mark" aria-hidden="true">P</span>
				<span className="brand-name">Portfolio<span className="brand-dot">.</span></span>
			</NavLink>
			<nav className="site-nav" aria-label="Main navigation">
				{navigationItems.map(({ label, path }) => (
					<NavLink
						key={path}
						to={path}
						end={path === '/'}
						className={({ isActive }) => `nav-link${isActive ? ' is-active' : ''}`}
					>
						{label}
					</NavLink>
				))}
			</nav>
			<div className="header-auth">
				{user ? (
					<>
						<span className="user-chip">
							{user.name}
							{isAdmin && <span className="role-badge">Admin</span>}
						</span>
						<button className="nav-link link-button" type="button" onClick={handleSignout}>Sign out</button>
					</>
				) : (
					<>
						<NavLink className="nav-link" to="/signin">Sign in</NavLink>
						<NavLink className="header-contact" to="/signup">Sign up</NavLink>
					</>
				)}
			</div>
		</header>
	);
}
