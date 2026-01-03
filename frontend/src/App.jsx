import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './components/Navbar';
import Welcome from './pages/Welcome';
import Signup from './pages/Signup';
import Login from './pages/Login';
import Home from './pages/Home';
import './App.css';

// Composant pour protéger la route Home
// Si aucun token n'est trouvé, l'utilisateur (ou le bot) est renvoyé au login
const PrivateRoute = ({ children }) => {
  const isAuthenticated = !!localStorage.getItem('token');
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <Router>
      <div className="app-wrapper">
        <Navbar />
        
        <main className="container">
          <Routes>
            {/* Routes Publiques */}
            <Route path="/" element={<Welcome />} />
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />

            {/* Route Privée (Cible du Scraping) */}
            <Route 
              path="/home" 
              element={
                <PrivateRoute>
                  <Home />
                </PrivateRoute>
              } 
            />

            {/* Redirection automatique pour les routes inconnues */}
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </main>

        <footer style={{ textAlign: 'center', marginTop: '50px', color: '#444', fontSize: '0.8rem' }}>
          &copy; 2026 Projet Sécurité Informatique - Détection Anti-Scraping
        </footer>
      </div>
    </Router>
  );
}

export default App;
