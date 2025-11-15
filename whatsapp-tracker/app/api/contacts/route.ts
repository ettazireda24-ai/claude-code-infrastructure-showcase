import { NextResponse } from 'next/server';
import { initialContacts } from '@/lib/data';
import { Contact } from '@/lib/types';

// In-memory storage (in production, use a database)
let contacts: Contact[] = [...initialContacts];

export async function GET() {
  return NextResponse.json(contacts);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const newContact: Contact = {
      id: Date.now().toString(),
      name: body.name,
      phone: body.phone,
      status: 'offline',
      lastSeen: new Date().toISOString(),
      addedAt: new Date().toISOString(),
    };
    contacts.push(newContact);
    return NextResponse.json(newContact, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');
    
    if (!id) {
      return NextResponse.json({ error: 'ID is required' }, { status: 400 });
    }
    
    contacts = contacts.filter(c => c.id !== id);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}

export async function PUT(request: Request) {
  try {
    const body = await request.json();
    const index = contacts.findIndex(c => c.id === body.id);
    
    if (index === -1) {
      return NextResponse.json({ error: 'Contact not found' }, { status: 404 });
    }
    
    contacts[index] = { ...contacts[index], ...body };
    return NextResponse.json(contacts[index]);
  } catch (error) {
    return NextResponse.json({ error: 'Invalid request' }, { status: 400 });
  }
}
