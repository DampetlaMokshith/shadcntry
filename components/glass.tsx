"use client"

import React, { useEffect, useRef, useState } from "react"
import { IconPlayerPlay, IconPlayerPause } from "@tabler/icons-react"
import { cn } from "@/lib/utils"

export interface LiquidGlassConfig {
  blurAmount?: number
  refraction?: number
  chromAberration?: number
  edgeHighlight?: number
  specular?: number
  fresnel?: number
  distortion?: number
  cornerRadius?: number
  zRadius?: number
  opacity?: number
  saturation?: number
  tintStrength?: number
  brightness?: number
  shadowOpacity?: number
  shadowSpread?: number
  shadowOffsetY?: number
  floating?: boolean
  button?: boolean
  bevelMode?: number // 0 = biconvex pill, 1 = dome (flat bottom)
}

/**
 * Official default configuration options for Regular Glass
 */
export const DEFAULTS: LiquidGlassConfig = {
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
  floating: true,
  button: true,
  bevelMode: 0,
}

export const PLAYER_BAR_CONFIG: LiquidGlassConfig = {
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
  floating: false,
  button: false,
  bevelMode: 0,
}

interface LiquidGlassInstance {
  destroy: () => void
  fps?: number
  markChanged?: (element: HTMLElement) => void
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

interface DraggableGlassButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  config?: LiquidGlassConfig
  children?: React.ReactNode
}

/**
 * Reusable Draggable Liquid Glass Button
 */
export function DraggableGlassButton({
  className,
  children = "Regular Glass",
  config,
  ...props
}: DraggableGlassButtonProps) {
  const buttonConfig: LiquidGlassConfig = {
    ...DEFAULTS,
    floating: true,
    button: true,
    ...config,
  }

  return (
    <button
      className={cn(
        "glass relative inline-flex cursor-grab active:cursor-grabbing select-none items-center justify-center",
        "border-0! border-none! bg-transparent! outline-none! shadow-none!",
        "rounded-[65px] px-12 py-5 transition-none will-change-transform",
        className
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
      data-config={JSON.stringify(buttonConfig)}
      {...props}
    >
      <span className="relative z-10 font-bold text-xl tracking-tight text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.85)] pointer-events-none select-none">
        {children}
      </span>
    </button>
  )
}

/**
 * Liquid Glass Stage Container
 * Manages the LiquidGlass instance lifecycle for all direct .glass children
 */
export function LiquidGlassStage({
  children,
  className,
  defaults,
  backgroundImage,
  videoSrc,
}: {
  children: React.ReactNode
  className?: string
  defaults?: LiquidGlassConfig
  backgroundImage?: string
  videoSrc?: string
}) {
  const rootRef = useRef<HTMLDivElement>(null)
  const videoRef = useRef<HTMLVideoElement>(null)
  const instanceRef = useRef<LiquidGlassInstance | null>(null)
  const [isPlaying, setIsPlaying] = useState(true)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)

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
          defaults: {
            ...DEFAULTS,
            ...defaults,
          },
        })

        if (active) {
          instanceRef.current = instance
        } else {
          instance.destroy()
        }
      } catch (err) {
        console.error("Failed to initialize LiquidGlass:", err)
      }
    }

    const timer = setTimeout(initGlass, 150)

    return () => {
      active = false
      clearTimeout(timer)
      if (instanceRef.current) {
        instanceRef.current.destroy()
        instanceRef.current = null
      }
    }
  }, [defaults, videoSrc, backgroundImage])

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
  }, [videoSrc])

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
    <div
      ref={rootRef}
      id="my-root"
      className={cn(
        "relative flex h-full w-full min-h-[500px] sm:min-h-[580px] items-center justify-center overflow-hidden rounded-3xl p-8 select-none bg-black",
        className
      )}
      style={{
        touchAction: "none",
        userSelect: "none",
        ...(backgroundImage && !videoSrc ? { backgroundImage, backgroundSize: "cover", backgroundPosition: "center" } : {}),
      }}
    >
      {videoSrc && (
        <video
          ref={videoRef}
          data-dynamic="true"
          src={videoSrc}
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 h-full w-full object-cover pointer-events-none"
        />
      )}

      {/* Texture pattern overlay for high-definition refraction when using background patterns */}
      {!videoSrc && (
        <div
          className="pointer-events-none absolute inset-0 opacity-40 mix-blend-overlay"
          style={{
            backgroundImage: `radial-gradient(circle at 10px 10px, rgba(255,255,255,0.4) 2px, transparent 0)`,
            backgroundSize: "20px 20px",
          }}
        />
      )}

      {/* Main draggable button child */}
      {children}

      {/* Liquid Glass Video Player Controller Bar when video is present */}
      {videoSrc && (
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
          data-config={JSON.stringify(PLAYER_BAR_CONFIG)}
        >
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

          <div
            onClick={handleSeek}
            className="group relative z-10 flex-1 h-1.5 sm:h-2 bg-white/20 rounded-full cursor-pointer overflow-hidden backdrop-blur-xs"
          >
            <div
              className="h-full bg-white rounded-full transition-all duration-75"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <span className="relative z-10 font-sans text-xs font-semibold text-white/95 tabular-nums min-w-[32px] tracking-wide text-right drop-shadow-[0_1px_2px_rgba(0,0,0,0.6)]">
            {formatTime(currentTime)}
          </span>
        </div>
      )}
    </div>
  )
}

/**
 * Default Draggable Liquid Glass Demo Showcase with video.mp4 support
 */
export default function LiquidGlassDemo() {
  const [bgPattern, setBgPattern] = useState<"video" | "mesh" | "cheetah" | "wood">("video")

  const bgStyles = {
    video: "",
    mesh: `
      radial-gradient(circle at 15% 20%, rgba(99, 102, 241, 0.8) 0%, transparent 45%),
      radial-gradient(circle at 85% 25%, rgba(244, 63, 94, 0.75) 0%, transparent 45%),
      radial-gradient(circle at 50% 85%, rgba(14, 165, 233, 0.7) 0%, transparent 50%),
      linear-gradient(135deg, #090a16 0%, #1e1136 50%, #0a0c18 100%)
    `,
    cheetah: `
      radial-gradient(circle at 20% 30%, rgba(212, 163, 115, 0.8) 0%, transparent 40%),
      radial-gradient(circle at 80% 70%, rgba(169, 132, 103, 0.9) 0%, transparent 40%),
      repeating-radial-gradient(circle at 40% 40%, #7f4f24 0, #7f4f24 16px, #936639 16px, #936639 32px, #b08968 32px, #b08968 48px),
      linear-gradient(135deg, #6c584c 0%, #a68a64 50%, #582f0e 100%)
    `,
    wood: `
      repeating-linear-gradient(45deg, #8B4513, #8B4513 15px, #A0522D 15px, #A0522D 30px, #CD853F 30px, #CD853F 45px),
      linear-gradient(135deg, #5C3317 0%, #8B4513 100%)
    `,
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      {/* Pattern Selector Bar */}
      <div className="flex items-center justify-between px-2 text-xs">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-muted-foreground">Backdrop:</span>
          <button
            onClick={() => setBgPattern("video")}
            className={cn(
              "px-3 py-1 rounded-full font-medium transition-colors border cursor-pointer",
              bgPattern === "video"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted text-muted-foreground hover:bg-accent"
            )}
          >
            Video (Nature)
          </button>
          <button
            onClick={() => setBgPattern("mesh")}
            className={cn(
              "px-3 py-1 rounded-full font-medium transition-colors border cursor-pointer",
              bgPattern === "mesh"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted text-muted-foreground hover:bg-accent"
            )}
          >
            Vibrant Mesh
          </button>
          <button
            onClick={() => setBgPattern("cheetah")}
            className={cn(
              "px-3 py-1 rounded-full font-medium transition-colors border cursor-pointer",
              bgPattern === "cheetah"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted text-muted-foreground hover:bg-accent"
            )}
          >
            Animal Pattern
          </button>
          <button
            onClick={() => setBgPattern("wood")}
            className={cn(
              "px-3 py-1 rounded-full font-medium transition-colors border cursor-pointer",
              bgPattern === "wood"
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-muted text-muted-foreground hover:bg-accent"
            )}
          >
            Wood Grain
          </button>
        </div>
        <span className="text-[11px] text-muted-foreground hidden sm:inline">
          ✦ Click &amp; drag the glass button across the background
        </span>
      </div>

      {/* Main Glass Stage */}
      <LiquidGlassStage
        className="min-h-[520px] sm:min-h-[580px] shadow-2xl"
        videoSrc={bgPattern === "video" ? "/video.mp4" : undefined}
        backgroundImage={bgPattern !== "video" ? bgStyles[bgPattern] : undefined}
        defaults={DEFAULTS}
      >
        {/* Direct child draggable button */}
        <DraggableGlassButton>
          Regular Glass
        </DraggableGlassButton>
      </LiquidGlassStage>
    </div>
  )
}
