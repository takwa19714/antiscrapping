import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem('token');

    const handleLogout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('username');
        navigate('/login');
    };

    return (
        <nav>
            <div className="nav-logo">🛡️ CyberShield</div>
            <div className="nav-links">
                <Link to="/">Accueil</Link>
                {token ? (
                    <>
                        <Link to="/home">Données</Link>
                        <button onClick={handleLogout} className="logout-btn">Déconnexion</button>
                    </>
                ) : (
                    <>
                        <Link to="/login">Connexion</Link>
                        <Link to="/signup">Inscription</Link>
                    </>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
