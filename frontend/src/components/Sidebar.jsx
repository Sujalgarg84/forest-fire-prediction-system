import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, LayoutDashboard, Flame, Map as MapIcon, ShieldAlert, BarChart3, User } from 'lucide-react';

const Sidebar = () => {
    const { currentUser, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isAdminOrOfficer = currentUser?.roles?.includes('ROLE_ADMIN') || currentUser?.roles?.includes('ROLE_OFFICER');

    const navLinks = [
        { path: '/dashboard', label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
        { path: '/incidents', label: 'Incidents', icon: <Flame size={20} /> },
        { path: '/map', label: 'Live Map', icon: <MapIcon size={20} /> },
        { path: '/prediction', label: 'Risk Prediction', icon: <ShieldAlert size={20} /> },
        // Only show analytics to Admins
        ...(currentUser?.roles?.includes('ROLE_ADMIN') ? [
            { path: '/analytics', label: 'Analytics', icon: <BarChart3 size={20} /> }
        ] : [])
    ];

    return (
        <div className="w-64 bg-slate-900 text-slate-300 flex flex-col min-h-screen">
            <div className="p-6 flex items-center space-x-3 text-white">
                <Flame className="text-orange-500" size={28} />
                <span className="text-xl font-bold font-sans">FFMCS</span>
            </div>

            <nav className="flex-1 px-4 space-y-2 mt-4">
                {navLinks.map((link) => {
                    const isActive = location.pathname.startsWith(link.path);
                    return (
                        <Link
                            key={link.path}
                            to={link.path}
                            className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                                isActive 
                                    ? 'bg-orange-500 text-white font-medium' 
                                    : 'hover:bg-slate-800 hover:text-white'
                            }`}
                        >
                            {link.icon}
                            <span>{link.label}</span>
                        </Link>
                    )
                })}
            </nav>

            <div className="p-4 border-t border-slate-700">
                <div className="flex items-center space-x-3 px-4 py-3 mb-2 rounded-lg bg-slate-800 text-white">
                    <div className="bg-slate-700 p-2 rounded-full">
                        <User size={16} />
                    </div>
                    <div>
                        <p className="text-sm font-medium leading-none">{currentUser?.fullName}</p>
                        <p className="text-xs text-slate-400 mt-1">{currentUser?.roles?.[0]?.replace('ROLE_', '')}</p>
                    </div>
                </div>
                
                <button 
                    onClick={handleLogout}
                    className="flex w-full items-center space-x-3 px-4 py-3 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-red-400 transition-colors"
                >
                    <LogOut size={20} />
                    <span>Logout</span>
                </button>
            </div>
        </div>
    );
};

export default Sidebar;
