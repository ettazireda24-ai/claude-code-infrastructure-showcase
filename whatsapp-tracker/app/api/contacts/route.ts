import { NextResponse } from 'next/server';
import { dataStore } from '@/lib/data';

export async function GET() {
  try {
    const contacts = dataStore.getContacts();
    return NextResponse.json(contacts);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch contacts' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, phone, status, lastSeen } = body;

    if (!name || !phone) {
      return NextResponse.json(
        { error: 'Name and phone are required' },
        { status: 400 }
      );
    }

    const newContact = dataStore.addContact({
      name,
      phone,
      status: status || 'offline',
      lastSeen: lastSeen || new Date().toISOString(),
    });

    return NextResponse.json(newContact, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create contact' },
      { status: 500 }
    );
  }
}
