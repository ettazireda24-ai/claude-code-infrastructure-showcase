import { Contact } from '@/lib/types';
import { getAvatarColor, getInitials, formatRelativeTime } from '@/lib/data';

interface ContactCardProps {
  contact: Contact;
  onDelete?: (id: string) => void;
}

export default function ContactCard({ contact, onDelete }: ContactCardProps) {
  const statusColors = {
    online: 'bg-green-500',
    offline: 'bg-gray-400',
    away: 'bg-yellow-500',
  };

  const statusLabels = {
    online: 'Online',
    offline: 'Offline',
    away: 'Away',
  };

  return (
    <div className="bg-white rounded-xl p-4 border border-gray-200 hover:shadow-md transition-shadow">
      <div className="flex items-start gap-4">
        <div className="relative">
          <div
            className="w-14 h-14 rounded-full flex items-center justify-center text-white font-semibold text-lg"
            style={{ backgroundColor: getAvatarColor(contact.name) }}
          >
            {getInitials(contact.name)}
          </div>
          <div
            className={`absolute bottom-0 right-0 w-4 h-4 ${statusColors[contact.status]} rounded-full border-2 border-white`}
          />
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="font-semibold text-gray-900 truncate">{contact.name}</h3>
          <p className="text-sm text-gray-500">{contact.phone}</p>
          <div className="flex items-center gap-2 mt-2">
            <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
              contact.status === 'online' ? 'bg-green-100 text-green-700' :
              contact.status === 'away' ? 'bg-yellow-100 text-yellow-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {statusLabels[contact.status]}
            </span>
            <span className="text-xs text-gray-500">
              {contact.status === 'online' ? 'Active now' : `Last seen ${formatRelativeTime(contact.lastSeen)}`}
            </span>
          </div>
        </div>

        {onDelete && (
          <button
            onClick={() => onDelete(contact.id)}
            className="text-gray-400 hover:text-red-500 transition-colors p-2"
            aria-label="Delete contact"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        )}
      </div>
    </div>
  );
}
