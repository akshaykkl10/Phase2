import { NavLink } from 'react-router'
import '../../styles/sidebar.css'
import { useAuth } from '@/context/AuthContext';
import type { Role } from '@/types';

export default function SideBar() {
    const role: Role | null = useAuth().user?.role || null;
    return (
        <div className="sidebar">
            <ul>
                <NavLink to={'/issues'}>Issues</NavLink>
                {role === 'ADMIN' && (
                    <>
                        <NavLink to={'/projects'}>Projects</NavLink>
                        <NavLink to={'/admin'}>Admin</NavLink>
                    </>
                )}
            </ul>
        </div>
    )
}
