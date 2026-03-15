import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { incidentService } from '../services/incidentService';
import { useAuth } from '../context/AuthContext';

const IncidentDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const auth = useAuth() || {};
    const currentUser = auth.currentUser;

    const [incident, setIncident] = useState(null);
    const [updates, setUpdates] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const [statusUpdateForm, setStatusUpdateForm] = useState({
        status: '',
        remark: ''
    });

    const userRoles = Array.isArray(currentUser?.roles)
        ? currentUser.roles
        : currentUser?.role
        ? [currentUser.role]
        : [];

    const isAdminOrOfficer =
        userRoles.includes('ROLE_ADMIN') || userRoles.includes('ROLE_OFFICER');

    useEffect(() => {
        const fetchDetails = async () => {
            try {
                setLoading(true);
                setError('');

                const incidentData = await incidentService.getIncidentById(id);
                setIncident(incidentData);

                setStatusUpdateForm({
                    status: incidentData?.status || '',
                    remark: ''
                });

                try {
                    const updatesData = await incidentService.getIncidentUpdates(id);
                    setUpdates(Array.isArray(updatesData) ? updatesData : []);
                } catch (updatesError) {
                    console.error('Failed to load incident updates', updatesError);
                    setUpdates([]);
                }
            } catch (err) {
                console.error('Failed to load incident details', err);
                setError(
                    err.response?.data?.message || 'Incident not found or failed to load.'
                );
                setIncident(null);
                setUpdates([]);
            } finally {
                setLoading(false);
            }
        };

        if (id) {
            fetchDetails();
        }
    }, [id]);

    const handleStatusUpdate = async (e) => {
        e.preventDefault();

        try {
            setError('');

            const updated = await incidentService.updateIncidentStatus(id, statusUpdateForm);
            setIncident(updated);

            try {
                const newUpdates = await incidentService.getIncidentUpdates(id);
                setUpdates(Array.isArray(newUpdates) ? newUpdates : []);
            } catch (updatesError) {
                console.error('Failed to refresh updates', updatesError);
            }

            setStatusUpdateForm({
                status: updated?.status || '',
                remark: ''
            });
        } catch (err) {
            console.error('Failed to update status', err);
            setError(err.response?.data?.message || 'Failed to update status.');
        }
    };

    if (loading) {
        return <div className="p-6">Loading Details...</div>;
    }

    if (error) {
        return (
            <div className="p-6 space-y-4">
                <div className="text-red-600 font-medium">{error}</div>
                <button
                    onClick={() => navigate('/incidents')}
                    className="text-blue-600 hover:text-blue-800 underline text-sm font-medium"
                >
                    &larr; Back to List
                </button>
            </div>
        );
    }

    if (!incident) {
        return (
            <div className="p-6 space-y-4">
                <div>Incident not found.</div>
                <button
                    onClick={() => navigate('/incidents')}
                    className="text-blue-600 hover:text-blue-800 underline text-sm font-medium"
                >
                    &larr; Back to List
                </button>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold text-slate-800">
                    Incident #{incident.id} Details
                </h2>
                <button
                    onClick={() => navigate('/incidents')}
                    className="text-blue-600 hover:text-blue-800 underline text-sm font-medium"
                >
                    &larr; Back to List
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-6">
                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <div className="flex justify-between items-start mb-4">
                            <div>
                                <h3 className="text-xl font-bold text-slate-900">
                                    {incident.title || 'Untitled Incident'}
                                </h3>
                                <p className="text-slate-500">
                                    {incident.locationName || 'Unknown Location'}
                                </p>
                            </div>
                            <span className="px-3 py-1 rounded-full text-sm font-semibold bg-slate-100 text-slate-800">
                                {incident.status || 'UNKNOWN'}
                            </span>
                        </div>

                        <div className="prose prose-slate mt-4">
                            <p>{incident.description || 'No description available.'}</p>
                        </div>

                        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4 py-4 border-t border-slate-100">
                            <div>
                                <p className="text-xs text-slate-500 uppercase">Severity</p>
                                <p className="font-semibold text-slate-800">
                                    {incident.severity || 'N/A'}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase">Reported</p>
                                <p className="font-semibold text-slate-800">
                                    {incident.createdAt
                                        ? new Date(incident.createdAt).toLocaleDateString()
                                        : 'N/A'}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase">Coordinates</p>
                                <p className="font-mono text-sm text-slate-800">
                                    {incident.latitude ?? 'N/A'}, {incident.longitude ?? 'N/A'}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-slate-500 uppercase">Reported By</p>
                                <p className="font-semibold text-slate-800">
                                    {incident.reportedBy?.fullName || 'Unknown'}
                                </p>
                            </div>
                        </div>

                        {incident.imageUrl && (
                            <div className="mt-4">
                                <p className="text-xs text-slate-500 uppercase mb-2">
                                    Attached Image
                                </p>
                                <img
                                    src={
                                        incident.imageUrl.startsWith('http')
                                            ? incident.imageUrl
                                            : `http://localhost:8080${incident.imageUrl}`
                                    }
                                    alt="Incident Report"
                                    className="w-full max-h-96 object-cover rounded-lg border border-slate-200"
                                />
                            </div>
                        )}
                    </div>

                    <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                        <h3 className="text-lg font-bold text-slate-800 mb-4">Update Timeline</h3>

                        {updates.length === 0 ? (
                            <p className="text-slate-500 text-sm">No updates available yet.</p>
                        ) : (
                            <div className="space-y-4">
                                {updates.map((update) => (
                                    <div
                                        key={update.id}
                                        className="flex space-x-3 p-3 bg-slate-50 rounded-lg border border-slate-100"
                                    >
                                        <div className="flex-1">
                                            <div className="flex justify-between">
                                                <p className="font-medium text-slate-900 text-sm">
                                                    Status set to: {update.status || 'N/A'}
                                                </p>
                                                <span className="text-xs text-slate-500">
                                                    {update.updatedAt
                                                        ? new Date(update.updatedAt).toLocaleString()
                                                        : 'N/A'}
                                                </span>
                                            </div>

                                            {update.remark && (
                                                <p className="text-sm text-slate-600 mt-1">
                                                    {update.remark}
                                                </p>
                                            )}

                                            <p className="text-xs text-slate-400 mt-2">
                                                By {update.updatedBy?.fullName || 'Unknown'}
                                            </p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {isAdminOrOfficer && (
                    <div className="space-y-6">
                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                            <h3 className="text-lg font-bold text-slate-800 mb-4">
                                Update Status
                            </h3>

                            <form onSubmit={handleStatusUpdate} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        New Status
                                    </label>
                                    <select
                                        required
                                        value={statusUpdateForm.status}
                                        onChange={(e) =>
                                            setStatusUpdateForm({
                                                ...statusUpdateForm,
                                                status: e.target.value
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                    >
                                        <option value="REPORTED">Reported</option>
                                        <option value="IN_PROGRESS">In Progress</option>
                                        <option value="CONTROLLED">Controlled</option>
                                        <option value="RESOLVED">Resolved</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-medium text-slate-700 mb-1">
                                        Remarks
                                    </label>
                                    <textarea
                                        required
                                        rows={3}
                                        value={statusUpdateForm.remark}
                                        onChange={(e) =>
                                            setStatusUpdateForm({
                                                ...statusUpdateForm,
                                                remark: e.target.value
                                            })
                                        }
                                        className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                        placeholder="Add note on action taken..."
                                    />
                                </div>

                                <button
                                    type="submit"
                                    className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 rounded-md transition"
                                >
                                    Save Update
                                </button>
                            </form>
                        </div>

                        <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
                            <h3 className="text-lg font-bold text-slate-800 mb-2">
                                Assigned Officer
                            </h3>

                            {incident.assignedOfficer ? (
                                <p className="text-slate-700 font-medium">
                                    {incident.assignedOfficer.fullName}
                                </p>
                            ) : (
                                <p className="text-slate-500 italic text-sm">
                                    No officer assigned yet.
                                </p>
                            )}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default IncidentDetails;