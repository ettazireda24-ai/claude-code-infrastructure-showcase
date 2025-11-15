export interface Contact {
  id: string;
  name: string;
  phone: string;
  avatar?: string;
  status: 'online' | 'offline' | 'away';
  lastSeen: string;
  addedAt: string;
}

export interface Activity {
  id: string;
  contactId: string;
  contactName: string;
  type: 'status_change' | 'message' | 'call' | 'profile_update';
  timestamp: string;
  details: string;
  status?: 'online' | 'offline' | 'away';
}

export interface Stats {
  totalContacts: number;
  onlineNow: number;
  totalActivities: number;
  activitiesToday: number;
}
