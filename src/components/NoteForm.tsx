// src/components/NoteForm.tsx
'use client'

import { useState, useEffect } from 'react'
import type { Note } from '@/types/note'

type Props = {
  onSubmit: (title: string, content: string) => void
  onUpdate: (id: string, title: string, content: string) => void
  editingNote: Note | null
  onCancel: () => void
}

export default function NoteForm({
  onSubmit,
  onUpdate,
  editingNote,
  onCancel,
}: Props) {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)

  // Populate form when editing
  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title)
      setContent(editingNote.content)
    } else {
      setTitle('')
      setContent('')
    }
  }, [editingNote])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return
    setIsSubmitting(true)

    if (editingNote) {
      await onUpdate(editingNote.id, title, content)
    } else {
      await onSubmit(title, content)
      setTitle('')
      setContent('')
    }

    setIsSubmitting(false)
  }

  const isEditing = !!editingNote
  const isValid = title.trim().length > 0 && content.trim().length > 0

  return (
    <div
      className={`bg-white rounded-2xl border shadow-sm mb-8 overflow-hidden
        ${isEditing ? 'border-indigo-300 shadow-indigo-100' : 'border-gray-200'}`}
    >
      {/* Form header */}
      <div
        className={`px-5 py-3 border-b flex items-center justify-between
          ${isEditing ? 'bg-indigo-50 border-indigo-200' : 'bg-gray-50 border-gray-100'}`}
      >
        <div className="flex items-center gap-2">
          <div
            className={`w-2 h-2 rounded-full ${isEditing ? 'bg-indigo-500' : 'bg-green-500'}`}
          />
          <span className="text-sm font-medium text-gray-700">
            {isEditing ? `Editing: "${editingNote.title}"` : 'Create a new note'}
          </span>
        </div>
        {isEditing && (
          <button
            type="button"
            onClick={onCancel}
            className="text-xs text-gray-400 hover:text-gray-600 px-2 py-1 rounded hover:bg-gray-100"
          >
            ✕ Cancel
          </button>
        )}
      </div>

      {/* Form body */}
      <form onSubmit={handleSubmit} className="p-5">
        <input
          type="text"
          placeholder="Note title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          maxLength={120}
          className="w-full text-base font-semibold text-gray-800 placeholder-gray-300 border-0 outline-none mb-3 bg-transparent"
        />
        <div className="w-full h-px bg-gray-100 mb-3" />
        <textarea
          placeholder="Write your note here..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          required
          rows={4}
          className="w-full text-sm text-gray-600 placeholder-gray-300 border-0 outline-none resize-none bg-transparent leading-relaxed"
        />

        {/* Footer */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-gray-100">
          <span className="text-xs text-gray-400">
            {content.length > 0 ? `${content.length} characters` : 'Start typing...'}
          </span>
          <div className="flex gap-2">
            {isEditing && (
              <button
                type="button"
                onClick={onCancel}
                className="px-4 py-2 text-sm border border-gray-200 text-gray-500 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
            )}
            <button
              type="submit"
              disabled={!isValid || isSubmitting}
              className="px-5 py-2 text-sm font-medium bg-indigo-600 text-white rounded-lg
                hover:bg-indigo-700 disabled:opacity-40 disabled:cursor-not-allowed
                flex items-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <div className="w-3.5 h-3.5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Saving...
                </>
              ) : isEditing ? (
                '✓ Update Note'
              ) : (
                '+ Add Note'
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  )
}
