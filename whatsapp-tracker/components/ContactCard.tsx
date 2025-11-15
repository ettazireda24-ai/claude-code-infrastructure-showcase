'use client';

import { Contact } from '@/lib/types';
import { formatRelativeTime, getStatusColor } from '@/lib/utils';

interface ContactCardProps {
  contact: Contact;
  onEdit?: (contact: Contact) => void;
  onDelete?: (id: string) => void;
}

export default function ContactCard({ contact, onEdit, onDelete }: ContactCardProps) {
  const statusColor = getStatusColor(contact.status);

  return (
    <div className="bg-white rounded-xl p-5 border border-gray-200 hover:shadow-lg transition-all">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-12 h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center text-white font-semibold text-lg">
              {contact.name.charAt(0).toUpperCase()}
            </div>
            <div
              className="absolute bottom-0 right-0 w-3.5 h-3.5 rounded-full border-2 border-white"
              style={{ backgroundColor: statusColor }}
            />
          </div>
          <div>
            <h3 className="font-semibold text-gray-900">{contact.name}</h3>
            <p className="text-sm text-gray-500">{contact.phone}</p>
          </div>
        </div>
        <span
          className="px-3 py-1 rounded-full text-xs font-medium capitalize"
          style={{
            backgroundColor: `${statusColor}20`,
            color: statusColor,
          }}
        >
          {contact.status}
        </span>
      </div>

      <div className="flex items-center justify-between text-sm">
        <span className="text-gray-600">
          Last seen: {formatRelativeTime(contact.lastSeen)}
        </span>
      </div>

      {(onEdit || onDelete) && (
        <div className="flex gap-2 mt-4 pt-4 border-t border-gray-100">
          {onEdit && (
            <button
              onClick={() => onEdit(contact)}
              className="flex-1 px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium"
            >
              Edit
            </button>
          )}
          {onDelete && (
            <button
              onClick={() => onDelete(contact.id)}
              className="flex-1 px-4 py-2 bg-red-50 text-red-700 rounded-lg hover:bg-red-100 transition-colors text-sm font-medium"
            >
              Delete
            </button>
          )}
        </div>
      )}
    </div>
  );
}
