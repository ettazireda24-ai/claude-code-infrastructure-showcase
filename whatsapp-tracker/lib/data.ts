import { Contact, Activity } from './types';

// Sample data for demonstration
export const initialContacts: Contact[] = [
  {
    id: '1',
    name: 'Ahmed Hassan',
    phone: '+20 123 456 7890',
    status: 'online',
    lastSeen: new Date().toISOString(),
    addedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    name: 'Sara Mohamed',
    phone: '+20 111 222 3333',
    status: 'offline',
    lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    addedAt: new Date(Date.now() - 14 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    name: 'Omar Ali',
    phone: '+20 100 555 6666',
    status: 'away',
    lastSeen: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    addedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    name: 'Fatima Ibrahim',
    phone: '+20 122 777 8888',
    status: 'online',
    lastSeen: new Date().toISOString(),
    addedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '5',
    name: 'Khaled Mahmoud',
    phone: '+20 109 999 0000',
    status: 'offline',
    lastSeen: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    addedAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000).toISOString(),
  },
];

export const initialActivities: Activity[] = [
  {
    id: '1',
    contactId: '1',
    contactName: 'Ahmed Hassan',
    type: 'status_change',
    timestamp: new Date().toISOString(),
    details: 'Came online',
    status: 'online',
  },
  {
    id: '2',
    contactId: '2',
    contactName: 'Sara Mohamed',
    type: 'status_change',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    details: 'Went offline',
    status: 'offline',
  },
  {
    id: '3',
    contactId: '4',
    contactName: 'Fatima Ibrahim',
    type: 'profile_update',
    timestamp: new Date(Date.now() - 3 * 60 * 60 * 1000).toISOString(),
    details: 'Updated profile picture',
  },
  {
    id: '4',
    contactId: '3',
    contactName: 'Omar Ali',
    type: 'status_change',
    timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000).toISOString(),
    details: 'Status changed to away',
    status: 'away',
  },
  {
    id: '5',
    contactId: '1',
    contactName: 'Ahmed Hassan',
    type: 'message',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    details: 'Sent a message',
  },
  {
    id: '6',
    contactId: '5',
    contactName: 'Khaled Mahmoud',
    type: 'call',
    timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000).toISOString(),
    details: 'Made a voice call',
  },
  {
    id: '7',
    contactId: '2',
    contactName: 'Sara Mohamed',
    type: 'status_change',
    timestamp: new Date(Date.now() - 8 * 60 * 60 * 1000).toISOString(),
    details: 'Came online',
    status: 'online',
  },
  {
    id: '8',
    contactId: '4',
    contactName: 'Fatima Ibrahim',
    type: 'status_change',
    timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000).toISOString(),
    details: 'Came online',
    status: 'online',
  },
];

// Helper functions
export function getAvatarColor(name: string): string {
  const colors = [
    '#3b82f6', // blue
    '#8b5cf6', // purple
    '#10b981', // green
    '#f59e0b', // orange
    '#ef4444', // red
    '#06b6d4', // cyan
    '#ec4899', // pink
  ];
  const index = name.charCodeAt(0) % colors.length;
  return colors[index];
}

export function getInitials(name: string): string {
  return name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);
}

export function formatRelativeTime(dateString: string): string {
  const date = new Date(dateString);
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffMins = Math.floor(diffMs / 60000);
  const diffHours = Math.floor(diffMs / 3600000);
  const diffDays = Math.floor(diffMs / 86400000);

  if (diffMins < 1) return 'Just now';
  if (diffMins < 60) return `${diffMins}m ago`;
  if (diffHours < 24) return `${diffHours}h ago`;
  if (diffDays < 7) return `${diffDays}d ago`;
  
  return date.toLocaleDateString();
}
