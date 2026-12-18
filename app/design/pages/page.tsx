"use client"

// ─────────────────────────────────────────────────────────────────────────────
// /design/pages  — Landing Page Showcase Hub
// Lists all landing page templates in a card grid.
// Pattern mirrors /design/assets/page.tsx.
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react"
import { IconLayoutGridAdd, IconSun, IconMoon, IconPackage } from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import MonEtra from "@/components/design/monetra-landing"

// ─── Registry ────────────────────────────────────────────────────────────────
type PageEntry = {
  id: string
  title: string
  description: string
  tags: string[]
  component: React.ReactNode
}

const PAGES: PageEntry[] = [
  {
    id: "monetra",
    title: "Monetra — Finance Landing",
    description:
      "Full finance management landing page — dreamy cloud hero, 3D card, stats, feature cards, testimonials & CTA footer",
    tags: ["finance", "landing", "purple", "gradients", "animations", "full-page"],
    component: <MonEtra />,
  },
]

// ─── Page ────────────────────────────────────────────────────────────────────
export default function DesignPagesPage() {
  const [dark, setDark] = useState(false)

  return (
    <div className={cn("min-h-screen transition-colors duration-300", dark ? "dark" : "")}>
      <div className="min-h-screen bg-background text-foreground">
        {/* Header */}
        <header className="sticky top-0 z-40 border-b border-border/60 bg-background/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary/10">
                <IconLayoutGridAdd className="h-5 w-5 text-primary" />
              </div>
              <div>
                <h1 className="text-sm font-semibold leading-none tracking-tight">Design Pages</h1>
                <p className="mt-0.5 text-xs text-muted-foreground">Landing page templates</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Badge variant="secondary" className="hidden sm:flex gap-1.5 text-xs">
                <IconPackage className="h-3 w-3" />
                {PAGES.length} page{PAGES.length !== 1 ? "s" : ""}
              </Badge>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setDark((d) => !d)}
                aria-label="Toggle dark mode"
                className="h-9 w-9 rounded-xl"
              >
                {dark ? <IconSun className="h-4 w-4" /> : <IconMoon className="h-4 w-4" />}
              </Button>
            </div>
          </div>
        </header>

        {/* Grid */}
        <main className="mx-auto max-w-7xl px-6 py-10">
          <div className="flex flex-col gap-6">
            {PAGES.map((entry) => (
              <PageCard key={entry.id} entry={entry} />
            ))}
          </div>
        </main>
      </div>
    </div>
  )
}

// ─── Card ─────────────────────────────────────────────────────────────────────
function PageCard({ entry }: { entry: PageEntry }) {
  const [expanded, setExpanded] = useState(false)

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-border/70 bg-card shadow-sm transition-all duration-200 hover:shadow-md hover:border-border">
      {/* Preview */}
      <div
        className="relative overflow-hidden transition-all duration-500"
        style={{ height: expanded ? "auto" : 560 }}
      >
        <div
          className="overflow-y-auto"
          style={{ height: expanded ? "auto" : 560, maxHeight: expanded ? "none" : 560 }}
        >
          {entry.component}
        </div>

        {/* Fade-out + expand button when collapsed */}
        {!expanded && (
          <div className="absolute bottom-0 inset-x-0 flex flex-col items-center justify-end bg-gradient-to-t from-white via-white/80 to-transparent pb-4 pt-20">
            <button
              onClick={() => setExpanded(true)}
              className="rounded-full bg-primary px-5 py-2 text-sm font-semibold text-white shadow-lg hover:bg-primary/90 transition-colors"
            >
              View Full Page ↓
            </button>
          </div>
        )}
        {expanded && (
          <div className="flex justify-center py-3 bg-muted/10 border-t border-border/40">
            <button
              onClick={() => setExpanded(false)}
              className="rounded-full bg-muted px-5 py-2 text-sm font-semibold text-foreground hover:bg-muted/80 transition-colors"
            >
              Collapse ↑
            </button>
          </div>
        )}
      </div>

      {/* Meta */}
      <div className="border-t border-border/60 px-5 py-4">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-sm font-medium leading-none">{entry.title}</p>
            <p className="mt-1 text-xs text-muted-foreground leading-relaxed">{entry.description}</p>
          </div>
        </div>
        {entry.tags.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-1.5">
            {entry.tags.map((tag) => (
              <Badge key={tag} variant="secondary" className="text-[10px] px-2 py-0.5">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </div>
  )
}
