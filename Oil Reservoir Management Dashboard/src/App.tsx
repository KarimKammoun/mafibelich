import { useState, useEffect } from 'react';
import { TankOverview } from './components/TankOverview';
import { TruckList } from './components/TruckList';
import { MapView } from './components/MapView';
import { AIPlanner } from './components/AIPlanner';
import { Activity } from 'lucide-react';

export interface Tank {
  id: string;
  name: string;
  currentLevel: number;
  maxCapacity: number;
  status: 'available' | 'occupied' | 'maintenance';
  position: [number, number];
}

export interface Truck {
  id: string;
  name: string;
  volume: number;
  eta: Date;
  status: 'enroute' | 'ready' | 'scheduled';
  assignedTankId: string;
  position: [number, number];
  distance: number;
}

export interface AIRecommendation {
  truckId: string;
  recommendedDeparture: Date;
  reason: string;
  priority: 'high' | 'medium' | 'low';
}

export default function App() {
  const [tanks, setTanks] = useState<Tank[]>([
    {
      id: 'T1',
      name: 'Réservoir A',
      currentLevel: 15000,
      maxCapacity: 20000,
      status: 'available',
      position: [36.8065, 10.1815]
    },
    {
      id: 'T2',
      name: 'Réservoir B',
      currentLevel: 18500,
      maxCapacity: 20000,
      status: 'occupied',
      position: [36.8075, 10.1825]
    },
    {
      id: 'T3',
      name: 'Réservoir C',
      currentLevel: 8000,
      maxCapacity: 25000,
      status: 'available',
      position: [36.8055, 10.1835]
    },
    {
      id: 'T4',
      name: 'Réservoir D',
      currentLevel: 19800,
      maxCapacity: 20000,
      status: 'available',
      position: [36.8085, 10.1845]
    },
    {
      id: 'T5',
      name: 'Réservoir E',
      currentLevel: 5000,
      maxCapacity: 15000,
      status: 'maintenance',
      position: [36.8045, 10.1805]
    }
  ]);

  const [trucks, setTrucks] = useState<Truck[]>([
    {
      id: 'C1',
      name: 'Camion Alpha',
      volume: 3000,
      eta: new Date(Date.now() + 25 * 60000),
      status: 'enroute',
      assignedTankId: 'T1',
      position: [36.7465, 10.1315],
      distance: 8.5
    },
    {
      id: 'C2',
      name: 'Camion Beta',
      volume: 2500,
      eta: new Date(Date.now() + 45 * 60000),
      status: 'enroute',
      assignedTankId: 'T2',
      position: [36.7265, 10.2115],
      distance: 12.3
    },
    {
      id: 'C3',
      name: 'Camion Gamma',
      volume: 4000,
      eta: new Date(Date.now() + 15 * 60000),
      status: 'enroute',
      assignedTankId: 'T3',
      position: [36.7865, 10.1515],
      distance: 3.2
    },
    {
      id: 'C4',
      name: 'Camion Delta',
      volume: 3500,
      eta: new Date(Date.now() + 90 * 60000),
      status: 'scheduled',
      assignedTankId: 'T1',
      position: [36.6865, 10.0915],
      distance: 18.7
    },
    {
      id: 'C5',
      name: 'Camion Epsilon',
      volume: 2000,
      eta: new Date(Date.now() + 60 * 60000),
      status: 'ready',
      assignedTankId: 'T4',
      position: [36.7165, 10.1715],
      distance: 10.5
    }
  ]);

  const [recommendations, setRecommendations] = useState<AIRecommendation[]>([]);

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setTrucks(prevTrucks =>
        prevTrucks.map(truck => {
          if (truck.status === 'enroute') {
            const newDistance = Math.max(0, truck.distance - 0.1);
            const tankPos = tanks.find(t => t.id === truck.assignedTankId)?.position || [36.8065, 10.1815];
            
            // Move truck closer to destination
            const progress = 1 - (newDistance / truck.distance);
            const newLat = truck.position[0] + (tankPos[0] - truck.position[0]) * 0.01;
            const newLng = truck.position[1] + (tankPos[1] - truck.position[1]) * 0.01;

            return {
              ...truck,
              distance: newDistance,
              position: [newLat, newLng] as [number, number],
              eta: new Date(Date.now() + newDistance * 3 * 60000)
            };
          }
          return truck;
        })
      );
    }, 5000);

    return () => clearInterval(interval);
  }, [tanks]);

  // AI Planning Logic
  useEffect(() => {
    const calculateRecommendations = () => {
      const newRecommendations: AIRecommendation[] = [];

      trucks.forEach(truck => {
        const tank = tanks.find(t => t.id === truck.assignedTankId);
        if (!tank) return;

        const fillPercentage = (tank.currentLevel / tank.maxCapacity) * 100;
        const spaceAvailable = tank.maxCapacity - tank.currentLevel;

        // Check for conflicts - other trucks going to same tank
        const conflictingTrucks = trucks.filter(
          t => t.id !== truck.id && t.assignedTankId === truck.assignedTankId
        );

        let reason = '';
        let priority: 'high' | 'medium' | 'low' = 'medium';
        let departureDelay = 0;

        if (fillPercentage > 90) {
          reason = 'Réservoir presque plein - retarder le départ';
          priority = 'high';
          departureDelay = 60;
        } else if (conflictingTrucks.length > 0 && conflictingTrucks.some(t => t.eta < truck.eta)) {
          reason = `Conflit détecté avec ${conflictingTrucks[0].name} - ajuster le départ`;
          priority = 'high';
          departureDelay = 45;
        } else if (spaceAvailable < truck.volume) {
          reason = 'Capacité insuffisante - réassignation recommandée';
          priority = 'high';
          departureDelay = 30;
        } else if (fillPercentage < 40) {
          reason = 'Réservoir optimal - départ immédiat recommandé';
          priority = 'low';
          departureDelay = -10;
        } else {
          reason = 'Conditions normales - départ selon planning';
          priority = 'medium';
        }

        newRecommendations.push({
          truckId: truck.id,
          recommendedDeparture: new Date(truck.eta.getTime() - departureDelay * 60000),
          reason,
          priority
        });
      });

      setRecommendations(newRecommendations);
    };

    calculateRecommendations();
    const interval = setInterval(calculateRecommendations, 10000);
    return () => clearInterval(interval);
  }, [trucks, tanks]);

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-600 rounded-lg flex items-center justify-center">
            <Activity className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-gray-900">Dashboard Réservoirs d'Huile d'Olive</h1>
            <p className="text-gray-500 text-sm">Suivi en temps réel et optimisation IA</p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Tank Overview */}
          <div className="lg:col-span-1">
            <TankOverview tanks={tanks} trucks={trucks} />
          </div>

          {/* Map View */}
          <div className="lg:col-span-2">
            <MapView tanks={tanks} trucks={trucks} />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Truck List */}
          <TruckList trucks={trucks} tanks={tanks} />

          {/* AI Planner */}
          <AIPlanner recommendations={recommendations} trucks={trucks} />
        </div>
      </main>
    </div>
  );
}
