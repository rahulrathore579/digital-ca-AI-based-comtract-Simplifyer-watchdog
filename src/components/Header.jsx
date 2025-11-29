/**
 * Header Component
 * Navigation header with user info and logout
 */
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

function Header() {
    const { user, logout } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    return (
        <header className="app-header">
            <div className="header-container">
                <div className="header-left">
                    <h1 className="header-title" onClick={() => navigate('/dashboard')}>
                        🏛️ Digital CA
                    </h1>
                    <nav className="header-nav">
                        <a onClick={() => navigate('/dashboard')}>Dashboard</a>
                        <a onClick={() => navigate('/')}>Upload Contract</a>
                    </nav>
                </div>
                <div className="header-right">
                    <span className="user-name">👤 {user?.name}</span>
                    <button className="logout-btn" onClick={handleLogout}>
                        Logout
                    </button>
                </div>
            </div>
        </header>
    );
}

export default Header;
