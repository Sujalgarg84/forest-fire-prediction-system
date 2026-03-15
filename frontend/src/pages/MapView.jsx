import { useState, useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import { incidentService } from '../services/incidentService';
import L from 'leaflet';
import { Link } from 'react-router-dom';

// Fix for default marker icons in React Leaflet
delete L.Icon.Default.prototype._getIconUrl;

// Custom icons based on severity
const createMarkerIcon = (color) => {
    return new L.Icon({
        iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
        shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
        iconSize: [25, 41],
        iconAnchor: [12, 41],
        popupAnchor: [1, -34],
        shadowSize: [41, 41]
    });
};

const redIcon = createMarkerIcon('red');
const orangeIcon = createMarkerIcon('orange');
const greenIcon = createMarkerIcon('green');

const getMarkerIcon = (severity) => {
    switch(severity) {
        case 'HIGH': return redIcon;
        case 'MEDIUM': return orangeIcon;
        case 'LOW': return greenIcon;
        default: return orangeIcon;
    }
};

const MapView = () => {
    const [incidents, setIncidents] = useState([]);
    const [loading, setLoading] = useState(true);
    
    // Default center (can be configured based on region, e.g., India center)
    const defaultCenter = [20.5937, 78.9629]; 
    const defaultZoom = 5;

    useEffect(() => {
        const fetchIncidents = async () => {
            try {
                const data = await incidentService.getAllIncidents();
                // Filter out incidents without valid coordinates
                const validIncidents = data.filter(inc => inc.latitude && inc.longitude);
                setIncidents(validIncidents);
            } catch (error) {
                console.error("Failed to load incidents for map", error);
            } finally {
                setLoading(false);
            }
        };
        fetchIncidents();
    }, []);

    if (loading) return <div>Loading Map...</div>;

    return (
        <div className="space-y-6 h-[calc(100vh-8rem)] flex flex-col">
            <div>
                <h2 className="text-2xl font-bold text-slate-800">Live Incident Map</h2>
                <p className="text-slate-500 text-sm mt-1">Real-time geographical tracking of reported forest fires.</p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200 flex-1 relative z-0">
                <MapContainer 
                    center={incidents.length > 0 ? [incidents[0].latitude, incidents[0].longitude] : defaultCenter} 
                    zoom={incidents.length > 0 ? 8 : defaultZoom} 
                    scrollWheelZoom={true}
                    style={{ height: '100%', width: '100%', borderRadius: '0.5rem' }}
                >
                    <TileLayer
                        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                    />
                    
                    {incidents.map(incident => (
                        <Marker 
                            key={incident.id} 
                            position={[incident.latitude, incident.longitude]}
                            icon={getMarkerIcon(incident.severity)}
                        >
                            <Popup>
                                <div className="p-1">
                                    <h3 className="font-bold text-slate-800 mb-1">{incident.title}</h3>
                                    <p className="text-xs text-slate-500 mb-2">{incident.locationName}</p>
                                    <div className="flex justify-between items-center text-xs mb-3">
                                        <span className={`font-semibold ${
                                            incident.severity === 'HIGH' ? 'text-red-600' :
                                            incident.severity === 'MEDIUM' ? 'text-orange-600' :
                                            'text-green-600'
                                        }`}>
                                            Severty: {incident.severity}
                                        </span>
                                        <span className="text-slate-600">
                                            Status: {incident.status}
                                        </span>
                                    </div>
                                    <Link to={`/incidents/${incident.id}`} className="block w-full text-center bg-blue-600 hover:bg-blue-700 text-white text-xs py-1.5 rounded transition">
                                        View Details
                                    </Link>
                                </div>
                            </Popup>
                        </Marker>
                    ))}
                </MapContainer>
                
                {/* Legend Overlay */}
                <div className="absolute bottom-6 right-6 bg-white p-3 rounded-lg shadow-md border border-slate-200 z-[1000] text-sm">
                    <h4 className="font-bold mb-2">Severity Legend</h4>
                    <div className="space-y-2">
                        <div className="flex items-center space-x-2">
                            <span className="block w-3 h-3 rounded-full bg-red-600"></span>
                            <span>High Severity</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="block w-3 h-3 rounded-full bg-orange-500"></span>
                            <span>Medium Severity</span>
                        </div>
                        <div className="flex items-center space-x-2">
                            <span className="block w-3 h-3 rounded-full bg-green-500"></span>
                            <span>Low Severity</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default MapView;
