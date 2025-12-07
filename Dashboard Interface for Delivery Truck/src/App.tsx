import { useState } from 'react';
import { TruckDashboard } from './components/TruckDashboard';
import { NavigationView } from './components/NavigationView';
import { Truck, Map } from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState<'dashboard' | 'navigation'>('dashboard');

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navigation Tabs */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex gap-2">
            <button
              onClick={() => setActiveView('dashboard')}
              className={`flex items-center gap-2 px-6 py-4 border-b-4 transition-colors ${
                activeView === 'dashboard'
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Truck className="w-6 h-6" />
              <span>Tableau de bord</span>
            </button>
            <button
              onClick={() => setActiveView('navigation')}
              className={`flex items-center gap-2 px-6 py-4 border-b-4 transition-colors ${
                activeView === 'navigation'
                  ? 'border-green-600 text-green-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700'
              }`}
            >
              <Map className="w-6 h-6" />
              <span>Navigation GPS</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        {activeView === 'dashboard' ? <TruckDashboard /> : <NavigationView />}
      </div>
    </div>
  );
}
