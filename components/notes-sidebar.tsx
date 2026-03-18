"use client"

import { Plus, Search, Trash2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import type { Note } from "@/lib/types"
import { cn } from "@/lib/utils"

interface NotesSidebarProps {
  notes: Note[]
  selectedId: string | null
  query: string
  onQueryChange: (query: string) => void
  onSelectNote: (id: string) => void
  onCreateNote: () => void
  onDeleteNote: (id: string) => void
  isOpen: boolean
  onClose: () => void
}

function formatDate(timestamp: number): string {
  const date = new Date(timestamp)
  const now = new Date()
  const diffDays = Math.floor(
    (now.getTime() - date.getTime()) / (1000 * 60 * 60 * 24)
  )

  if (diffDays === 0) {
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  } else if (diffDays === 1) {
    return "Yesterday"
  } else if (diffDays < 7) {
    return date.toLocaleDateString([], { weekday: "long" })
  } else {
    return date.toLocaleDateString([], { month: "short", day: "numeric" })
  }
}

export function NotesSidebar({
  notes,
  selectedId,
  query,
  onQueryChange,
  onSelectNote,
  onCreateNote,
  onDeleteNote,
  isOpen,
  onClose,
}: NotesSidebarProps) {
  return (
    <>
      {/* Mobile overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 lg:hidden"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 flex w-72 flex-col border-r border-border bg-muted/30 transition-transform duration-300 lg:static lg:translate-x-0",
          isOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Sidebar header */}
        <div className="flex h-14 items-center justify-between border-b border-border px-4">
          <h2 className="font-semibold">Notes</h2>
          <div className="flex items-center gap-1">
            <Button
              variant="ghost"
              size="icon"
              onClick={onCreateNote}
              className="h-8 w-8"
            >
              <Plus className="h-4 w-4" />
              <span className="sr-only">New note</span>
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={onClose}
              className="h-8 w-8 lg:hidden"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Close sidebar</span>
            </Button>
          </div>
        </div>

        {/* Search */}
        <div className="p-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Search notes..."
              value={query}
              onChange={(e) => onQueryChange(e.target.value)}
              className="pl-9"
            />
          </div>
        </div>

        {/* Notes list */}
        <div className="flex-1 overflow-y-auto p-2">
          {notes.length === 0 ? (
            <p className="px-3 py-8 text-center text-sm text-muted-foreground">
              {query ? "No notes found" : "No notes yet"}
            </p>
          ) : (
            <div className="flex flex-col gap-1">
              {notes.map((note) => (
                <div
                  key={note.id}
                  className={cn(
                    "group flex cursor-pointer items-start justify-between rounded-lg px-3 py-2.5 transition-colors hover:bg-accent",
                    selectedId === note.id && "bg-accent"
                  )}
                  onClick={() => {
                    onSelectNote(note.id)
                    onClose()
                  }}
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate font-medium text-sm">{note.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(note.updatedAt)}
                    </p>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 shrink-0 opacity-0 transition-opacity group-hover:opacity-100"
                    onClick={(e) => {
                      e.stopPropagation()
                      onDeleteNote(note.id)
                    }}
                  >
                    <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
                    <span className="sr-only">Delete note</span>
                  </Button>
                </div>
              ))}
            </div>
          )}
        </div>
      </aside>
    </>
  )
}
