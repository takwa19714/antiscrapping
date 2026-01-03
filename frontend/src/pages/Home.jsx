import { useEffect, useState } from 'react';
import axios from 'axios';

const Home = () => {
    // --- ÉTATS (STATES) ---
    const [data, setData] = useState([]);          // Stocke les données sensibles reçues du backend
    const [isBlocked, setIsBlocked] = useState(false); // Switch pour basculer entre l'interface normale et l'écran de blocage
    const [errorMessage, setErrorMessage] = useState(""); // Stocke le message d'erreur renvoyé par le Rate Limiter

    // --- LOGIQUE DE RÉCUPÉRATION (FETCH) ---
    const fetchData = async () => {
        try {
            // Tentative de récupération des données sur l'API protégée
            const res = await axios.get('http://localhost:5000/api/data/sensitive');
            
            // Si la requête réussit : on stocke les données et on s'assure que le blocage est désactivé
            setData(res.data);
            setIsBlocked(false);
        } catch (err) {
            // Si la requête échoue : on vérifie le code d'erreur HTTP
            // 429 = Too Many Requests (Rate Limiter déclenché par F5)
            // 403 = Forbidden (Honeypot ou Bot User-Agent détecté)
            if (err.response?.status === 429 || err.response?.status === 403) {
                setIsBlocked(true); // On active l'interface de blocage "rouge"
                setErrorMessage(err.response.data.error); // On récupère le message d'alerte du backend
            }
        }
    };

    // Exécuté une seule fois au chargement du composant
    useEffect(() => {
        fetchData();
    }, []);

    // --- RENDU 1 : INTERFACE DE BLOCAGE (Conditionnel) ---
    // Cette partie s'affiche uniquement si isBlocked est TRUE (après 11 pressions sur F5)
    if (isBlocked) {
        return (
            <div className="blocked-container">
                <div className="blocked-card">
                    {/* Icône visuelle de sécurité */}
                    <div className="security-icon">🛡️</div>
                    <h1>ACCÈS REFUSÉ</h1>
                    <div className="divider"></div>
                    
                    <p className="reason-label">RAISON DU BLOCAGE :</p>
                    {/* Affichage dynamique du message d'erreur envoyé par le Rate Limiter du Backend */}
                    <p className="error-text">{errorMessage}</p>
                    
                    <p className="security-note">
                        Votre adresse IP a été enregistrée. Le système anti-scraping a détecté un comportement non-humain.
                    </p>
                    
                    {/* Bouton pour tenter de recharger la page et voir si le délai de bannissement est passé */}
                    <button className="retry-btn" onClick={() => window.location.reload()}>
                        Vérifier mon identité
                    </button>
                </div>
            </div>
        );
    }

    // --- RENDU 2 : INTERFACE NORMALE (Utilisateur légitime) ---
    // S'affiche tant que le seuil de requêtes n'est pas dépassé
    return (
        <div className="home-container">
            <h2 className="title-glow">Tableau de Bord des Données Sensibles</h2>
            <div className="grid">
                {/* On boucle sur les données reçues de MongoDB via l'API */}
                {data.map((item) => (
                    <div key={item.id} className="card">
                        <span className="badge">{item.category}</span>
                        <h3>{item.name}</h3>
                        <div className="data-box">
                            <span className="label">VALEUR :</span>
                            {/* Donnée critique à protéger contre le scraping massif */}
                            <span className="value">{item.value}</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Home;