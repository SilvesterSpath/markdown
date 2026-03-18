"use client"

interface MarkdownEditorProps {
  content: string
  onChange: (content: string) => void
}

export function MarkdownEditor({ content, onChange }: MarkdownEditorProps) {
  return (
    <div className="flex h-full flex-col">
      <div className="flex h-10 items-center border-b border-border px-4">
        <span className="text-sm font-medium text-muted-foreground">Editor</span>
      </div>
      <textarea
        value={content}
        onChange={(e) => onChange(e.target.value)}
        placeholder="Start writing in markdown..."
        className="flex-1 resize-none bg-transparent p-4 font-mono text-sm leading-relaxed outline-none placeholder:text-muted-foreground"
        spellCheck={false}
      />
    </div>
  )
}
