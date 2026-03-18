"use client"

import { useState } from "react"
import { useNotes } from "@/hooks/use-notes"
import { useSearch } from "@/hooks/use-search"
import { AppHeader } from "./app-header"
import { NotesSidebar } from "./notes-sidebar"
import { MarkdownEditor } from "./markdown-editor"
import { MarkdownPreview } from "./markdown-preview"
import { EmptyState } from "./empty-state"

export function NoteApp() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const {
    notes,
    selectedNote,
    selectedId,
    isLoaded,
    createNote,
    updateNote,
    deleteNote,
    selectNote,
  } = useNotes()
  const { query, setQuery, filteredNotes } = useSearch(notes)

  const handleContentChange = (content: string) => {
    if (selectedId) {
      updateNote(selectedId, content)
    }
  }

  const handleCreateNote = () => {
    createNote()
    setSidebarOpen(false)
  }

  if (!isLoaded) {
    return (
      <div className="flex h-screen items-center justify-center bg-background">
        <div className="h-8 w-8 animate-spin rounded-full border-4 border-primary border-t-transparent" />
      </div>
    )
  }

  return (
    <div className="flex h-screen flex-col bg-background text-foreground">
      <AppHeader
        onMenuClick={() => setSidebarOpen(true)}
        showMenuButton={true}
      />
      <div className="flex flex-1 overflow-hidden">
        <NotesSidebar
          notes={filteredNotes}
          selectedId={selectedId}
          query={query}
          onQueryChange={setQuery}
          onSelectNote={selectNote}
          onCreateNote={handleCreateNote}
          onDeleteNote={deleteNote}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />
        <main className="flex flex-1 flex-col overflow-hidden">
          {selectedNote ? (
            <div className="flex flex-1 flex-col overflow-hidden lg:flex-row">
              <div className="flex-1 overflow-hidden lg:max-w-[50%]">
                <MarkdownEditor
                  content={selectedNote.content}
                  onChange={handleContentChange}
                />
              </div>
              <div className="flex-1 overflow-hidden lg:max-w-[50%]">
                <MarkdownPreview content={selectedNote.content} />
              </div>
            </div>
          ) : (
            <EmptyState onCreateNote={handleCreateNote} />
          )}
        </main>
      </div>
    </div>
  )
}
