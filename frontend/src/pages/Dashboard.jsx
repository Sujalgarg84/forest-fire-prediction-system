import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { analyticsService, alertService } from '../services/dashboardService';
import StatCard from '../components/StatCard';
import AlertBanner from '../components/AlertBanner';
import { Flame, ShieldAlert, CheckCircle, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { currentUser } = useAuth();
    const [summary, setSummary] = useState(null);
    const [alerts, setAlerts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                const [summaryData, alertsData] = await Promise.all([
                    analyticsService.getSummary(),
                    alertService.getRecentAlerts()
                ]);
                setSummary(summaryData);
                setAlerts(alertsData);
            } catch (error) {
                console.error("Dashboard data fetch failed", error);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();
    }, []);

    if (loading) return <div className="text-center mt-10">Loading Dashboard...</div>;

    return (
        <div className="space-y-6">
            <h2 className="text-2xl font-bold text-slate-800">Welcome back, {currentUser?.fullName}</h2>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <StatCard 
                    title="Total Incidents" 
                    value={summary?.totalIncidents || 0} 
                    icon={<Activity size={24} className="text-blue-600" />} 
                    colorClass="bg-blue-100" 
                />
                <StatCard 
                    title="Active Fires" 
                    value={summary?.activeFires || 0} 
                    icon={<Flame size={24} className="text-orange-600" />} 
                    colorClass="bg-orange-100" 
                    subtitle="Reported or In Progress"
                />
                <StatCard 
                    title="High Severity" 
                    value={summary?.severityCounts?.HIGH || 0} 
                    icon={<ShieldAlert size={24} className="text-red-600" />} 
                    colorClass="bg-red-100" 
                />
                <StatCard 
                    title="Resolved" 
                    value={summary?.statusCounts?.RESOLVED || 0} 
                    icon={<CheckCircle size={24} className="text-green-600" />} 
                    colorClass="bg-green-100" 
                />
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                    <div className="flex justify-between items-center mb-4">
                        <h3 className="text-lg font-bold text-slate-800">Quick Actions</h3>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                        <Link to="/incidents" className="p-4 rounded-lg bg-slate-50 border border-slate-100 hover:bg-slate-100 transition flex flex-col items-center justify-center text-center">
                            <Flame className="text-orange-500 mb-2" size={32} />
                            <span className="font-medium text-slate-700">Manage Incidents</span>
                        </Link>
                        <Link to="/map" className="p-4 rounded-lg bg-slate-50 border border-slate-100 hover:bg-slate-100 transition flex flex-col items-center justify-center text-center">
                            <Activity className="text-blue-500 mb-2" size={32} />
                            <span className="font-medium text-slate-700">Live Map View</span>
                        </Link>
                    </div>
                </div>

                <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col h-full">
                    <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
                        <ShieldAlert className="w-5 h-5 text-red-500 mr-2" /> Recent Alerts
                    </h3>
                    <div className="flex-1 overflow-y-auto max-h-64 space-y-3">
                        {alerts.length === 0 ? (
                            <p className="text-sm text-slate-500 text-center mt-4">No recent alerts.</p>
                        ) : (
                            alerts.map(alert => (
                                <AlertBanner 
                                    key={alert.id} 
                                    type={alert.alertType} 
                                    message={alert.message} 
                                />
                            ))
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
