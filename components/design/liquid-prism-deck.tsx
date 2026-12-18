"use client"

import React, { useEffect, useRef, useState } from "react"
import { IconSparkles, IconHandGrab, IconPrismLight } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

// ── Exact Replica Configuration for Draggable Liquid Glass Button ────────────
const BUTTON_GLASS_CONFIG = {
  blurAmount: 0,
  refraction: 0.69,
  chromAberration: 0.05,
  edgeHighlight: 0,
  specular: 0,
  fresnel: 1,
  cornerRadius: 65,
  zRadius: 40,
  brightness: 0,
  saturation: 0,
  shadowOpacity: 0.25,
  floating: true, // Draggable
  button: true, // Spring physics
  bevelMode: 0,
}

// ── Configuration for Compact Draggable Liquid Glass Pill ────────────────────
const PILL_GLASS_CONFIG = {
  ...BUTTON_GLASS_CONFIG,
  cornerRadius: 32,
  zRadius: 28,
}

// ── Exact Replica Configuration for Pinned Liquid Glass Control Bar ──────────
const BAR_GLASS_CONFIG = {
  blurAmount: 0,
  refraction: 0.69,
  chromAberration: 0.05,
  edgeHighlight: 0,
  specular: 0,
  fresnel: 1,
  cornerRadius: 26,
  zRadius: 30,
  brightness: 0,
  saturation: 0,
  shadowOpacity: 0.2,
  floating: false, // Pinned at bottom
  button: false, // Static bar
  bevelMode: 0,
}

type SceneId = "prism" | "cyber" | "editorial" | "motion"

const SCENES: { id: SceneId; label: string }[] = [
  { id: "prism", label: "Prism" },
  { id: "cyber", label: "Cyber" },
  { id: "editorial", label: "Editorial" },
  { id: "motion", label: "Motion" },
]

/**
 * Loads the LiquidGlass library dynamically from CDN ESM
 */
async function loadLiquidGlassLib() {
  if (typeof window === "undefined") return null
  const dynamicImport = new Function("url", "return import(url)")
  const mod = await dynamicImport(
    "https://cdn.jsdelivr.net/npm/@ybouane/liquidglass/dist/index.js"
  )
  return mod.LiquidGlass
}

export default function LiquidPrismDeck() {
  const rootRef = useRef<HTMLDivElement>(null)
  const instanceRef = useRef<{ destroy: () => void } | null>(null)
  const [scene, setScene] = useState<SceneId>("prism")
  const [tapCount, setTapCount] = useState(0)

  // ── Initialize LiquidGlass WebGL Shader Engine on all .glass Elements ──────
  useEffect(() => {
    let active = true

    async function initGlass() {
      if (!rootRef.current) return
      try {
        const LiquidGlass = await loadLiquidGlassLib()
        if (!active || !rootRef.current || !LiquidGlass) return

        if (instanceRef.current) {
          instanceRef.current.destroy()
          instanceRef.current = null
        }

        const glassElements = rootRef.current.querySelectorAll(".glass")
        if (glassElements.length === 0) return

        const instance = await LiquidGlass.init({
          root: rootRef.current,
          glassElements,
          defaults: BUTTON_GLASS_CONFIG,
        })

        if (active) {
          instanceRef.current = instance
        } else {
          instance.destroy()
        }
      } catch (err) {
        console.error("Failed to initialize LiquidGlass on Prism Deck:", err)
      }
    }

    const timer = setTimeout(() => {
      initGlass()
    }, 150)

    return () => {
      active = false
      clearTimeout(timer)
      if (instanceRef.current) {
        instanceRef.current.destroy()
        instanceRef.current = null
      }
    }
  }, [])

  return (
    <div className="relative w-full overflow-hidden rounded-3xl shadow-2xl select-none">
      {/* ── Main Stage Container (Root for WebGL Glass Engine) ─────────── */}
      <div
        ref={rootRef}
        id="prism-glass-root"
        className="relative flex h-[500px] sm:h-[580px] w-full items-center justify-center overflow-hidden bg-neutral-950"
        style={{
          touchAction: "none",
          userSelect: "none",
        }}
      >
        {/* ── High-Contrast Textured Backdrop (data-dynamic for real-time WebGL re-sampling) ── */}
        <div
          data-dynamic="true"
          className="pointer-events-none absolute inset-0 h-full w-full overflow-hidden"
        >
          {scene === "prism" && (
            <div
              className="relative h-full w-full"
              style={{
                background: `
                  radial-gradient(circle at 18% 22%, #ff3b82 0%, transparent 45%),
                  radial-gradient(circle at 82% 24%, #38bdf8 0%, transparent 45%),
                  radial-gradient(circle at 75% 80%, #f59e0b 0%, transparent 48%),
                  radial-gradient(circle at 22% 78%, #8b5cf6 0%, transparent 50%),
                  #09090b
                `,
              }}
            >
              {/* Crisp geometric rings & oversized typography for strong refraction */}
              <div className="absolute -left-20 -top-20 h-80 w-80 rounded-full border-[18px] border-white/25" />
              <div className="absolute -right-16 bottom-12 h-72 w-72 rounded-full border-[14px] border-cyan-300/30" />
              <div className="absolute inset-0 flex flex-col items-center justify-center gap-1 opacity-90">
                <span className="text-[64px] sm:text-[96px] font-black tracking-tighter leading-none text-white/90">
                  LIQUID
                </span>
                <span className="text-[64px] sm:text-[96px] font-black tracking-tighter leading-none text-transparent [-webkit-text-stroke:2px_rgba(255,255,255,0.85)]">
                  OPTICS
                </span>
              </div>
            </div>
          )}

          {scene === "cyber" && (
            <div
              className="relative h-full w-full"
              style={{
                background: `
                  radial-gradient(circle at 50% 35%, rgba(6,182,212,0.45) 0%, transparent 55%),
                  radial-gradient(circle at 20% 80%, rgba(236,72,153,0.45) 0%, transparent 50%),
                  #030712
                `,
              }}
            >
              <div
                className="absolute inset-0 opacity-45"
                style={{
                  backgroundImage:
                    "linear-gradient(to right, rgba(34,211,238,0.35) 1px, transparent 1px), linear-gradient(to bottom, rgba(34,211,238,0.35) 1px, transparent 1px)",
                  backgroundSize: "44px 44px",
                }}
              />
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="font-mono text-xs uppercase tracking-[0.45em] text-cyan-300/90 mb-2">
                  SNELL&apos;S LAW SHADER
                </span>
                <span className="text-[56px] sm:text-[84px] font-black tracking-tight leading-none text-white">
                  REFRACT
                </span>
              </div>
            </div>
          )}

          {scene === "editorial" && (
            <div
              className="relative h-full w-full"
              style={{
                background: `
                  radial-gradient(circle at 25% 25%, #fb7185 0%, transparent 45%),
                  radial-gradient(circle at 80% 30%, #fbbf24 0%, transparent 45%),
                  radial-gradient(circle at 60% 85%, #34d399 0%, transparent 50%),
                  #1c1917
                `,
              }}
            >
              <div className="absolute inset-6 rounded-2xl border-2 border-white/25" />
              <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
                <span className="text-xs font-semibold uppercase tracking-[0.35em] text-amber-200/90 mb-2">
                  CHROMATIC DISPERSION
                </span>
                <span className="font-serif italic text-[58px] sm:text-[88px] leading-none text-white">
                  Pure Glass
                </span>
              </div>
            </div>
          )}

          {scene === "motion" && (
            <video
              src="/video.mp4"
              autoPlay
              loop
              muted
              playsInline
              className="h-full w-full object-cover"
            />
          )}
        </div>

        {/* ── 1. Primary Draggable Liquid Glass Button (Exact Replica UI) ── */}
        <button
          onClick={() => setTapCount((c) => c + 1)}
          className={cn(
            "glass relative z-20 inline-flex cursor-grab active:cursor-grabbing select-none items-center justify-center gap-2.5",
            "border-0! border-none! bg-transparent! outline-none! shadow-none!",
            "rounded-[65px] px-12 py-5 transition-none will-change-transform"
          )}
          style={
            {
              minWidth: "210px",
              minHeight: "68px",
              border: "none",
              outline: "none",
              background: "transparent",
              boxShadow: "none",
              touchAction: "none",
              willChange: "transform",
              userSelect: "none",
              WebkitUserSelect: "none",
              WebkitUserDrag: "none",
            } as React.CSSProperties
          }
          data-config={JSON.stringify(BUTTON_GLASS_CONFIG)}
          aria-label="Draggable Liquid Glass Button"
        >
          <IconSparkles className="relative z-10 h-5 w-5 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] pointer-events-none" />
          <span className="relative z-10 font-bold text-xl tracking-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] pointer-events-none select-none">
            {tapCount === 0 ? "Liquid Prism Glass" : `Refracted ×${tapCount}`}
          </span>
        </button>

        {/* ── 2. Secondary Draggable Liquid Glass Pill (Top Left) ─────────── */}
        <div
          className={cn(
            "glass absolute top-6 left-6 z-20 inline-flex cursor-grab active:cursor-grabbing select-none items-center gap-2",
            "border-0! border-none! bg-transparent! outline-none! shadow-none!",
            "rounded-[32px] px-5 py-2.5 transition-none will-change-transform"
          )}
          style={
            {
              border: "none",
              outline: "none",
              background: "transparent",
              boxShadow: "none",
              touchAction: "none",
              willChange: "transform",
              userSelect: "none",
              WebkitUserSelect: "none",
              WebkitUserDrag: "none",
            } as React.CSSProperties
          }
          data-config={JSON.stringify(PILL_GLASS_CONFIG)}
        >
          <IconHandGrab className="relative z-10 h-4 w-4 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] pointer-events-none" />
          <span className="relative z-10 text-xs font-semibold tracking-wide text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] pointer-events-none">
            Drag anywhere
          </span>
        </div>

        {/* ── 3. Secondary Draggable Liquid Glass Pill (Top Right) ────────── */}
        <div
          className={cn(
            "glass absolute top-6 right-6 z-20 inline-flex cursor-grab active:cursor-grabbing select-none items-center gap-2",
            "border-0! border-none! bg-transparent! outline-none! shadow-none!",
            "rounded-[32px] px-5 py-2.5 transition-none will-change-transform"
          )}
          style={
            {
              border: "none",
              outline: "none",
              background: "transparent",
              boxShadow: "none",
              touchAction: "none",
              willChange: "transform",
              userSelect: "none",
              WebkitUserSelect: "none",
              WebkitUserDrag: "none",
            } as React.CSSProperties
          }
          data-config={JSON.stringify(PILL_GLASS_CONFIG)}
        >
          <IconPrismLight className="relative z-10 h-4 w-4 text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] pointer-events-none" />
          <span className="relative z-10 text-xs font-semibold tracking-wide text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.8)] pointer-events-none">
            IOR 0.69 · Fresnel
          </span>
        </div>

        {/* ── 4. Pinned Liquid Glass Scene Switcher Bar (Exact Replica Bar) ─ */}
        <div
          className={cn(
            "glass absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-7 sm:right-7 z-30",
            "flex items-center justify-between gap-3 px-4 sm:px-5 py-3 select-none",
            "border-0! border-none! bg-transparent! outline-none! shadow-none!",
            "rounded-[26px]"
          )}
          style={{
            minHeight: "54px",
            border: "none",
            outline: "none",
            background: "transparent",
            boxShadow: "none",
            touchAction: "auto",
          }}
          data-config={JSON.stringify(BAR_GLASS_CONFIG)}
        >
          <span className="relative z-10 hidden sm:inline text-xs font-semibold tracking-wide text-white/95 drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)]">
            Backdrop Scene
          </span>

          <div className="relative z-10 flex flex-1 sm:flex-initial items-center justify-center gap-1.5 sm:gap-2">
            {SCENES.map((item) => {
              const active = scene === item.id
              return (
                <button
                  key={item.id}
                  onClick={() => setScene(item.id)}
                  className={cn(
                    "cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all border-none outline-none",
                    active
                      ? "bg-white text-neutral-950 shadow-sm"
                      : "bg-white/15 text-white hover:bg-white/25"
                  )}
                >
                  {item.label}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}
