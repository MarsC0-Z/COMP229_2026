import React from 'react';
import { BrowserRouter as Router } from 'react-router-dom';
import MainRouter from '../MainRouter';
import { AuthProvider } from './auth/AuthContext.jsx';
import './App.css';
import './admin.css';

// AuthProvider shares the signed-in user with every page;
// Router provides navigation context to the pages below.
const App = () => {
  return (
    <AuthProvider>
      <Router>
        <MainRouter />
      </Router>
    </AuthProvider>
  );
};
export default App;
