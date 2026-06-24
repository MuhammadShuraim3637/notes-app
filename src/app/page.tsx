// src/app/page.tsx
'use client'

import { useState, useEffect, useCallback } from 'react'
import NoteForm from '@/components/NoteForm'
import NoteList from '@/components/NoteList'
import type { Note } from '@/types/note'

async function readApiError(res: Response) {
  try {
    const data = (await res.json()) as { error?: string }
    return data?.error || null
  } catch {
    return null
  }
}

export default function HomePage() {
  const [notes, setNotes] = useState<Note[]>([])
  const [editingNote, setEditingNote] = useState<Note | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')

  // ─── Fetch all notes ────────────────────────────────────────────────────────
  const fetchNotes = useCallback(async () => {
    try {
      setError(null)
      const res = await fetch('/api/notes')
      if (!res.ok) throw new Error('Failed to fetch notes')
      const data: Note[] = await res.json()
      setNotes(data)
    } catch (err) {
      setError('Could not load notes. Is your database connected?')
      console.error(err)
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchNotes()
  }, [fetchNotes])

  // ─── Create ──────────────────────────────────────────────────────────────────
  const handleCreate = async (title: string, content: string) => {
    try {
      const res = await fetch('/api/notes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      })
      if (!res.ok) {
        const apiError = await readApiError(res)
        throw new Error(apiError || 'Failed to create note')
      }
      await fetchNotes()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to create note.')
      console.error(err)
    }
  }

  // ─── Update ──────────────────────────────────────────────────────────────────
  const handleUpdate = async (id: string, title: string, content: string) => {
    try {
      const res = await fetch(`/api/notes/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      })
      if (!res.ok) {
        const apiError = await readApiError(res)
        if (res.status === 404) {
          // Note was deleted elsewhere / stale UI; refresh list.
          setEditingNote(null)
          await fetchNotes()
        }
        throw new Error(apiError || 'Failed to update note')
      }
      setEditingNote(null)
      await fetchNotes()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update note.')
      console.error(err)
    }
  }

  // ─── Delete ──────────────────────────────────────────────────────────────────
  const handleDelete = async (id: string) => {
    if (!confirm('Delete this note?')) return
    try {
      const res = await fetch(`/api/notes/${id}`, { method: 'DELETE' })
      if (!res.ok) {
        const apiError = await readApiError(res)
        if (res.status === 404) {
          // Already deleted; just refresh list to sync UI.
          setEditingNote((current) => (current?.id === id ? null : current))
          await fetchNotes()
        }
        throw new Error(apiError || 'Failed to delete note')
      }
      await fetchNotes()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete note.')
      console.error(err)
    }
  }

  // ─── Search filter ───────────────────────────────────────────────────────────
  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      note.content.toLowerCase().includes(searchQuery.toLowerCase())
  )

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">

      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 mb-1">My Notes</h1>
        <p className="text-gray-500 text-sm">
          {notes.length} {notes.length === 1 ? 'note' : 'notes'} saved
        </p>
      </div>

      {/* Error banner */}
      {error && (
        <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-xl text-red-600 text-sm flex items-center justify-between">
          <span>{error}</span>
          <button
            onClick={() => setError(null)}
            className="text-red-400 hover:text-red-600 font-bold ml-4"
          >
            ✕
          </button>
        </div>
      )}

      {/* Create / Edit Form */}
      <NoteForm
        onSubmit={handleCreate}
        onUpdate={handleUpdate}
        editingNote={editingNote}
        onCancel={() => setEditingNote(null)}
      />

      {/* Search bar */}
      {notes.length > 0 && (
        <div className="mb-6 relative">
          <svg
            className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
            />
          </svg>
          <input
            type="text"
            placeholder="Search notes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-300 shadow-sm"
          />
        </div>
      )}

      {/* Notes grid */}
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <div className="w-8 h-8 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin" />
          <span className="ml-3 text-gray-500">Loading notes...</span>
        </div>
      ) : (
        <NoteList
          notes={filteredNotes}
          onEdit={setEditingNote}
          onDelete={handleDelete}
          searchQuery={searchQuery}
        />
      )}
    </div>
  )
}
