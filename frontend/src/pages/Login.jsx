import { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    // --- ÉTAT DU FORMULAIRE ---
    // On stocke l'utilisateur et le mot de passe dans un objet unique
    const [formData, setFormData] = useState({ username: '', password: '' });
    
    // Hook pour rediriger l'utilisateur après une connexion réussie
    const navigate = useNavigate();

    // --- GESTION DE LA CONNEXION ---
    const handleLogin = async (e) => {
        e.preventDefault(); // Empêche le rechargement de la page au clic sur le bouton
        try {
            // Envoi des identifiants au backend via une requête POST
            const res = await axios.post('http://localhost:5000/api/auth/login', formData);
            
            // --- STOCKAGE SÉCURISÉ ---
            // On enregistre le Token JWT renvoyé par le serveur dans le localStorage.
            // Ce token prouve que l'utilisateur est authentifié.
            localStorage.setItem('token', res.data.token);
            localStorage.setItem('username', res.data.username);
            
            // Une fois connecté, on redirige l'utilisateur vers la page "Home"
            navigate('/home');
        } catch (err) {
            // Gestion des erreurs (ex: mauvais mot de passe ou compte inexistant)
            // On affiche le message d'erreur précis renvoyé par le backend
            alert(err.response?.data?.error || "Identifiants incorrects");
        }
    };

    return (
        <div className="auth-container">
            <h2>Connexion</h2>
            
            <form onSubmit={handleLogin}>
                {/* CHAMP UTILISATEUR */}
                <input 
                    type="text" 
                    placeholder="Utilisateur" 
                    required 
                    onChange={(e) => setFormData({...formData, username: e.target.value})} 
                />
                
                {/* CHAMP MOT DE PASSE */}
                <input 
                    type="password" 
                    placeholder="Mot de passe" 
                    required 
                    onChange={(e) => setFormData({...formData, password: e.target.value})} 
                />
                
                <button type="submit">Entrer dans le système</button>
            </form>
        </div>
    );
};

export default Login;