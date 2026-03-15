import { useState, useEffect } from 'react';
import { analyticsService } from '../services/dashboardService';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
} from 'chart.js';
import { Bar, Pie, Doughnut } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement
);

const Analytics = () => {
    const [summary, setSummary] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchAnalytics = async () => {
            try {
                const data = await analyticsService.getSummary();
                setSummary(data);
            } catch (error) {
                console.error("Failed to fetch analytics", error);
            } finally {
                setLoading(false);
            }
        };
        fetchAnalytics();
    }, []);

    if (loading) return <div>Loading Analytics...</div>;

    const severityData = {
        labels: ['LOW', 'MEDIUM', 'HIGH'],
        datasets: [
            {
                label: 'Incidents by Severity',
                data: [
                    summary?.severityCounts?.LOW || 0,
                    summary?.severityCounts?.MEDIUM || 0,
                    summary?.severityCounts?.HIGH || 0
                ],
                backgroundColor: [
                    'rgba(34, 197, 94, 0.6)',   // Green
                    'rgba(249, 115, 22, 0.6)',  // Orange
                    'rgba(239, 68, 68, 0.6)'    // Red
                ],
                borderColor: [
                    'rgb(34, 197, 94)',
                    'rgb(249, 115, 22)',
                    'rgb(239, 68, 68)'
                ],
                borderWidth: 1,
            },
        ],
    };

    const statusData = {
        labels: ['REPORTED', 'IN PROGRESS', 'CONTROLLED', 'RESOLVED'],
        datasets: [
            {
                label: 'Incidents by Status',
                data: [
                    summary?.statusCounts?.REPORTED || 0,
                    summary?.statusCounts?.IN_PROGRESS || 0,
                    summary?.statusCounts?.CONTROLLED || 0,
                    summary?.statusCounts?.RESOLVED || 0
                ],
                backgroundColor: [
                    'rgba(239, 68, 68, 0.6)',   // Red
                    'rgba(249, 115, 22, 0.6)',  // Orange
                    'rgba(59, 130, 246, 0.6)',  // Blue
                    'rgba(34, 197, 94, 0.6)'    // Green
                ],
            },
        ],
    };

    return (
        <div className="space-y-6">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">System Analytics</h2>
                <p className="text-slate-500 text-sm mt-1">Detailed breakdown of fire incidents.</p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center">
                    <h3 className="text-lg font-semibold text-slate-700 w-full mb-4">Incidents by Severity</h3>
                    <div className="w-full max-w-[300px]">
                        <Pie data={severityData} />
                    </div>
                </div>

                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex flex-col items-center">
                    <h3 className="text-lg font-semibold text-slate-700 w-full mb-4">Incidents by Status</h3>
                    <div className="w-full max-w-[300px]">
                        <Doughnut data={statusData} />
                    </div>
                </div>
                
                <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm lg:col-span-2">
                    <h3 className="text-lg font-semibold text-slate-700 mb-4">Status Distribution (Bar)</h3>
                    <div className="h-64">
                        <Bar 
                            data={statusData} 
                            options={{ maintainAspectRatio: false }}
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Analytics;
