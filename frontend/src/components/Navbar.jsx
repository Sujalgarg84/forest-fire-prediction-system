import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Flame } from 'lucide-react';

const Navbar = () => {
    const auth = useAuth() || {};
    const currentUser = auth.currentUser;
    const logout = auth.logout;

    return (
        <nav className="bg-slate-900 border-b border-slate-800 text-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <div className="flex items-center space-x-3">
                        <Link to="/" className="flex items-center space-x-2">
                            <Flame className="text-orange-500" size={28} />
                            <span className="text-xl font-bold">FFMCS</span>
                        </Link>
                    </div>

                    <div className="flex items-center space-x-4">
                        <Link
                            to="/report"
                            className="text-slate-300 hover:text-white transition px-3 py-2 text-sm font-medium"
                        >
                            Report Fire
                        </Link>

                        {currentUser ? (
                            <>
                                <Link
                                    to="/dashboard"
                                    className="text-slate-300 hover:text-white transition px-3 py-2 text-sm font-medium"
                                >
                                    Dashboard
                                </Link>

                                <button
                                    onClick={logout}
                                    className="bg-slate-800 hover:bg-slate-700 px-4 py-2 rounded-md text-sm font-medium transition"
                                >
                                    Logout
                                </button>
                            </>
                        ) : (
                            <>
                                <Link
                                    to="/login"
                                    className="text-slate-300 hover:text-white transition px-3 py-2 text-sm font-medium"
                                >
                                    Login
                                </Link>

                                <Link
                                    to="/register"
                                    className="bg-orange-600 hover:bg-orange-700 px-4 py-2 rounded-md text-sm font-medium transition"
                                >
                                    Register
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;