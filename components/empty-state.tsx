"use client"

import { FileText, Plus } from "lucide-react"
import { Button } from "@/components/ui/button"

interface EmptyStateProps {
  onCreateNote: () => void
}

export function EmptyState({ onCreateNote }: EmptyStateProps) {
  return (
    <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-muted">
        <FileText className="h-8 w-8 text-muted-foreground" />
      </div>
      <div>
        <h2 className="text-lg font-semibold">No note selected</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Select a note from the sidebar or create a new one
        </p>
      </div>
      <Button onClick={onCreateNote} className="mt-2">
        <Plus className="mr-2 h-4 w-4" />
        Create Note
      </Button>
    </div>
  )
}
