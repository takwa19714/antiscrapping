import { useState } from 'react';
import axios from 'axios';

const Signup = () => {
    const [formData, setFormData] = useState({ username: '', password: '', website: '' });

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await axios.post('http://localhost:5000/api/auth/signup', formData);
            alert(res.data.message);
        } catch (err) {
            alert(err.response?.data?.error || "Erreur d'inscription");
        }
    };

    return (
        <div className="auth-container">
            <h2>Créer un compte</h2>
            <form onSubmit={handleSubmit}>
                <input type="text" placeholder="Utilisateur" required 
                    onChange={(e) => setFormData({...formData, username: e.target.value})} />
                <input type="password" placeholder="Mot de passe" required 
                    onChange={(e) => setFormData({...formData, password: e.target.value})} />
                
                {/* HONEYPOT : Champ masqué pour les humains, mais rempli par les scripts automatiques */}
                <input type="text" name="website" style={{ display: 'none' }} tabIndex="-1" autoComplete="off"
                    onChange={(e) => setFormData({...formData, website: e.target.value})} />
                
                <button type="submit">S'inscrire</button>
            </form>
        </div>
    );
};
export default Signup;
