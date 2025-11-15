'use client';

import { useEffect, useState } from 'react';
import {
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { Contact, Activity } from '@/lib/types';

export default function AnalyticsPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [activities, setActivities] = useState<Activity[]>([]);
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
    } catch (error) {
      console.error('Failed to fetch data:', error);
    } finally {
      setLoading(false);
    }
  };

  const statusData = [
    {
      name: 'Online',
      value: contacts.filter((c) => c.status === 'online').length,
      color: '#10b981',
    },
    {
      name: 'Offline',
      value: contacts.filter((c) => c.status === 'offline').length,
      color: '#6b7280',
    },
    {
      name: 'Away',
      value: contacts.filter((c) => c.status === 'away').length,
      color: '#f59e0b',
    },
  ];

  const activityTypeData = [
    {
      name: 'Status Changes',
      value: activities.filter((a) => a.type === 'status_change').length,
    },
    {
      name: 'Profile Updates',
      value: activities.filter((a) => a.type === 'profile_update').length,
    },
    {
      name: 'Messages',
      value: activities.filter((a) => a.type === 'message').length,
    },
    {
      name: 'Calls',
      value: activities.filter((a) => a.type === 'call').length,
    },
  ];

  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const date = new Date();
    date.setDate(date.getDate() - (6 - i));
    return date.toISOString().split('T')[0];
  });

  const activityTrendData = last7Days.map((date) => {
    const dayActivities = activities.filter(
      (a) => a.timestamp.split('T')[0] === date
    );
    return {
      date: new Date(date).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
      }),
      activities: dayActivities.length,
    };
  });

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-green-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-gray-600">Loading analytics...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Analytics</h1>
        <p className="text-gray-600">
          Visualize your WhatsApp tracking data
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Contact Status Distribution
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={statusData}
                cx="50%"
                cy="50%"
                labelLine={false}
                label={({ name, percent }) =>
                  `${name}: ${(percent * 100).toFixed(0)}%`
                }
                outerRadius={100}
                fill="#8884d8"
                dataKey="value"
              >
                {statusData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Activity Types
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={activityTypeData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="name" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Bar dataKey="value" fill="#3b82f6" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200 lg:col-span-2">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Activity Trend (Last 7 Days)
          </h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={activityTrendData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
              <XAxis dataKey="date" stroke="#6b7280" />
              <YAxis stroke="#6b7280" />
              <Tooltip />
              <Legend />
              <Line
                type="monotone"
                dataKey="activities"
                stroke="#10b981"
                strokeWidth={2}
                dot={{ fill: '#10b981', r: 4 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Top Active Contacts
          </h2>
          <div className="space-y-4">
            {contacts
              .map((contact) => ({
                ...contact,
                activityCount: activities.filter(
                  (a) => a.contactId === contact.id
                ).length,
              }))
              .sort((a, b) => b.activityCount - a.activityCount)
              .slice(0, 5)
              .map((contact, index) => (
                <div
                  key={contact.id}
                  className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-semibold">
                      {index + 1}
                    </div>
                    <div>
                      <p className="font-medium text-gray-900">
                        {contact.name}
                      </p>
                      <p className="text-sm text-gray-500">{contact.phone}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-2xl font-bold text-green-600">
                      {contact.activityCount}
                    </p>
                    <p className="text-xs text-gray-500">activities</p>
                  </div>
                </div>
              ))}
          </div>
        </div>

        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-6">
            Quick Stats
          </h2>
          <div className="space-y-4">
            <div className="p-4 bg-blue-50 rounded-lg">
              <p className="text-sm text-blue-600 font-medium mb-1">
                Total Contacts
              </p>
              <p className="text-3xl font-bold text-blue-700">
                {contacts.length}
              </p>
            </div>
            <div className="p-4 bg-green-50 rounded-lg">
              <p className="text-sm text-green-600 font-medium mb-1">
                Total Activities
              </p>
              <p className="text-3xl font-bold text-green-700">
                {activities.length}
              </p>
            </div>
            <div className="p-4 bg-purple-50 rounded-lg">
              <p className="text-sm text-purple-600 font-medium mb-1">
                Avg Activities/Contact
              </p>
              <p className="text-3xl font-bold text-purple-700">
                {contacts.length > 0
                  ? (activities.length / contacts.length).toFixed(1)
                  : 0}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
