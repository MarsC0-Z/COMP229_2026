import { createContext, useContext, useEffect, useState } from 'react';
import * as api from '../api/api.js';

// Shared sign-in state for the whole app (state management with Context).
// Any component can call useAuth() to read the user or sign in/out.
const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Start from the saved session so a refresh keeps you signed in.
  const [session, setSession] = useState(() => api.getSession());

  // api.js fires this when the server rejects an expired token.
  useEffect(() => {
    const onSignedOut = () => setSession(null);
    window.addEventListener('portfolio:signedout', onSignedOut);
    return () => window.removeEventListener('portfolio:signedout', onSignedOut);
  }, []);

  async function signin(email, password) {
    const data = await api.signin(email, password); // { token, user }
    api.saveSession(data);
    setSession(data);
    return data.user;
  }

  async function signup(name, email, password) {
    await api.signup(name, email, password);
    return signin(email, password); // sign straight in after signing up
  }

  async function signout() {
    try {
      await api.signout();
    } finally {
      api.clearSession();
      setSession(null);
    }
  }

  const user = session?.user || null;
  const value = {
    user,
    isSignedIn: Boolean(user),
    isAdmin: user?.role === 'admin',
    signin,
    signup,
    signout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
