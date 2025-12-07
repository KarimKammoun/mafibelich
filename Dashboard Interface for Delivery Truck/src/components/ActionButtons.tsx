import { PlayCircle, CheckCircle, PackageCheck } from 'lucide-react';

interface ActionButtonsProps {
  currentStatus: 'waiting' | 'enroute' | 'unloading';
  onStatusChange: (status: 'waiting' | 'enroute' | 'unloading') => void;
}

export function ActionButtons({ currentStatus, onStatusChange }: ActionButtonsProps) {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-gray-900 mb-4">Actions rapides</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Confirm Departure */}
        <button
          onClick={() => onStatusChange('enroute')}
          disabled={currentStatus === 'enroute'}
          className={`flex flex-col items-center gap-3 p-6 rounded-lg border-2 transition-all ${
            currentStatus === 'enroute'
              ? 'bg-green-50 border-green-300 text-green-600 cursor-not-allowed'
              : 'bg-white border-gray-300 text-gray-900 hover:border-green-500 hover:bg-green-50'
          }`}
        >
          <PlayCircle className="w-10 h-10" />
          <span>Confirmer départ</span>
          {currentStatus === 'enroute' && (
            <span className="text-green-600">✓ En cours</span>
          )}
        </button>

        {/* Start Unloading */}
        <button
          onClick={() => onStatusChange('unloading')}
          disabled={currentStatus === 'unloading'}
          className={`flex flex-col items-center gap-3 p-6 rounded-lg border-2 transition-all ${
            currentStatus === 'unloading'
              ? 'bg-blue-50 border-blue-300 text-blue-600 cursor-not-allowed'
              : 'bg-white border-gray-300 text-gray-900 hover:border-blue-500 hover:bg-blue-50'
          }`}
        >
          <PackageCheck className="w-10 h-10" />
          <span>Décharger</span>
          {currentStatus === 'unloading' && (
            <span className="text-blue-600">✓ En cours</span>
          )}
        </button>

        {/* Confirm Delivery */}
        <button
          onClick={() => {
            alert('Livraison confirmée ! Merci.');
            onStatusChange('waiting');
          }}
          className="flex flex-col items-center gap-3 p-6 rounded-lg border-2 bg-white border-gray-300 text-gray-900 hover:border-green-500 hover:bg-green-50 transition-all"
        >
          <CheckCircle className="w-10 h-10" />
          <span>Confirmer livraison</span>
        </button>
      </div>
    </div>
  );
}
