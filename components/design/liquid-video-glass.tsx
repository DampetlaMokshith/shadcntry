"use client"

import React, { useEffect, useRef, useState } from "react"
import { IconPlayerPlay, IconPlayerPause } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

// ── Configuration for Draggable Regular Glass Button ─────────────────────────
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

// ── Configuration for Liquid Glass Player Controller Bar ─────────────────────
const PLAYER_BAR_GLASS_CONFIG = {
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

export default function LiquidVideoGlass() {
  const rootRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const instanceRef = useRef<{ destroy: () => void } | null>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

  // ── Initialize LiquidGlass WebGL Shader Engine on all .glass Elements ───────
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
          glassElements: glassElements,
          defaults: BUTTON_GLASS_CONFIG,
        })

        if (active) {
          instanceRef.current = instance
        } else {
          instance.destroy()
        }
      } catch (err) {
        console.error("Failed to initialize LiquidGlass on video:", err)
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

  // ── Video playback event listeners ─────────────────────────────────────────
  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const handleTimeUpdate = () => setCurrentTime(video.currentTime)
    const handleLoadedMetadata = () => setDuration(video.duration)

    video.addEventListener("timeupdate", handleTimeUpdate)
    video.addEventListener("loadedmetadata", handleLoadedMetadata)

    return () => {
      video.removeEventListener("timeupdate", handleTimeUpdate)
      video.removeEventListener("loadedmetadata", handleLoadedMetadata)
    }
  }, [])

  const togglePlay = () => {
    if (!videoRef.current) return
    if (isPlaying) {
      videoRef.current.pause()
      setIsPlaying(false)
    } else {
      videoRef.current.play()
      setIsPlaying(true)
    }
  }

  const handleSeek = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!videoRef.current || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const pos = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width))
    videoRef.current.currentTime = pos * duration
  }

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60)
    const s = Math.floor(secs % 60)
    return `${m}:${s.toString().padStart(2, "0")}`
  }

  const progressPercent = duration > 0 ? (currentTime / duration) * 100 : 0

  return (
    <div className="relative w-full overflow-hidden rounded-3xl shadow-2xl select-none">
      {/* ── Main Stage Container (Root for WebGL Glass Engine) ─────────── */}
      <div
        ref={rootRef}
        id="video-glass-root"
        className="relative flex h-[500px] sm:h-[580px] w-full items-center justify-center overflow-hidden bg-black"
        style={{
          touchAction: "none",
          userSelect: "none",
        }}
      >
        {/* Background Video with data-dynamic for real-time WebGL re-sampling */}
        <video
          ref={videoRef}
          data-dynamic="true"
          src="/video.mp4"
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        />

        {/* ── 1. Draggable "Regular Glass" Button ──────────────────────── */}
        <button
          className={cn(
            "glass relative z-20 inline-flex cursor-grab active:cursor-grabbing select-none items-center justify-center",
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
          aria-label="Draggable Regular Glass Button"
        >
          <span className="relative z-10 font-bold text-xl tracking-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] pointer-events-none select-none">
            Dampetla Mokshith Teja Goud
          </span>
        </button>

        {/* ── 2. Liquid Glass Video Player Controller Bar ─────────────── */}
        <div
          className={cn(
            "glass absolute bottom-5 left-5 right-5 sm:bottom-6 sm:left-7 sm:right-7 z-30",
            "flex items-center gap-4 px-5 py-3.5 select-none",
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
          data-config={JSON.stringify(PLAYER_BAR_GLASS_CONFIG)}
        >
          {/* Play/Pause Button */}
          <button
            onClick={togglePlay}
            className="relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-transparent text-white hover:opacity-80 transition-opacity cursor-pointer border-none outline-none"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <IconPlayerPause className="h-5 w-5 fill-white text-white stroke-[2.5]" />
            ) : (
              <IconPlayerPlay className="h-5 w-5 fill-white text-white ml-0.5 stroke-[2.5]" />
            )}
          </button>

          {/* Seek Progress Bar */}
          <div
            onClick={handleSeek}
            className="group relative z-10 flex-1 h-1.5 sm:h-2 bg-white/20 rounded-full cursor-pointer overflow-hidden backdrop-blur-xs"
          >
            <div
              className="h-full bg-white rounded-full transition-all duration-75"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Timestamp */}
          <span className="relative z-10 font-sans text-xs font-semibold text-white/95 tabular-nums min-w-[32px] tracking-wide text-right drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
            {formatTime(currentTime)}
          </span>
        </div>
      </div>
    </div>
  )
}
