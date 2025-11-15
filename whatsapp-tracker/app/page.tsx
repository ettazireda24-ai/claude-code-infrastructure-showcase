'use client';

import { useEffect, useState } from 'react';
import StatCard from '@/components/StatCard';
import ContactCard from '@/components/ContactCard';
import ActivityItem from '@/components/ActivityItem';
import { Contact, Activity, Stats } from '@/lib/types';

export default function Dashboard() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalContacts: 0,
    onlineNow: 0,
    totalActivities: 0,
    todayActivities: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [contactsRes, activitiesRes] = await Promise.all([
        fetch('/api/contacts'),
        fetch('/api/activities'),
      ]);

      const contactsData = await contactsRes.json();
      const activitiesData = await activitiesRes.json();

      setContacts(contactsData);
      setActivities(activitiesData);

      // Calculate stats
      const onlineCount = contactsData.filter((c: Contact) => c.status === 'online').length;
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      const todayCount = activitiesData.filter(
        (a: Activity) => new Date(a.timestamp) >= today
      ).length;

      setStats({
        totalContacts: contactsData.length,
        onlineNow: onlineCount,
        totalActivities: activitiesData.length,
        todayActivities: todayCount,
      });

      setLoading(false);
    } catch (error) {
      console.error('Error fetching data:', error);
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-500"></div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Dashboard</h1>
        <p className="text-gray-600">Monitor your WhatsApp contacts activity</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard
          title="Total Contacts"
          value={stats.totalContacts}
          icon="👥"
          trend="All tracked contacts"
          color="#3b82f6"
        />
        <StatCard
          title="Online Now"
          value={stats.onlineNow}
          icon="🟢"
          trend="Currently active"
          color="#10b981"
        />
        <StatCard
          title="Total Activities"
          value={stats.totalActivities}
          icon="📊"
          trend="All time"
          color="#8b5cf6"
        />
        <StatCard
          title="Today's Activities"
          value={stats.todayActivities}
          icon="📅"
          trend="Last 24 hours"
          color="#f59e0b"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Recent Contacts */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Contacts</h2>
            <a
              href="/contacts"
              className="text-sm text-green-600 hover:text-green-700 font-medium"
            >
              View all →
            </a>
          </div>
          <div className="space-y-4">
            {contacts.slice(0, 5).map((contact) => (
              <ContactCard key={contact.id} contact={contact} />
            ))}
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl border border-gray-200 p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Recent Activity</h2>
            <button className="text-sm text-green-600 hover:text-green-700 font-medium">
              Refresh
            </button>
          </div>
          <div className="space-y-2 max-h-[600px] overflow-y-auto">
            {activities.slice(0, 10).map((activity) => (
              <ActivityItem key={activity.id} activity={activity} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
