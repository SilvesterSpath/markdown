"use client"

import { useState, useEffect, useCallback, useRef } from 'react'
import type { Note } from '@/lib/types'

const STORAGE_KEY = 'marknote-notes'
const DEBOUNCE_DELAY = 500

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 9)}`
}

function extractTitle(content: string): string {
  const lines = content.trim().split('\n')
  for (const line of lines) {
    const trimmed = line.trim()
    if (trimmed.startsWith('#')) {
      return trimmed.replace(/^#+\s*/, '').trim() || 'Untitled'
    }
    if (trimmed.length > 0) {
      return trimmed.substring(0, 50) + (trimmed.length > 50 ? '...' : '')
    }
  }
  return 'Untitled'
}

const welcomeNote: Note = {
  id: 'welcome',
  title: 'Welcome to MarkNote',
  content: `# Welcome to MarkNote

Your personal markdown note-taking app.

## Features

- **Live Preview**: See your markdown rendered in real-time
- **Auto-save**: Your notes are saved automatically
- **Dark Mode**: Toggle between light and dark themes
- **Search**: Quickly find your notes

## Markdown Examples

### Text Formatting

You can write **bold**, *italic*, or ~~strikethrough~~ text.

### Lists

- Item one
- Item two
- Item three

### Code

Inline \`code\` or code blocks:

\`\`\`javascript
const greeting = "Hello, World!";
console.log(greeting);
\`\`\`

### Links

[Visit GitHub](https://github.com)

---

Start writing your own notes!
`,
  createdAt: Date.now(),
  updatedAt: Date.now(),
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([])
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [isLoaded, setIsLoaded] = useState(false)
  const saveTimeoutRef = useRef<NodeJS.Timeout | null>(null)

  // Load notes from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (stored) {
        const parsed = JSON.parse(stored) as Note[]
        setNotes(parsed)
        if (parsed.length > 0) {
          setSelectedId(parsed[0].id)
        }
      } else {
        // First time user - add welcome note
        setNotes([welcomeNote])
        setSelectedId(welcomeNote.id)
        localStorage.setItem(STORAGE_KEY, JSON.stringify([welcomeNote]))
      }
    } catch (error) {
      console.error('Failed to load notes:', error)
      setNotes([welcomeNote])
      setSelectedId(welcomeNote.id)
    }
    setIsLoaded(true)
  }, [])

  // Save to localStorage with debouncing
  const saveToStorage = useCallback((notesToSave: Note[]) => {
    if (saveTimeoutRef.current) {
      clearTimeout(saveTimeoutRef.current)
    }
    saveTimeoutRef.current = setTimeout(() => {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notesToSave))
      } catch (error) {
        console.error('Failed to save notes:', error)
      }
    }, DEBOUNCE_DELAY)
  }, [])

  const createNote = useCallback(() => {
    const newNote: Note = {
      id: generateId(),
      title: 'Untitled',
      content: '# Untitled\n\nStart writing...',
      createdAt: Date.now(),
      updatedAt: Date.now(),
    }
    setNotes((prev) => {
      const updated = [newNote, ...prev]
      saveToStorage(updated)
      return updated
    })
    setSelectedId(newNote.id)
    return newNote
  }, [saveToStorage])

  const updateNote = useCallback(
    (id: string, content: string) => {
      setNotes((prev) => {
        const updated = prev.map((note) =>
          note.id === id
            ? {
                ...note,
                content,
                title: extractTitle(content),
                updatedAt: Date.now(),
              }
            : note
        )
        saveToStorage(updated)
        return updated
      })
    },
    [saveToStorage]
  )

  const deleteNote = useCallback(
    (id: string) => {
      setNotes((prev) => {
        const updated = prev.filter((note) => note.id !== id)
        saveToStorage(updated)
        
        // Select another note if the deleted one was selected
        if (selectedId === id) {
          setSelectedId(updated.length > 0 ? updated[0].id : null)
        }
        
        return updated
      })
    },
    [selectedId, saveToStorage]
  )

  const selectNote = useCallback((id: string) => {
    setSelectedId(id)
  }, [])

  const selectedNote = notes.find((note) => note.id === selectedId) || null

  return {
    notes,
    selectedNote,
    selectedId,
    isLoaded,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
  }
}
