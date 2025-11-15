import { Activity } from '@/lib/types';
import { formatRelativeTime, getAvatarColor, getInitials } from '@/lib/data';

interface ActivityItemProps {
  activity: Activity;
}

export default function ActivityItem({ activity }: ActivityItemProps) {
  const typeIcons = {
    status_change: '🔄',
    message: '💬',
    call: '📞',
    profile_update: '👤',
  };

  const typeColors = {
    status_change: 'bg-blue-100 text-blue-700',
    message: 'bg-green-100 text-green-700',
    call: 'bg-purple-100 text-purple-700',
    profile_update: 'bg-orange-100 text-orange-700',
  };

  return (
    <div className="flex items-start gap-4 p-4 hover:bg-gray-50 rounded-lg transition-colors">
      <div
        className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0"
        style={{ backgroundColor: getAvatarColor(activity.contactName) }}
      >
        {getInitials(activity.contactName)}
      </div>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 mb-1">
          <span className="font-medium text-gray-900">{activity.contactName}</span>
          <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${typeColors[activity.type]}`}>
            {typeIcons[activity.type]} {activity.type.replace('_', ' ')}
          </span>
        </div>
        <p className="text-sm text-gray-600">{activity.details}</p>
        <p className="text-xs text-gray-500 mt-1">{formatRelativeTime(activity.timestamp)}</p>
      </div>
    </div>
  );
}
