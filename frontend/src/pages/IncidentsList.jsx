import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { incidentService } from '../services/incidentService';
import { useAuth } from '../context/AuthContext';

const IncidentsList = () => {
    const { currentUser } = useAuth();
    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);

    const [filterStatus, setFilterStatus] = useState('ALL');

    useEffect(() => {
        const fetchIncidents = async () => {
            try {
                const data = await incidentService.getAllIncidents();
                setIncidents(data);
            } catch (error) {
                console.error("Failed to load incidents", error);
            } finally {
                setLoading(false);
            }
        };
        fetchIncidents();
    }, []);

    const filteredIncidents = filterStatus === 'ALL' 
        ? incidents 
        : incidents.filter(i => i.status === filterStatus);

    const getSeverityDetails = (severity) => {
        switch (severity) {
            case 'HIGH': return { label: 'High', color: 'bg-red-100 text-red-800' };
            case 'MEDIUM': return { label: 'Medium', color: 'bg-orange-100 text-orange-800' };
            case 'LOW': return { label: 'Low', color: 'bg-green-100 text-green-800' };
            default: return { label: 'Unknown', color: 'bg-slate-100 text-slate-800' };
        }
    };

    const getStatusDetails = (status) => {
        switch (status) {
            case 'REPORTED': return { label: 'Reported', color: 'bg-red-100 text-red-800' };
            case 'IN_PROGRESS': return { label: 'In Progress', color: 'bg-orange-100 text-orange-800' };
            case 'CONTROLLED': return { label: 'Controlled', color: 'bg-blue-100 text-blue-800' };
            case 'RESOLVED': return { label: 'Resolved', color: 'bg-green-100 text-green-800' };
            default: return { label: 'Unknown', color: 'bg-slate-100 text-slate-800' };
        }
    };

    if (loading) return <div>Loading Incidents...</div>;

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Incident Management</h2>
                    <p className="text-slate-500 text-sm mt-1">View and manage all reported fires.</p>
                </div>
                
                <div className="mt-4 sm:mt-0">
                    <select 
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value)}
                        className="px-4 py-2 border border-slate-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="ALL">All Statuses</option>
                        <option value="REPORTED">Reported</option>
                        <option value="IN_PROGRESS">In Progress</option>
                        <option value="CONTROLLED">Controlled</option>
                        <option value="RESOLVED">Resolved</option>
                    </select>
                </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="overflow-x-auto">
                    <table className="min-w-full divide-y divide-slate-200">
                        <thead className="bg-slate-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">ID</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Title & Location</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Severity</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                                <th className="px-6 py-3 text-right text-xs font-medium text-slate-500 uppercase tracking-wider">Actions</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-slate-200">
                            {filteredIncidents.length === 0 ? (
                                <tr>
                                    <td colSpan="6" className="px-6 py-8 text-center text-slate-500">
                                        No incidents found.
                                    </td>
                                </tr>
                            ) : (
                                filteredIncidents.map((incident) => {
                                    const sev = getSeverityDetails(incident.severity);
                                    const stat = getStatusDetails(incident.status);
                                    
                                    return (
                                        <tr key={incident.id} className="hover:bg-slate-50 transition">
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">#{incident.id}</td>
                                            <td className="px-6 py-4">
                                                <div className="font-medium text-slate-900">{incident.title}</div>
                                                <div className="text-xs text-slate-500">{incident.locationName}</div>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                                                {new Date(incident.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${sev.color}`}>
                                                    {sev.label}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap">
                                                <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${stat.color}`}>
                                                    {stat.label}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                                <Link to={`/incidents/${incident.id}`} className="text-blue-600 hover:text-blue-900">
                                                    View Details
                                                </Link>
                                            </td>
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default IncidentsList;
