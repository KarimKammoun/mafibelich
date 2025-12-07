import { Tank, Truck } from '../App';
import { Droplet, AlertTriangle, Wrench, CheckCircle } from 'lucide-react';

interface TankOverviewProps {
  tanks: Tank[];
  trucks: Truck[];
}

export function TankOverview({ tanks, trucks }: TankOverviewProps) {
  const getStatusColor = (fillPercentage: number) => {
    if (fillPercentage >= 95) return 'bg-red-500';
    if (fillPercentage >= 80) return 'bg-yellow-500';
    return 'bg-green-500';
  };

  const getStatusIcon = (status: Tank['status']) => {
    switch (status) {
      case 'available':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
      case 'occupied':
        return <AlertTriangle className="w-4 h-4 text-yellow-600" />;
      case 'maintenance':
        return <Wrench className="w-4 h-4 text-red-600" />;
    }
  };

  const getStatusLabel = (status: Tank['status']) => {
    switch (status) {
      case 'available':
        return 'Disponible';
      case 'occupied':
        return 'Occupée';
      case 'maintenance':
        return 'Maintenance';
    }
  };

  const getIncomingVolume = (tankId: string) => {
    return trucks
      .filter(truck => truck.assignedTankId === tankId && truck.status !== 'ready')
      .reduce((sum, truck) => sum + truck.volume, 0);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Droplet className="w-5 h-5 text-green-600" />
        <h2 className="text-gray-900">Vue Générale des Réservoirs</h2>
      </div>

      <div className="space-y-4">
        {tanks.map(tank => {
          const fillPercentage = (tank.currentLevel / tank.maxCapacity) * 100;
          const incomingVolume = getIncomingVolume(tank.id);
          const projectedLevel = tank.currentLevel + incomingVolume;
          const projectedPercentage = (projectedLevel / tank.maxCapacity) * 100;

          return (
            <div key={tank.id} className="border border-gray-200 rounded-lg p-4 hover:border-green-300 transition-colors">
              {/* Header */}
              <div className="flex items-center justify-between mb-3">
                <div>
                  <h3 className="text-gray-900">{tank.name}</h3>
                  <p className="text-gray-500 text-sm">{tank.id}</p>
                </div>
                <div className="flex items-center gap-2">
                  {getStatusIcon(tank.status)}
                  <span className="text-gray-600 text-sm">{getStatusLabel(tank.status)}</span>
                </div>
              </div>

              {/* Progress Bar */}
              <div className="mb-3">
                <div className="flex items-center justify-between mb-1">
                  <span className="text-gray-600 text-sm">Niveau actuel</span>
                  <span className="text-gray-900">{fillPercentage.toFixed(1)}%</span>
                </div>
                <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getStatusColor(fillPercentage)} transition-all duration-500`}
                    style={{ width: `${fillPercentage}%` }}
                  />
                </div>
              </div>

              {/* Volume Info */}
              <div className="grid grid-cols-2 gap-4 mb-3">
                <div>
                  <p className="text-gray-500 text-sm">Actuel</p>
                  <p className="text-gray-900">{tank.currentLevel.toLocaleString()} L</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Capacité</p>
                  <p className="text-gray-900">{tank.maxCapacity.toLocaleString()} L</p>
                </div>
              </div>

              {/* Incoming Volume Alert */}
              {incomingVolume > 0 && (
                <div className={`mt-3 p-3 rounded-lg ${
                  projectedPercentage > 95 ? 'bg-red-50 border border-red-200' : 'bg-blue-50 border border-blue-200'
                }`}>
                  <p className="text-sm">
                    <span className={projectedPercentage > 95 ? 'text-red-700' : 'text-blue-700'}>
                      +{incomingVolume.toLocaleString()} L en route
                    </span>
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    Niveau projeté: {projectedPercentage.toFixed(1)}%
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
