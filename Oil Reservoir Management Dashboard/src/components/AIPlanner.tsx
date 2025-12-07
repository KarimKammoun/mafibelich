import { AIRecommendation, Truck } from '../App';
import { Brain, AlertTriangle, CheckCircle, Clock } from 'lucide-react';

interface AIPlannerProps {
  recommendations: AIRecommendation[];
  trucks: Truck[];
}

export function AIPlanner({ recommendations, trucks }: AIPlannerProps) {
  const getPriorityColor = (priority: AIRecommendation['priority']) => {
    switch (priority) {
      case 'high':
        return 'bg-red-100 border-red-300 text-red-700';
      case 'medium':
        return 'bg-yellow-100 border-yellow-300 text-yellow-700';
      case 'low':
        return 'bg-green-100 border-green-300 text-green-700';
    }
  };

  const getPriorityIcon = (priority: AIRecommendation['priority']) => {
    switch (priority) {
      case 'high':
        return <AlertTriangle className="w-4 h-4 text-red-600" />;
      case 'medium':
        return <Clock className="w-4 h-4 text-yellow-600" />;
      case 'low':
        return <CheckCircle className="w-4 h-4 text-green-600" />;
    }
  };

  const getPriorityLabel = (priority: AIRecommendation['priority']) => {
    switch (priority) {
      case 'high':
        return 'Priorité Haute';
      case 'medium':
        return 'Priorité Moyenne';
      case 'low':
        return 'Priorité Basse';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
  };

  const sortedRecommendations = [...recommendations].sort((a, b) => {
    const priorityOrder = { high: 0, medium: 1, low: 2 };
    return priorityOrder[a.priority] - priorityOrder[b.priority];
  });

  return (
    <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
      <div className="flex items-center gap-2 mb-4">
        <Brain className="w-5 h-5 text-purple-600" />
        <h2 className="text-gray-900">Planification Intelligente IA</h2>
      </div>

      <div className="mb-6 p-4 bg-purple-50 border border-purple-200 rounded-lg">
        <h3 className="text-purple-900 text-sm mb-2">Algorithme d'Optimisation</h3>
        <p className="text-purple-700 text-xs leading-relaxed">
          L'IA analyse en temps réel les capacités des réservoirs, les positions des camions, 
          et les ETAs pour optimiser les départs et éviter les conflits de livraison.
        </p>
      </div>

      <div className="space-y-3">
        {sortedRecommendations.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <Brain className="w-12 h-12 mx-auto mb-2 text-gray-300" />
            <p className="text-sm">Calcul des recommandations...</p>
          </div>
        ) : (
          sortedRecommendations.map(rec => {
            const truck = trucks.find(t => t.id === rec.truckId);
            if (!truck) return null;

            return (
              <div
                key={rec.truckId}
                className={`border rounded-lg p-4 ${getPriorityColor(rec.priority)}`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h3 className="text-gray-900">{truck.name}</h3>
                    <p className="text-gray-600 text-sm">{truck.id}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    {getPriorityIcon(rec.priority)}
                    <span className="text-xs">{getPriorityLabel(rec.priority)}</span>
                  </div>
                </div>

                {/* Recommendation */}
                <div className="mb-3">
                  <p className="text-gray-700 text-sm mb-2">{rec.reason}</p>
                  <div className="flex items-center gap-4">
                    <div>
                      <p className="text-xs text-gray-600">Départ recommandé</p>
                      <p className="text-gray-900">{formatTime(rec.recommendedDeparture)}</p>
                    </div>
                    <div>
                      <p className="text-xs text-gray-600">ETA actuel</p>
                      <p className="text-gray-900">{formatTime(truck.eta)}</p>
                    </div>
                  </div>
                </div>

                {/* Action Button */}
                <button className="w-full py-2 px-4 bg-white border border-gray-300 rounded-lg text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                  Appliquer la recommandation
                </button>
              </div>
            );
          })
        )}
      </div>

      {/* Stats */}
      <div className="mt-6 grid grid-cols-3 gap-3">
        <div className="text-center p-3 bg-red-50 rounded-lg border border-red-200">
          <p className="text-red-700 text-xs">Haute</p>
          <p className="text-red-900">
            {recommendations.filter(r => r.priority === 'high').length}
          </p>
        </div>
        <div className="text-center p-3 bg-yellow-50 rounded-lg border border-yellow-200">
          <p className="text-yellow-700 text-xs">Moyenne</p>
          <p className="text-yellow-900">
            {recommendations.filter(r => r.priority === 'medium').length}
          </p>
        </div>
        <div className="text-center p-3 bg-green-50 rounded-lg border border-green-200">
          <p className="text-green-700 text-xs">Basse</p>
          <p className="text-green-900">
            {recommendations.filter(r => r.priority === 'low').length}
          </p>
        </div>
      </div>
    </div>
  );
}
