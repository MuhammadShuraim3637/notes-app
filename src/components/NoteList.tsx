// src/components/NoteList.tsx
import NoteCard from './NoteCard'
import type { Note } from '@/types/note'

type Props = {
  notes: Note[]
  onEdit: (note: Note) => void
  onDelete: (id: string) => void
  searchQuery?: string
}

export default function NoteList({ notes, onEdit, onDelete, searchQuery }: Props) {
  // Empty state — no notes at all
  if (notes.length === 0 && !searchQuery) {
    return (
      <div className="flex flex-col items-center justify-center py-24 text-center">
        <div className="w-20 h-20 bg-indigo-50 rounded-full flex items-center justify-center mb-4">
          <svg
            className="w-9 h-9 text-indigo-300"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
        </div>
        <h3 className="text-lg font-semibold text-gray-700 mb-1">No notes yet</h3>
        <p className="text-gray-400 text-sm max-w-xs">
          Create your first note using the form above. Notes are saved to MongoDB via Prisma.
        </p>
      </div>
    )
  }

  // Empty state — search returned nothing
  if (notes.length === 0 && searchQuery) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
          <svg
            className="w-7 h-7 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={1.5}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
        </div>
        <p className="text-gray-500 font-medium">No results for "{searchQuery}"</p>
        <p className="text-gray-400 text-sm mt-1">Try a different keyword</p>
      </div>
    )
  }

  return (
    <div>
      {searchQuery && (
        <p className="text-sm text-gray-400 mb-4">
          {notes.length} result{notes.length !== 1 ? 's' : ''} for "{searchQuery}"
        </p>
      )}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((note) => (
          <NoteCard
            key={note.id}
            note={note}
            onEdit={onEdit}
            onDelete={onDelete}
          />
        ))}
      </div>
    </div>
  )
}
