import viteLogo from '../../assets/vite.svg'
import ProfieAvatar from "../ProfileAvatar/ProfileAvatar"
import '../../styles/header.css'
import { useAuth } from '@/context/AuthContext';
import { useNavigate } from 'react-router';
export default function Header() {
    const navigate = useNavigate();
    const {user, logout} = useAuth();
    const handleLogout = () => {
        logout();
        navigate('/login', { replace: true });
    }
    return (
        <header className="header">
            <img src={viteLogo} alt="Profile Badge" />
            <h1>Issue Manager</h1>
            <nav>
                <ul id='header-links'>
                    <li>Home</li>
                    <li>About</li>
                </ul>
            </nav>
            <div className='logout-button' onClick={handleLogout}>Logout</div>
            <div className='profile-avatar'>
                <ProfieAvatar name={user?.name || 'User'} />
            </div>
        </header>
    )
}