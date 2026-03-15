import { useState } from 'react';
import { predictionService } from '../services/dashboardService';
import AlertBanner from '../components/AlertBanner';

const Prediction = () => {
    const [formData, setFormData] = useState({
        temperature: '',
        humidity: '',
        windSpeed: '',
        drynessLevel: ''
    });
    
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        try {
            // Convert to numbers
            const payload = {
                temperature: Number(formData.temperature),
                humidity: Number(formData.humidity),
                windSpeed: Number(formData.windSpeed),
                drynessLevel: Number(formData.drynessLevel)
            };
            const response = await predictionService.predictRisk(payload);
            setResult(response);
        } catch (error) {
            console.error("Prediction failed", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Fire Risk Prediction Engine</h2>
                <p className="text-slate-500 text-sm mt-1">Input environmental parameters to calculate the risk of a forest fire outbreak.</p>
            </div>

            <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Temperature (°C)</label>
                            <input
                                type="number"
                                step="0.1"
                                name="temperature"
                                required
                                value={formData.temperature}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                placeholder="e.g. 35.5"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Humidity (%)</label>
                            <input
                                type="number"
                                name="humidity"
                                required
                                value={formData.humidity}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                placeholder="e.g. 25"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Wind Speed (km/h)</label>
                            <input
                                type="number"
                                name="windSpeed"
                                required
                                value={formData.windSpeed}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                placeholder="e.g. 15"
                            />
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-slate-700 mb-1">Dryness Level (1-10)</label>
                            <input
                                type="number"
                                min="1"
                                max="10"
                                name="drynessLevel"
                                required
                                value={formData.drynessLevel}
                                onChange={handleChange}
                                className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                                placeholder="e.g. 8"
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-slate-900 hover:bg-slate-800 text-white font-medium py-2.5 rounded-md transition disabled:opacity-75"
                    >
                        {loading ? 'Analyzing...' : 'Run Prediction'}
                    </button>
                </form>

                {result && (
                    <div className="mt-8 border-t border-slate-200 pt-6">
                        <h3 className="text-lg font-semibold text-slate-800 mb-4">Prediction Result</h3>
                        
                        <div className={`p-6 rounded-lg border-2 ${
                            result.riskLevel === 'HIGH' ? 'bg-red-50 border-red-200' :
                            result.riskLevel === 'MEDIUM' ? 'bg-orange-50 border-orange-200' :
                            'bg-green-50 border-green-200'
                        }`}>
                            <div className="flex items-center justify-between mb-2">
                                <span className="text-sm font-medium uppercase tracking-wider text-slate-500">Risk Assessment Level</span>
                                <span className={`text-xl font-black ${
                                    result.riskLevel === 'HIGH' ? 'text-red-700' :
                                    result.riskLevel === 'MEDIUM' ? 'text-orange-700' :
                                    'text-green-700'
                                }`}>
                                    {result.riskLevel}
                                </span>
                            </div>
                            <p className="text-slate-700">{result.message}</p>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Prediction;
