import { Truck, User, Droplet } from 'lucide-react';

interface TruckInfoProps {
  data: {
    id: string;
    name: string;
    driver: string;
    capacity: number;
    currentVolume: number;
  };
}

export function TruckInfo({ data }: TruckInfoProps) {
  const fillPercentage = Math.round((data.currentVolume / data.capacity) * 100);

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-gray-900 mb-4 flex items-center gap-2">
        <Truck className="w-5 h-5 text-green-600" />
        Informations du camion
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Truck ID and Name */}
        <div className="space-y-4">
          <div>
            <label className="text-gray-500 block mb-1">ID du camion</label>
            <p className="text-gray-900">{data.id}</p>
          </div>
          <div>
            <label className="text-gray-500 block mb-1">Nom du véhicule</label>
            <p className="text-gray-900">{data.name}</p>
          </div>
          <div className="flex items-center gap-2">
            <User className="w-5 h-5 text-gray-400" />
            <div>
              <label className="text-gray-500 block">Conducteur</label>
              <p className="text-gray-900">{data.driver}</p>
            </div>
          </div>
        </div>

        {/* Capacity Information */}
        <div className="space-y-4">
          <div className="bg-green-50 rounded-lg p-4 border border-green-200">
            <div className="flex items-center gap-2 mb-2">
              <Droplet className="w-5 h-5 text-green-600" />
              <label className="text-green-900">Volume d&apos;huile</label>
            </div>
            <div className="flex items-baseline gap-2">
              <span className="text-green-900">{data.currentVolume.toLocaleString()} L</span>
              <span className="text-green-700">/ {data.capacity.toLocaleString()} L</span>
            </div>
            <div className="mt-3">
              <div className="flex justify-between text-green-700 mb-1">
                <span>Remplissage</span>
                <span>{fillPercentage}%</span>
              </div>
              <div className="w-full bg-green-200 rounded-full h-3 overflow-hidden">
                <div 
                  className="bg-green-600 h-full rounded-full transition-all duration-500"
                  style={{ width: `${fillPercentage}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
