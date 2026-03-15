import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import AlertBanner from '../components/AlertBanner';
import { incidentService } from '../services/incidentService';
import { Flame } from 'lucide-react';

const ReportIncident = () => {
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        description: '',
        locationName: '',
        latitude: '',
        longitude: '',
        severity: 'LOW'
    });
    const [imageFile, setImageFile] = useState(null);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleFileChange = (e) => {
        if (e.target.files && e.target.files.length > 0) {
            setImageFile(e.target.files[0]);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const d = new FormData();
        d.append('title', formData.title);
        d.append('description', formData.description);
        d.append('locationName', formData.locationName);
        d.append('latitude', formData.latitude);
        d.append('longitude', formData.longitude);
        d.append('severity', formData.severity);
        if (imageFile) {
            d.append('image', imageFile);
        }

        try {
            await incidentService.reportIncident(d);
            setSuccess('Incident reported successfully. Emergency services have been notified.');
            setTimeout(() => {
                navigate('/dashboard');
            }, 3000);
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to report incident. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    const handleGetLocation = () => {
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition((position) => {
                setFormData(prev => ({
                    ...prev,
                    latitude: position.coords.latitude.toFixed(6),
                    longitude: position.coords.longitude.toFixed(6)
                }));
            }, (err) => {
                alert("Please enable location services to use this feature.");
            });
        }
    };

    return (
        <div className="min-h-screen bg-slate-50 flex flex-col">
            <Navbar />
            
            <main className="flex-1 py-10 px-4">
                <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-sm border border-slate-200 p-8">
                    <div className="flex items-center space-x-3 mb-6">
                        <Flame className="text-red-500" size={32} />
                        <div>
                            <h2 className="text-2xl font-bold text-slate-800">Report an Incident</h2>
                            <p className="text-sm text-slate-500">Provide details about the forest fire.</p>
                        </div>
                    </div>

                    {error && <AlertBanner type="error" message={error} />}
                    {success && <AlertBanner type="info" message={success} />}

                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Incident Title</label>
                            <input
                                type="text"
                                name="title"
                                required
                                value={formData.title}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-red-500 focus:border-red-500"
                                placeholder="e.g. Brush fire near North Creek"
                            />
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                            <textarea
                                name="description"
                                required
                                rows={4}
                                value={formData.description}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-red-500 focus:border-red-500"
                                placeholder="Describe what you see..."
                            />
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="md:col-span-2">
                                <label className="block text-sm font-medium text-slate-700 mb-1">Location Name</label>
                                <input
                                    type="text"
                                    name="locationName"
                                    required
                                    value={formData.locationName}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-red-500 focus:border-red-500"
                                    placeholder="e.g. Pine Ridge Trail"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Latitude</label>
                                <input
                                    type="number"
                                    step="any"
                                    name="latitude"
                                    required
                                    value={formData.latitude}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-red-500 focus:border-red-500"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Longitude</label>
                                <input
                                    type="number"
                                    step="any"
                                    name="longitude"
                                    required
                                    value={formData.longitude}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-red-500 focus:border-red-500"
                                />
                            </div>
                        </div>
                        
                        <div className="mt-2 text-right">
                            <button 
                                type="button" 
                                onClick={handleGetLocation}
                                className="text-sm text-blue-600 hover:text-blue-800 font-medium"
                            >
                                Get Current Location Automatically
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Severity Assessment</label>
                                <select
                                    name="severity"
                                    value={formData.severity}
                                    onChange={handleChange}
                                    className="w-full px-3 py-2 border border-slate-300 bg-white rounded-md focus:ring-red-500 focus:border-red-500"
                                >
                                    <option value="LOW">Low (Small, manageable)</option>
                                    <option value="MEDIUM">Medium (Spreading slowly)</option>
                                    <option value="HIGH">High (Large, spreading fast)</option>
                                </select>
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-slate-700 mb-1">Upload Image (Optional)</label>
                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleFileChange}
                                    className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-red-500 focus:border-red-500 file:mr-4 file:py-1 file:px-3 file:rounded file:border-0 file:text-sm file:bg-slate-100 file:text-slate-700 hover:file:bg-slate-200"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            disabled={loading || success}
                            className={`w-full py-3 px-4 flex justify-center border border-transparent rounded-md shadow-sm text-lg font-medium text-white bg-red-600 hover:bg-red-700 focus:outline-none ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
                        >
                            {loading ? 'Submitting Report...' : 'Submit Empty Final Report'}
                        </button>
                    </form>
                </div>
            </main>
        </div>
    );
};

export default ReportIncident;
