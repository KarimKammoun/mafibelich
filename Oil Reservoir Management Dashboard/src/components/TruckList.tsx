import { Truck, Tank } from '../App';
import { TruckIcon, Clock, Package, MapPin, AlertCircle } from 'lucide-react';

interface TruckListProps {
  trucks: Truck[];
  tanks: Tank[];
}

export function TruckList({ trucks, tanks }: TruckListProps) {
  const getStatusColor = (status: Truck['status']) => {
    switch (status) {
      case 'enroute':
        return 'bg-blue-100 text-blue-700';
      case 'ready':
        return 'bg-green-100 text-green-700';
      case 'scheduled':
        return 'bg-gray-100 text-gray-700';
    }
  };

  const getStatusLabel = (status: Truck['status']) => {
    switch (status) {
      case 'enroute':
        return 'En route';
      case 'ready':
        return 'Prêt';
      case 'scheduled':
        return 'Départ prévu';
    }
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

  // Check for conflicts (multiple trucks to same tank)
  const hasConflict = (truck: Truck) => {
    return trucks.filter(t => t.assignedTankId === truck.assignedTankId && t.id !== truck.id).length > 0;
  };

  const sortedTrucks = [...trucks].sort((a, b) => a.eta.getTime() - b.eta.getTime());

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <TruckIcon className="w-5 h-5 text-blue-600" />
        <h2 className="text-gray-900">Arrivées des Camions</h2>
      </div>

      <div className="space-y-3">
        {sortedTrucks.map(truck => {
          const tank = tanks.find(t => t.id === truck.assignedTankId);
          const conflict = hasConflict(truck);

          return (
            <div
              key={truck.id}
              className={`border rounded-lg p-4 transition-all ${
                conflict 
                  ? 'border-red-300 bg-red-50' 
                  : 'border-gray-200 hover:border-blue-300'
              }`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-gray-900">{truck.name}</h3>
                  <p className="text-gray-500 text-sm">{truck.id}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs ${getStatusColor(truck.status)}`}>
                  {getStatusLabel(truck.status)}
                </span>
              </div>

              {/* Info Grid */}
              <div className="grid grid-cols-3 gap-4 mb-3">
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <Package className="w-3 h-3 text-gray-400" />
                    <span className="text-gray-500 text-xs">Volume</span>
                  </div>
                  <p className="text-gray-900 text-sm">{truck.volume.toLocaleString()} L</p>
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <span className="text-gray-500 text-xs">ETA</span>
                  </div>
                  <p className="text-gray-900 text-sm">{formatETA(truck.eta)}</p>
                </div>
                <div>
                  <div className="flex items-center gap-1 mb-1">
                    <MapPin className="w-3 h-3 text-gray-400" />
                    <span className="text-gray-500 text-xs">Distance</span>
                  </div>
                  <p className="text-gray-900 text-sm">{truck.distance.toFixed(1)} km</p>
                </div>
              </div>

              {/* Tank Assignment */}
              <div className="flex items-center gap-2 p-2 bg-gray-50 rounded">
                <span className="text-gray-600 text-sm">
                  Destination: <span className="text-gray-900">{tank?.name || 'N/A'}</span>
                </span>
              </div>

              {/* Conflict Alert */}
              {conflict && (
                <div className="mt-3 flex items-start gap-2 p-3 bg-red-100 border border-red-200 rounded">
                  <AlertCircle className="w-4 h-4 text-red-600 flex-shrink-0 mt-0.5" />
                  <div>
                    <p className="text-red-700 text-sm">Conflit détecté</p>
                    <p className="text-red-600 text-xs mt-1">
                      Plusieurs camions assignés au même réservoir
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
