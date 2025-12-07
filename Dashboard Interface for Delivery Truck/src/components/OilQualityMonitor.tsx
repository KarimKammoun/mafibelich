import { AlertTriangle, Droplet, Wind, Thermometer } from 'lucide-react';

interface OilQualityData {
  oxygenLevel: number; // %
  fillPercentage: number; // %
  temperature: number; // °C
}

interface OilQualityMonitorProps {
  data: OilQualityData;
}

export function OilQualityMonitor({ data }: OilQualityMonitorProps) {
  // Définir les alertes
  const oxygenAlert = data.oxygenLevel >= 3; // Alert if >= 3%
  const tempAlert = data.temperature < 15 || data.temperature > 25; // Alert if outside 15-25°C
  const fillAlert = data.fillPercentage > 95; // Alert if too full
  
  const hasAlert = oxygenAlert || tempAlert || fillAlert;

  const getOxygenColor = () => {
    if (data.oxygenLevel >= 3) return 'red';
    if (data.oxygenLevel >= 2.5) return 'yellow';
    return 'green';
  };

  const getTempColor = () => {
    if (data.temperature < 15 || data.temperature > 25) return 'red';
    if (data.temperature < 17 || data.temperature > 23) return 'yellow';
    return 'green';
  };

  const getFillColor = () => {
    if (data.fillPercentage > 95) return 'red';
    if (data.fillPercentage > 90) return 'yellow';
    return 'green';
  };

  const colorClasses = {
    green: {
      bg: 'bg-green-50',
      border: 'border-green-200',
      text: 'text-green-900',
      label: 'text-green-700',
      icon: 'text-green-600',
      progress: 'bg-green-600',
      progressBg: 'bg-green-200',
    },
    yellow: {
      bg: 'bg-yellow-50',
      border: 'border-yellow-300',
      text: 'text-yellow-900',
      label: 'text-yellow-800',
      icon: 'text-yellow-600',
      progress: 'bg-yellow-500',
      progressBg: 'bg-yellow-200',
    },
    red: {
      bg: 'bg-red-50',
      border: 'border-red-300',
      text: 'text-red-900',
      label: 'text-red-800',
      icon: 'text-red-600',
      progress: 'bg-red-600',
      progressBg: 'bg-red-200',
    },
  };

  const oxygenColor = getOxygenColor();
  const tempColor = getTempColor();
  const fillColor = getFillColor();

  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
      <h2 className="text-gray-900 mb-4 flex items-center gap-2">
        <Droplet className="w-5 h-5 text-green-600" />
        Qualité de l&apos;huile d&apos;olive
      </h2>

      {/* Alertes globales */}
      {hasAlert && (
        <div className="mb-6 bg-red-50 border-2 border-red-400 rounded-lg p-4">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-6 h-6 text-red-600 flex-shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="text-red-900 mb-2">Alertes détectées :</p>
              <ul className="space-y-1 text-red-800">
                {oxygenAlert && (
                  <li>• Taux d&apos;oxygène trop élevé ({data.oxygenLevel}%) - Risque d&apos;oxydation</li>
                )}
                {tempAlert && (
                  <li>• Température hors plage optimale ({data.temperature}°C) - Maintenir entre 15-25°C</li>
                )}
                {fillAlert && (
                  <li>• Niveau de remplissage critique ({data.fillPercentage}%) - Risque de débordement</li>
                )}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Indicateurs */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Oxygen Level */}
        <div className={`rounded-lg p-4 border-2 ${colorClasses[oxygenColor].bg} ${colorClasses[oxygenColor].border}`}>
          <div className="flex items-center gap-2 mb-3">
            <Wind className={`w-5 h-5 ${colorClasses[oxygenColor].icon}`} />
            <label className={colorClasses[oxygenColor].label}>Taux d&apos;oxygène</label>
          </div>
          <div className={`${colorClasses[oxygenColor].text} mb-2`}>
            {data.oxygenLevel.toFixed(1)}%
          </div>
          <div className={`w-full ${colorClasses[oxygenColor].progressBg} rounded-full h-2 overflow-hidden`}>
            <div 
              className={`${colorClasses[oxygenColor].progress} h-full rounded-full transition-all`}
              style={{ width: `${Math.min((data.oxygenLevel / 5) * 100, 100)}%` }}
            />
          </div>
          <p className={`${colorClasses[oxygenColor].label} mt-1`}>
            {oxygenAlert ? 'Hors norme' : 'Normal'}
          </p>
        </div>

        {/* Fill Percentage */}
        <div className={`rounded-lg p-4 border-2 ${colorClasses[fillColor].bg} ${colorClasses[fillColor].border}`}>
          <div className="flex items-center gap-2 mb-3">
            <Droplet className={`w-5 h-5 ${colorClasses[fillColor].icon}`} />
            <label className={colorClasses[fillColor].label}>Remplissage</label>
          </div>
          <div className={`${colorClasses[fillColor].text} mb-2`}>
            {data.fillPercentage}%
          </div>
          <div className={`w-full ${colorClasses[fillColor].progressBg} rounded-full h-2 overflow-hidden`}>
            <div 
              className={`${colorClasses[fillColor].progress} h-full rounded-full transition-all`}
              style={{ width: `${data.fillPercentage}%` }}
            />
          </div>
          <p className={`${colorClasses[fillColor].label} mt-1`}>
            {fillAlert ? 'Trop élevé' : 'Normal'}
          </p>
        </div>

        {/* Temperature */}
        <div className={`rounded-lg p-4 border-2 ${colorClasses[tempColor].bg} ${colorClasses[tempColor].border}`}>
          <div className="flex items-center gap-2 mb-3">
            <Thermometer className={`w-5 h-5 ${colorClasses[tempColor].icon}`} />
            <label className={colorClasses[tempColor].label}>Température</label>
          </div>
          <div className={`${colorClasses[tempColor].text} mb-2`}>
            {data.temperature}°C
          </div>
          <div className={`w-full ${colorClasses[tempColor].progressBg} rounded-full h-2 overflow-hidden`}>
            <div 
              className={`${colorClasses[tempColor].progress} h-full rounded-full transition-all`}
              style={{ width: `${Math.min((data.temperature / 40) * 100, 100)}%` }}
            />
          </div>
          <p className={`${colorClasses[tempColor].label} mt-1`}>
            {tempAlert ? 'Hors plage' : 'Optimal (15-25°C)'}
          </p>
        </div>
      </div>
    </div>
  );
}
