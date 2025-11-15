import { NextResponse } from 'next/server';
import { initialActivities } from '@/lib/data';
import { Activity } from '@/lib/types';

// In-memory storage (in production, use a database)
let activities: Activity[] = [...initialActivities];

export async function GET() {
  // Sort by timestamp descending (newest first)
  const sortedActivities = [...activities].sort(
    (a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
  );
  return NextResponse.json(sortedActivities);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newActivity: Activity = {
      id: Date.now().toString(),
      contactId: body.contactId,
      contactName: body.contactName,
      type: body.type,
      timestamp: new Date().toISOString(),
      details: body.details,
      status: body.status,
    };
    activities.push(newActivity);
    return NextResponse.json(newActivity, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
