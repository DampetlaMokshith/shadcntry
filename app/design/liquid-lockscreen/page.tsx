"use client"

import React from "react"
import Link from "next/link"
import { IconArrowLeft, IconSparkles } from "@tabler/icons-react"
import LiquidNotificationGlass from "@/components/design/liquid-notification-glass"

export default function LiquidLockScreenPage() {
  return (
    <div className="min-h-screen bg-slate-950 text-white flex flex-col items-center py-8 px-4 sm:px-6">
      <div className="w-full max-w-4xl flex items-center justify-between mb-6">
        <Link
          href="/design/assets"
          className="flex items-center gap-2 text-sm text-white/70 hover:text-white transition-colors py-1.5 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10"
        >
          <IconArrowLeft className="w-4 h-4" />
          <span>Back to Assets</span>
        </Link>

        <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-medium">
          <IconSparkles className="w-3.5 h-3.5" />
          <span>iOS 18 Liquid Glass Shader</span>
        </div>
      </div>

      <div className="w-full max-w-4xl flex flex-col items-center">
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-center mb-2">
          iPhone WWDC25 Liquid Notification Lock Screen
        </h1>
        <p className="text-sm text-white/60 text-center max-w-xl mb-8">
          Authentic iOS 18 notification lock screen powered by real-time WebGL Snell&apos;s law liquid glass refraction, chromatic dispersion, interactive stack folding, torch beam, and quick camera.
        </p>

        <div className="w-full flex justify-center">
          <LiquidNotificationGlass />
        </div>
      </div>
    </div>
  )
}
