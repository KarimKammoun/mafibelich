import { useEffect, useRef, useState } from 'react';
import { Tank, Truck } from '../App';
import { MapPin, Navigation, Maximize2 } from 'lucide-react';

interface MapViewProps {
  tanks: Tank[];
  trucks: Truck[];
}

export function MapView({ tanks, trucks }: MapViewProps) {
  const [selectedItem, setSelectedItem] = useState<{ type: 'tank' | 'truck'; id: string } | null>(null);

  // Calculate bounds for positioning
  const allLats = [...tanks.map(t => t.position[0]), ...trucks.map(t => t.position[0])];
  const allLngs = [...tanks.map(t => t.position[1]), ...trucks.map(t => t.position[1])];
  const minLat = Math.min(...allLats);
  const maxLat = Math.max(...allLats);
  const minLng = Math.min(...allLngs);
  const maxLng = Math.max(...allLngs);
  
  const mapWidth = 800;
  const mapHeight = 400;
  const padding = 40;

  const latToY = (lat: number) => {
    return padding + ((maxLat - lat) / (maxLat - minLat)) * (mapHeight - 2 * padding);
  };

  const lngToX = (lng: number) => {
    return padding + ((lng - minLng) / (maxLng - minLng)) * (mapWidth - 2 * padding);
  };

  const formatETA = (eta: Date) => {
    const now = new Date();
    const diffMs = eta.getTime() - now.getTime();
    const diffMins = Math.round(diffMs / 60000);

    if (diffMins < 0) return 'Arrivé';
    if (diffMins < 60) return `${diffMins} min`;
    const hours = Math.floor(diffMins / 60);
    const mins = diffMins % 60;
    return `${hours}h ${mins}min`;
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <Navigation className="w-5 h-5 text-blue-600" />
          <h2 className="text-gray-900">Carte GPS Interactive</h2>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-green-600 rounded-full"></div>
            <span className="text-gray-600 text-sm">Réservoirs</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-blue-600 rounded-full"></div>
            <span className="text-gray-600 text-sm">Camions</span>
          </div>
        </div>
      </div>

      <div className="w-full rounded-lg overflow-hidden border border-gray-200 bg-gray-50 relative">
        <svg 
          viewBox={`0 0 ${mapWidth} ${mapHeight}`} 
          className="w-full h-auto"
          style={{ minHeight: '400px' }}
        >
          {/* Background grid */}
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#e5e7eb" strokeWidth="1"/>
            </pattern>
          </defs>
          <rect width={mapWidth} height={mapHeight} fill="url(#grid)" />
          
          {/* Routes from trucks to tanks */}
          {trucks.map(truck => {
            const tank = tanks.find(t => t.id === truck.assignedTankId);
            if (!tank || truck.status !== 'enroute') return null;
            
            const x1 = lngToX(truck.position[1]);
            const y1 = latToY(truck.position[0]);
            const x2 = lngToX(tank.position[1]);
            const y2 = latToY(tank.position[0]);
            
            return (
              <g key={`route-${truck.id}`}>
                <line
                  x1={x1}
                  y1={y1}
                  x2={x2}
                  y2={y2}
                  stroke="#3b82f6"
                  strokeWidth="2"
                  strokeDasharray="5,5"
                  opacity="0.4"
                />
              </g>
            );
          })}

          {/* Tank markers */}
          {tanks.map(tank => {
            const x = lngToX(tank.position[1]);
            const y = latToY(tank.position[0]);
            const isSelected = selectedItem?.type === 'tank' && selectedItem?.id === tank.id;
            const fillPercentage = (tank.currentLevel / tank.maxCapacity) * 100;
            const statusColor = fillPercentage >= 95 ? '#ef4444' : fillPercentage >= 80 ? '#eab308' : '#059669';
            
            return (
              <g 
                key={tank.id}
                onClick={() => setSelectedItem({ type: 'tank', id: tank.id })}
                className="cursor-pointer"
              >
                <circle
                  cx={x}
                  cy={y}
                  r={isSelected ? 16 : 12}
                  fill={statusColor}
                  stroke="white"
                  strokeWidth="3"
                  opacity="0.9"
                />
                <circle
                  cx={x}
                  cy={y}
                  r={isSelected ? 20 : 16}
                  fill="none"
                  stroke={statusColor}
                  strokeWidth="2"
                  opacity="0.3"
                />
                <text
                  x={x}
                  y={y - 20}
                  textAnchor="middle"
                  fontSize="12"
                  fill="#1f2937"
                  fontWeight="600"
                >
                  {tank.name}
                </text>
              </g>
            );
          })}

          {/* Truck markers */}
          {trucks.map(truck => {
            const x = lngToX(truck.position[1]);
            const y = latToY(truck.position[0]);
            const isSelected = selectedItem?.type === 'truck' && selectedItem?.id === truck.id;
            
            return (
              <g 
                key={truck.id}
                onClick={() => setSelectedItem({ type: 'truck', id: truck.id })}
                className="cursor-pointer"
              >
                <circle
                  cx={x}
                  cy={y}
                  r={isSelected ? 14 : 10}
                  fill="#3b82f6"
                  stroke="white"
                  strokeWidth="3"
                  opacity="0.9"
                />
                {truck.status === 'enroute' && (
                  <g>
                    <circle
                      cx={x}
                      cy={y}
                      r={isSelected ? 18 : 14}
                      fill="none"
                      stroke="#3b82f6"
                      strokeWidth="2"
                      opacity="0.3"
                    >
                      <animate
                        attributeName="r"
                        from={isSelected ? 14 : 10}
                        to={isSelected ? 22 : 18}
                        dur="2s"
                        repeatCount="indefinite"
                      />
                      <animate
                        attributeName="opacity"
                        from="0.6"
                        to="0"
                        dur="2s"
                        repeatCount="indefinite"
                      />
                    </circle>
                  </g>
                )}
                <text
                  x={x}
                  y={y + 25}
                  textAnchor="middle"
                  fontSize="11"
                  fill="#1f2937"
                  fontWeight="500"
                >
                  {truck.name}
                </text>
              </g>
            );
          })}
        </svg>

        {/* Info Panel */}
        {selectedItem && (
          <div className="absolute top-4 right-4 bg-white rounded-lg shadow-lg border border-gray-200 p-4 max-w-xs">
            {selectedItem.type === 'tank' ? (
              (() => {
                const tank = tanks.find(t => t.id === selectedItem.id);
                if (!tank) return null;
                const fillPercentage = (tank.currentLevel / tank.maxCapacity) * 100;
                return (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-gray-900">{tank.name}</h3>
                      <button 
                        onClick={() => setSelectedItem(null)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{tank.id}</p>
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-gray-500">Niveau</p>
                        <p className="text-gray-900">{tank.currentLevel.toLocaleString()} / {tank.maxCapacity.toLocaleString()} L</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Remplissage</p>
                        <p className="text-gray-900">{fillPercentage.toFixed(1)}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">État</p>
                        <p className={`text-sm ${
                          tank.status === 'available' ? 'text-green-600' :
                          tank.status === 'occupied' ? 'text-yellow-600' : 'text-red-600'
                        }`}>
                          {tank.status === 'available' ? 'Disponible' :
                           tank.status === 'occupied' ? 'Occupée' : 'Maintenance'}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })()
            ) : (
              (() => {
                const truck = trucks.find(t => t.id === selectedItem.id);
                const tank = trucks.find(t => t.id === selectedItem.id) 
                  ? tanks.find(t => t.id === trucks.find(tr => tr.id === selectedItem.id)!.assignedTankId)
                  : null;
                if (!truck) return null;
                return (
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-gray-900">{truck.name}</h3>
                      <button 
                        onClick={() => setSelectedItem(null)}
                        className="text-gray-400 hover:text-gray-600"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-gray-600 text-sm mb-2">{truck.id}</p>
                    <div className="space-y-2">
                      <div>
                        <p className="text-xs text-gray-500">Volume</p>
                        <p className="text-gray-900">{truck.volume.toLocaleString()} L</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Distance</p>
                        <p className="text-gray-900">{truck.distance.toFixed(1)} km</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">ETA</p>
                        <p className="text-gray-900">{formatETA(truck.eta)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Destination</p>
                        <p className="text-gray-900">{tank?.name || 'N/A'}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Statut</p>
                        <p className={`text-sm ${
                          truck.status === 'enroute' ? 'text-blue-600' :
                          truck.status === 'ready' ? 'text-green-600' : 'text-gray-600'
                        }`}>
                          {truck.status === 'enroute' ? 'En route' :
                           truck.status === 'ready' ? 'Prêt' : 'Départ prévu'}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        )}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-4">
        <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
          <p className="text-green-700 text-sm">Réservoirs</p>
          <p className="text-green-900">{tanks.length}</p>
        </div>
        <div className="text-center p-3 bg-blue-50 rounded-lg border border-blue-200">
          <p className="text-blue-700 text-sm">Camions actifs</p>
          <p className="text-blue-900">{trucks.filter(t => t.status === 'enroute').length}</p>
        </div>
        <div className="text-center p-3 bg-gray-50 rounded-lg border border-gray-200">
          <p className="text-gray-700 text-sm">En attente</p>
          <p className="text-gray-900">{trucks.filter(t => t.status === 'ready' || t.status === 'scheduled').length}</p>
        </div>
      </div>
    </div>
  );
}