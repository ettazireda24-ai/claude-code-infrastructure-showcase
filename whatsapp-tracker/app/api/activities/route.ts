import { NextResponse } from 'next/server';
import { dataStore } from '@/lib/data';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const contactId = searchParams.get('contactId');

    const activities = contactId
      ? dataStore.getContactActivities(contactId)
      : dataStore.getActivities();

    return NextResponse.json(activities);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch activities' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { contactId, contactName, type, details, status } = body;

    if (!contactId || !contactName || !type || !details) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const newActivity = dataStore.addActivity({
      contactId,
      contactName,
      type,
      details,
      status,
    });

    return NextResponse.json(newActivity, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create activity' },
      { status: 500 }
    );
  }
}
