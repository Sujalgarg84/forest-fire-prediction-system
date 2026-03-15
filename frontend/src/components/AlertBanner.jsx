import React from 'react';
import { ShieldAlert, Info } from 'lucide-react';

const AlertBanner = ({ type = 'info', message }) => {
    const isError = type === 'error' || type === 'HIGH_SEVERITY_FIRE';
    const isWarning = type === 'warning' || type === 'PREDICTION_WARNING';

    let colorClasses = 'bg-blue-50 text-blue-800 border-blue-200';
    let Icon = Info;

    if (isError) {
        colorClasses = 'bg-red-50 text-red-800 border-red-200';
        Icon = ShieldAlert;
    } else if (isWarning) {
        colorClasses = 'bg-orange-50 text-orange-800 border-orange-200';
        Icon = ShieldAlert;
    }

    return (
        <div className={`p-4 mb-4 rounded-lg border flex items-start space-x-3 ${colorClasses}`}>
            <Icon className="mt-0.5 flex-shrink-0" size={20} />
            <div className="flex-1">
                <p className="text-sm font-medium">{message}</p>
            </div>
        </div>
    );
};

export default AlertBanner;
