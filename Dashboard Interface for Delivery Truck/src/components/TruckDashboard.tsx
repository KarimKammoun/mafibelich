import { useState } from 'react';
import { TruckInfo } from './TruckInfo';
import { OilQualityMonitor } from './OilQualityMonitor';
import { ActionButtons } from './ActionButtons';
import { StatusBadge } from './StatusBadge';

export function TruckDashboard() {
  const [truckStatus, setTruckStatus] = useState<'waiting' | 'enroute' | 'unloading'>('enroute');

  // Données simulées
  const truckData = {
    id: 'OT-2024-042',
    name: 'Camion Olive Express 3',
    driver: 'Pierre Dubois',
    capacity: 5000, // litres
    currentVolume: 3850, // litres
  };

  const oilQualityData = {
    oxygenLevel: 2.8, // % (normal: < 3%)
    fillPercentage: 77, // % (truckData.currentVolume / truckData.capacity * 100)
    temperature: 22, // °C (optimal: 15-25°C)
  };

  return (
    <div className="p-4 md:p-6 space-y-6">
      {/* Header with Status */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-gray-900">Dashboard de livraison</h1>
          <p className="text-gray-600 mt-1">Suivi en temps réel de votre véhicule</p>
        </div>
        <StatusBadge status={truckStatus} />
      </div>

      {/* Truck Information */}
      <TruckInfo data={truckData} />

      {/* Oil Quality Monitor */}
      <OilQualityMonitor data={oilQualityData} />

      {/* Action Buttons */}
      <ActionButtons 
        currentStatus={truckStatus}
        onStatusChange={setTruckStatus}
      />
    </div>
  );
}
