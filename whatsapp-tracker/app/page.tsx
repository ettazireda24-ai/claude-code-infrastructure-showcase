'use client';

import { useEffect, useState } from 'react';
import StatCard from '@/components/StatCard';
import ActivityFeed from '@/components/ActivityFeed';
import ContactCard from '@/components/ContactCard';
import { Contact, Activity, Stats } from '@/lib/types';

export default function Dashboard() {
  const [stats, setStats] = useState<Stats>({
    totalContacts: 0,
    onlineNow: 0,
    totalActivities: 0,
    activitiesToday: 0,
  });
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [statsRes, contactsRes, activitiesRes] = await Promise.all([
        fetch('/api/stats'),
        fetch('/api/contacts'),
        fetch('/api/activities'),
      ]);

      const statsData = await statsRes.json();
      const contactsData = await contactsRes.json();
      const activitiesData = await activitiesRes.json();

      setStats(statsData);
      setContacts(contactsData);
      setActivities(activitiesData);
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Monitor your WhatsApp contacts activity</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Contacts"
          value={stats.totalContacts}
          icon="👥"
          color="#3b82f6"
        />
        <StatCard
          title="Online Now"
          value={stats.onlineNow}
          icon="🟢"
          color="#10b981"
        />
        <StatCard
          title="Total Activities"
          value={stats.totalActivities}
          icon="📊"
          color="#8b5cf6"
        />
        <StatCard
          title="Activities Today"
          value={stats.activitiesToday}
          icon="📅"
          trend="+12%"
          color="#f59e0b"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
              <span className="text-sm text-gray-500">Last 24 hours</span>
            </div>
            <ActivityFeed activities={activities} limit={10} />
          </div>
        </div>

        <div>
          <div className="bg-white rounded-xl p-6 border border-gray-200">
            <h2 className="text-xl font-bold text-gray-900 mb-6">
              Online Contacts
            </h2>
            <div className="space-y-4">
              {contacts
                .filter((c) => c.status === 'online')
                .slice(0, 5)
                .map((contact) => (
                  <ContactCard key={contact.id} contact={contact} />
                ))}
              {contacts.filter((c) => c.status === 'online').length === 0 && (
                <div className="text-center py-8 text-gray-500">
                  <p className="text-4xl mb-2">😴</p>
                  <p>No contacts online</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
