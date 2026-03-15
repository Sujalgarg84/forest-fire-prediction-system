import { Outlet, Link } from 'react-router-dom';
import Sidebar from '../components/Sidebar';
import { useAuth } from '../context/AuthContext';

const DashboardLayout = () => {
    return (
        <div className="flex bg-slate-50 min-h-screen">
            <Sidebar />
            
            <div className="flex-1 flex flex-col">
                <header className="bg-white border-b border-slate-200 h-16 flex items-center justify-between px-8">
                    <h1 className="text-xl font-semibold text-slate-800">Forest Fire Control Center</h1>
                    <div className="flex items-center space-x-4">
                        <Link to="/report" className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-md font-medium transition text-sm">
                            + Report Fire
                        </Link>
                    </div>
                </header>

                <main className="flex-1 overflow-auto p-8">
                    <Outlet />
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
