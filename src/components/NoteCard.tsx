// src/components/NoteCard.tsx
import type { Note } from '@/types/note'

type Props = {
  note: Note
  onEdit: (note: Note) => void
  onDelete: (id: string) => void
}

function formatDate(date: Date): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(date))
}

// Generate a soft color based on the note title (deterministic)
function getCardAccent(title: string): string {
  const colors = [
    'border-t-indigo-400',
    'border-t-violet-400',
    'border-t-sky-400',
    'border-t-emerald-400',
    'border-t-amber-400',
    'border-t-rose-400',
    'border-t-teal-400',
    'border-t-pink-400',
  ]
  const index = title.charCodeAt(0) % colors.length
  return colors[index]
}

export default function NoteCard({ note, onEdit, onDelete }: Props) {
  const accent = getCardAccent(note.title)

  return (
    <div
      className={`bg-white rounded-2xl border border-gray-200 border-t-4 ${accent}
        shadow-sm hover:shadow-md transition-all duration-200 flex flex-col`}
    >
      {/* Card body */}
      <div className="p-5 flex-1">
        <h3 className="font-semibold text-gray-800 text-base mb-2 line-clamp-1">
          {note.title}
        </h3>
        <p className="text-gray-500 text-sm leading-relaxed line-clamp-4">
          {note.content}
        </p>
      </div>

      {/* Card footer */}
      <div className="px-5 pb-4 mt-2 flex items-center justify-between">
        <span className="text-xs text-gray-400 flex items-center gap-1">
          <svg
            className="w-3 h-3"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          {formatDate(note.updatedAt)}
        </span>

        <div className="flex gap-1.5">
          <button
            onClick={() => onEdit(note)}
            className="p-1.5 text-gray-400 hover:text-indigo-600 hover:bg-indigo-50 rounded-lg"
            title="Edit note"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
              />
            </svg>
          </button>
          <button
            onClick={() => onDelete(note.id)}
            className="p-1.5 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg"
            title="Delete note"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  )
}
