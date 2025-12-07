import { useState, useEffect } from 'react';
import { Navigation, Clock, MapPin, AlertCircle, TrendingUp } from 'lucide-react';

export function NavigationView() {
  const [currentPosition, setCurrentPosition] = useState({ x: 50, y: 450 });
  const [progress, setProgress] = useState(0);

  // Animation du camion sur le trajet
  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        const newProgress = prev >= 100 ? 0 : prev + 0.5;
        
        // Calculer la position le long du trajet
        const path = getRoutePath();
        const point = getPointOnPath(path, newProgress / 100);
        setCurrentPosition(point);
        
        return newProgress;
      });
    }, 50);

    return () => clearInterval(interval);
  }, []);

  // Définir le trajet (courbe simplifiée)
  const getRoutePath = () => [
    { x: 50, y: 450 },
    { x: 150, y: 400 },
    { x: 250, y: 380 },
    { x: 350, y: 350 },
    { x: 450, y: 300 },
    { x: 550, y: 250 },
    { x: 650, y: 200 },
    { x: 700, y: 150 },
    { x: 750, y: 100 },
  ];

  const getPointOnPath = (path: Array<{ x: number; y: number }>, progress: number) => {
    const totalSegments = path.length - 1;
    const segment = Math.min(Math.floor(progress * totalSegments), totalSegments - 1);
    const segmentProgress = (progress * totalSegments) - segment;
    
    const start = path[segment];
    const end = path[segment + 1] || path[segment];
    
    return {
      x: start.x + (end.x - start.x) * segmentProgress,
      y: start.y + (end.y - start.y) * segmentProgress,
    };
  };

  const routePath = getRoutePath();
  const pathString = routePath.map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`).join(' ');

  // Données de navigation
  const navigationData = {
    destination: 'Moulin du Soleil, Aix-en-Provence',
    distanceRemaining: 47.3, // km
    eta: '14:30',
    currentTime: '13:55',
    averageSpeed: 65, // km/h
  };

  const trafficAlerts = [
    { id: 1, type: 'warning', message: 'Ralentissement 5 km - Travaux sur A8', severity: 'yellow' },
    { id: 2, type: 'info', message: 'Route dégagée après sortie 32', severity: 'green' },
  ];

  return (
    <div className="relative h-screen flex flex-col">
      {/* Navigation Info Bar */}
      <div className="bg-white border-b border-gray-200 p-4 z-10">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            {/* Destination */}
            <div className="flex items-start gap-3 flex-1">
              <MapPin className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
              <div>
                <label className="text-gray-500 block">Destination</label>
                <p className="text-gray-900">{navigationData.destination}</p>
              </div>
            </div>

            {/* Distance & ETA */}
            <div className="flex gap-6">
              <div className="text-center bg-green-50 px-4 py-2 rounded-lg border border-green-200">
                <label className="text-green-700 block">Distance</label>
                <p className="text-green-900">{navigationData.distanceRemaining} km</p>
              </div>
              <div className="text-center bg-blue-50 px-4 py-2 rounded-lg border border-blue-200">
                <Clock className="w-5 h-5 text-blue-600 mx-auto mb-1" />
                <label className="text-blue-700 block">ETA</label>
                <p className="text-blue-900">{navigationData.eta}</p>
              </div>
              <div className="text-center bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                <TrendingUp className="w-5 h-5 text-gray-600 mx-auto mb-1" />
                <label className="text-gray-600 block">Vitesse moy.</label>
                <p className="text-gray-900">{navigationData.averageSpeed} km/h</p>
              </div>
            </div>
          </div>

          {/* Traffic Alerts */}
          {trafficAlerts.length > 0 && (
            <div className="mt-4 space-y-2">
              {trafficAlerts.map((alert) => (
                <div
                  key={alert.id}
                  className={`flex items-start gap-3 p-3 rounded-lg border ${
                    alert.severity === 'yellow'
                      ? 'bg-yellow-50 border-yellow-300'
                      : 'bg-green-50 border-green-200'
                  }`}
                >
                  <AlertCircle
                    className={`w-5 h-5 flex-shrink-0 mt-0.5 ${
                      alert.severity === 'yellow' ? 'text-yellow-600' : 'text-green-600'
                    }`}
                  />
                  <p
                    className={
                      alert.severity === 'yellow' ? 'text-yellow-900' : 'text-green-900'
                    }
                  >
                    {alert.message}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Map View */}
      <div className="flex-1 bg-gradient-to-b from-blue-50 to-green-50 relative overflow-hidden">
        <svg
          viewBox="0 0 800 500"
          className="w-full h-full"
          style={{ minHeight: '500px' }}
        >
          {/* Background grid */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="1" />
            </pattern>
          </defs>
          <rect width="800" height="500" fill="url(#grid)" />

          {/* Cities/Landmarks */}
          <circle cx="50" cy="450" r="8" fill="#22c55e" stroke="white" strokeWidth="2" />
          <text x="50" y="475" textAnchor="middle" fill="#166534" fontSize="14">
            Départ
          </text>

          <circle cx="750" cy="100" r="8" fill="#dc2626" stroke="white" strokeWidth="2" />
          <text x="750" y="85" textAnchor="middle" fill="#991b1b" fontSize="14">
            Arrivée
          </text>

          {/* Recommended Route (AI optimized) */}
          <path
            d={pathString}
            fill="none"
            stroke="#3b82f6"
            strokeWidth="8"
            strokeLinecap="round"
            strokeLinejoin="round"
            opacity="0.3"
          />
          <path
            d={pathString}
            fill="none"
            stroke="#2563eb"
            strokeWidth="6"
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeDasharray="12 8"
          />

          {/* AI Route Label */}
          <g transform="translate(400, 320)">
            <rect x="-70" y="-15" width="140" height="30" rx="15" fill="#2563eb" />
            <text x="0" y="5" textAnchor="middle" fill="white" fontSize="12">
              🤖 Trajet IA optimisé
            </text>
          </g>

          {/* Traffic Warning Zone */}
          <circle cx="450" cy="300" r="25" fill="#fef3c7" opacity="0.7" />
          <circle cx="450" cy="300" r="20" fill="#fde68a" opacity="0.5" />
          <text x="450" y="305" textAnchor="middle" fill="#92400e" fontSize="20">
            ⚠️
          </text>

          {/* Truck (animated) */}
          <g transform={`translate(${currentPosition.x}, ${currentPosition.y})`}>
            {/* Truck shadow */}
            <ellipse cx="0" cy="8" rx="15" ry="5" fill="black" opacity="0.2" />
            
            {/* Truck icon */}
            <circle cx="0" cy="0" r="18" fill="#22c55e" stroke="white" strokeWidth="3" />
            <text x="0" y="6" textAnchor="middle" fill="white" fontSize="20">
              🚚
            </text>
            
            {/* Pulse effect */}
            <circle cx="0" cy="0" r="22" fill="none" stroke="#22c55e" strokeWidth="2" opacity="0.5">
              <animate attributeName="r" from="22" to="32" dur="2s" repeatCount="indefinite" />
              <animate attributeName="opacity" from="0.5" to="0" dur="2s" repeatCount="indefinite" />
            </circle>
          </g>

          {/* Progress indicator */}
          <g transform="translate(400, 480)">
            <rect x="-150" y="-15" width="300" height="8" rx="4" fill="#e5e7eb" />
            <rect x="-150" y="-15" width={`${progress * 3}`} height="8" rx="4" fill="#22c55e" />
            <text x="0" y="-25" textAnchor="middle" fill="#166534" fontSize="14">
              Progression : {Math.round(progress)}%
            </text>
          </g>
        </svg>

        {/* Navigation Controls */}
        <div className="absolute bottom-6 right-6 bg-white rounded-lg shadow-lg border border-gray-200 p-4">
          <div className="flex items-center gap-2 mb-2">
            <Navigation className="w-5 h-5 text-green-600" />
            <span className="text-gray-900">Navigation active</span>
          </div>
          <div className="flex gap-2">
            <button className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors">
              Recentrer
            </button>
            <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors">
              Options
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
