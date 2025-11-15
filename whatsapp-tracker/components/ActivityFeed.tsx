'use client';

import { Activity } from '@/lib/types';
import { formatRelativeTime, getActivityIcon, getStatusColor } from '@/lib/utils';

interface ActivityFeedProps {
  activities: Activity[];
  limit?: number;
}

export default function ActivityFeed({ activities, limit }: ActivityFeedProps) {
  const displayActivities = limit ? activities.slice(0, limit) : activities;

  return (
    <div className="space-y-3">
      {displayActivities.map((activity) => (
        <div
          key={activity.id}
          className="bg-white rounded-lg p-4 border border-gray-200 hover:shadow-md transition-shadow"
        >
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-xl flex-shrink-0">
              {getActivityIcon(activity.type)}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1">
                  <p className="font-medium text-gray-900">
                    {activity.contactName}
                  </p>
                  <p className="text-sm text-gray-600 mt-0.5">
                    {activity.details}
                  </p>
                </div>
                {activity.status && (
                  <span
                    className="px-2 py-1 rounded-full text-xs font-medium capitalize flex-shrink-0"
                    style={{
                      backgroundColor: `${getStatusColor(activity.status)}20`,
                      color: getStatusColor(activity.status),
                    }}
                  >
                    {activity.status}
                  </span>
                )}
              </div>
              <p className="text-xs text-gray-500 mt-2">
                {formatRelativeTime(activity.timestamp)}
              </p>
            </div>
          </div>
        </div>
      ))}
      {displayActivities.length === 0 && (
        <div className="text-center py-12 text-gray-500">
          <p className="text-4xl mb-2">📭</p>
          <p>No activities yet</p>
        </div>
      )}
    </div>
  );
}
