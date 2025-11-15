import { NextResponse } from 'next/server';
import { dataStore } from '@/lib/data';
import { Stats } from '@/lib/types';

export async function GET() {
  try {
    const contacts = dataStore.getContacts();
    const activities = dataStore.getActivities();

    const now = new Date();
    const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate());

    const stats: Stats = {
      totalContacts: contacts.length,
      onlineNow: contacts.filter(c => c.status === 'online').length,
      totalActivities: activities.length,
      activitiesToday: activities.filter(
        a => new Date(a.timestamp) >= todayStart
      ).length,
    };

    return NextResponse.json(stats);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch stats' },
      { status: 500 }
    );
  }
}
