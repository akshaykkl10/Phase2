import viteLogo from '../assets/vite.svg'
import ProfieAvatar from "./ProfileAvatar"
import '../styles/header.css'
import { useAuth } from '@/context/AuthContext';
export default function Header() {
    const {user, logout} = useAuth();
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
            <div className='logout-button' onClick={logout}>Logout</div>
            <div className='profile-avatar'>
                <ProfieAvatar name={user?.name || 'User'} />
            </div>
        </header>
    )
}