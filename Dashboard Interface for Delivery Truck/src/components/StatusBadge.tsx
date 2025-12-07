import { Truck, Clock, Droplet } from 'lucide-react';

interface StatusBadgeProps {
  status: 'waiting' | 'enroute' | 'unloading';
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusConfig = {
    waiting: {
      icon: Clock,
      label: 'En attente',
      emoji: '⏳',
      bgColor: 'bg-yellow-100',
      textColor: 'text-yellow-800',
      borderColor: 'border-yellow-300',
    },
    enroute: {
      icon: Truck,
      label: 'En route',
      emoji: '🚚',
      bgColor: 'bg-green-100',
      textColor: 'text-green-800',
      borderColor: 'border-green-300',
    },
    unloading: {
      icon: Droplet,
      label: 'Déchargement',
      emoji: '🛢️',
      bgColor: 'bg-blue-100',
      textColor: 'text-blue-800',
      borderColor: 'border-blue-300',
    },
  };

  const config = statusConfig[status];
  const Icon = config.icon;

  return (
    <div className={`flex items-center gap-3 px-5 py-3 rounded-lg border-2 ${config.bgColor} ${config.borderColor}`}>
      <span className="text-2xl">{config.emoji}</span>
      <div className="flex items-center gap-2">
        <Icon className={`w-5 h-5 ${config.textColor}`} />
        <span className={`${config.textColor}`}>{config.label}</span>
      </div>
    </div>
  );
}
