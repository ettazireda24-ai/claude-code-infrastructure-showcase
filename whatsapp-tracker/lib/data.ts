import { Contact, Activity } from './types';
import { v4 as uuidv4 } from 'uuid';

// Sample data for demonstration
export const initialContacts: Contact[] = [
  {
    id: '1',
    name: 'Ahmed Hassan',
    phone: '+966501234567',
    status: 'online',
    lastSeen: new Date().toISOString(),
    addedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '2',
    name: 'Sara Mohammed',
    phone: '+966509876543',
    status: 'offline',
    lastSeen: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    addedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '3',
    name: 'Khaled Ali',
    phone: '+966551234567',
    status: 'away',
    lastSeen: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    addedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: '4',
    name: 'Fatima Abdullah',
    phone: '+966559876543',
    status: 'online',
    lastSeen: new Date().toISOString(),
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
    contactName: 'Sara Mohammed',
    type: 'status_change',
    timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000).toISOString(),
    details: 'Went offline',
    status: 'offline',
  },
  {
    id: '3',
    contactId: '1',
    contactName: 'Ahmed Hassan',
    type: 'profile_update',
    timestamp: new Date(Date.now() - 5 * 60 * 60 * 1000).toISOString(),
    details: 'Updated profile picture',
  },
  {
    id: '4',
    contactId: '3',
    contactName: 'Khaled Ali',
    type: 'status_change',
    timestamp: new Date(Date.now() - 30 * 60 * 1000).toISOString(),
    details: 'Status changed to away',
    status: 'away',
  },
  {
    id: '5',
    contactId: '4',
    contactName: 'Fatima Abdullah',
    type: 'status_change',
    timestamp: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    details: 'Came online',
    status: 'online',
  },
];

// In-memory storage (in production, use a database)
let contacts: Contact[] = [...initialContacts];
let activities: Activity[] = [...initialActivities];

export const dataStore = {
  // Contacts
  getContacts: () => contacts,
  getContact: (id: string) => contacts.find(c => c.id === id),
  addContact: (contact: Omit<Contact, 'id' | 'addedAt'>) => {
    const newContact: Contact = {
      ...contact,
      id: uuidv4(),
      addedAt: new Date().toISOString(),
    };
    contacts.push(newContact);
    
    // Add activity
    const activity: Activity = {
      id: uuidv4(),
      contactId: newContact.id,
      contactName: newContact.name,
      type: 'status_change',
      timestamp: new Date().toISOString(),
      details: 'Contact added to tracking',
    };
    activities.unshift(activity);
    
    return newContact;
  },
  updateContact: (id: string, updates: Partial<Contact>) => {
    const index = contacts.findIndex(c => c.id === id);
    if (index !== -1) {
      const oldContact = contacts[index];
      contacts[index] = { ...oldContact, ...updates };
      
      // Log activity if status changed
      if (updates.status && updates.status !== oldContact.status) {
        const activity: Activity = {
          id: uuidv4(),
          contactId: id,
          contactName: contacts[index].name,
          type: 'status_change',
          timestamp: new Date().toISOString(),
          details: `Status changed to ${updates.status}`,
          status: updates.status,
        };
        activities.unshift(activity);
      }
      
      return contacts[index];
    }
    return null;
  },
  deleteContact: (id: string) => {
    const index = contacts.findIndex(c => c.id === id);
    if (index !== -1) {
      const deleted = contacts.splice(index, 1)[0];
      // Remove associated activities
      activities = activities.filter(a => a.contactId !== id);
      return deleted;
    }
    return null;
  },

  // Activities
  getActivities: () => activities,
  getContactActivities: (contactId: string) => 
    activities.filter(a => a.contactId === contactId),
  addActivity: (activity: Omit<Activity, 'id' | 'timestamp'>) => {
    const newActivity: Activity = {
      ...activity,
      id: uuidv4(),
      timestamp: new Date().toISOString(),
    };
    activities.unshift(newActivity);
    return newActivity;
  },
};
