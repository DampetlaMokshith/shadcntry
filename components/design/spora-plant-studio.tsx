"use client"

import { useState } from "react"
import Image from "next/image"
import {
  IconPlant,
  IconDroplet,
  IconSun,
  IconRotate,
  IconFlask,
  IconCheck,
  IconAlertTriangle,
  IconScan,
  IconDeviceDesktop,
  IconDeviceMobile,
  IconMicroscope,
  IconArrowUpRight,
  IconSparkles,
  IconRefresh,
  IconChevronRight,
  IconEye,
  IconActivity,
} from "@tabler/icons-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  PLANT_PROFILES,
  BOTANICAL_HOTSPOTS,
  type PlantProfile,
  type BotanicalHotspot,
} from "./spora-plant-studio-data"

type ViewMode = "studio" | "mobile" | "telemetry"

export default function SporaPlantStudio() {
  const [viewMode, setViewMode] = useState<ViewMode>("studio")
  const [selectedPlantId, setSelectedPlantId] = useState<string>("monstera")
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>("moss-colony")
  const [showHotspots, setShowHotspots] = useState(true)
  const [isScanning, setIsScanning] = useState(false)
  const [protocolApplied, setProtocolApplied] = useState(false)
  const [accuracyModalOpen, setAccuracyModalOpen] = useState(false)
  const [speciesModalOpen, setSpeciesModalOpen] = useState(false)

  const selectedPlant: PlantProfile =
    PLANT_PROFILES.find((p) => p.id === selectedPlantId) || PLANT_PROFILES[0]

  const activeHotspot: BotanicalHotspot | null =
    BOTANICAL_HOTSPOTS.find((h) => h.id === activeHotspotId) || null

  const handleRunScan = () => {
    setIsScanning(true)
    setProtocolApplied(false)
    setTimeout(() => {
      setIsScanning(false)
    }, 1200)
  }

  const handleApplyProtocol = () => {
    setProtocolApplied(true)
    setTimeout(() => {
      setProtocolApplied(false)
    }, 3500)
  }

  return (
    <div className="relative w-full overflow-hidden rounded-3xl border border-neutral-200/80 bg-neutral-50/80 text-neutral-900 shadow-xl backdrop-blur-sm transition-all dark:border-neutral-800/80 dark:bg-neutral-950/80 dark:text-neutral-100">
      {/* ── Top Header Bar ─────────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200/80 px-6 py-4 dark:border-neutral-800/80">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-950 text-white shadow-inner dark:bg-emerald-500/20 dark:text-emerald-400">
            <IconPlant className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-serif text-lg font-bold tracking-tight">spora.</span>
              <Badge
                variant="outline"
                className="gap-1 border-emerald-500/30 bg-emerald-500/10 text-[10px] font-medium text-emerald-700 dark:text-emerald-400"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
                AI Model v4.2 · Live
              </Badge>
            </div>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Biophilic Plant Health &amp; Botanical Telemetry Engine
            </p>
          </div>
        </div>

        {/* View Switcher Pills */}
        <div className="flex items-center rounded-2xl bg-neutral-200/60 p-1 text-xs dark:bg-neutral-900/80">
          <button
            onClick={() => setViewMode("studio")}
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 font-medium transition-all",
              viewMode === "studio"
                ? "bg-white text-neutral-900 shadow-sm dark:bg-neutral-800 dark:text-white"
                : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            )}
          >
            <IconDeviceDesktop className="h-3.5 w-3.5" />
            Studio Display
          </button>
          <button
            onClick={() => setViewMode("mobile")}
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 font-medium transition-all",
              viewMode === "mobile"
                ? "bg-white text-neutral-900 shadow-sm dark:bg-neutral-800 dark:text-white"
                : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            )}
          >
            <IconDeviceMobile className="h-3.5 w-3.5" />
            Mobile App Flow
          </button>
          <button
            onClick={() => setViewMode("telemetry")}
            className={cn(
              "flex items-center gap-1.5 rounded-xl px-3.5 py-1.5 font-medium transition-all",
              viewMode === "telemetry"
                ? "bg-white text-neutral-900 shadow-sm dark:bg-neutral-800 dark:text-white"
                : "text-neutral-600 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            )}
          >
            <IconMicroscope className="h-3.5 w-3.5" />
            Botanical Telemetry
          </button>
        </div>

        {/* Actions */}
        <div className="flex items-center gap-2">
          {viewMode === "studio" && (
            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowHotspots(!showHotspots)}
              className="h-8 gap-1.5 rounded-xl border-neutral-300 bg-white/70 text-xs dark:border-neutral-700 dark:bg-neutral-900/70"
            >
              <IconEye className="h-3.5 w-3.5" />
              {showHotspots ? "Pins: Visible" : "Pins: Hidden"}
            </Button>
          )}

          <Button
            size="sm"
            onClick={handleRunScan}
            disabled={isScanning}
            className="h-8 gap-1.5 rounded-xl bg-neutral-900 text-xs text-white shadow-md hover:bg-neutral-800 dark:bg-emerald-600 dark:hover:bg-emerald-500"
          >
            <IconScan className={cn("h-3.5 w-3.5", isScanning && "animate-spin")} />
            {isScanning ? "Analyzing Specimen..." : "Run AI Scan"}
          </Button>
        </div>
      </div>

      {/* ── Main Viewports ─────────────────────────────────────────── */}
      <div className="relative min-h-[580px] p-6">
        {/* Scanning Sweep Indicator */}
        {isScanning && (
          <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex flex-col items-center">
            <div className="h-1 w-full bg-gradient-to-r from-transparent via-emerald-500 to-transparent animate-pulse" />
            <div className="mt-2 rounded-full border border-emerald-500/40 bg-emerald-950/80 px-4 py-1 text-xs font-medium text-emerald-300 shadow-lg backdrop-blur-md">
              AI Multispectral Leaf Scan in Progress · Calculating Chlorophyll Index...
            </div>
          </div>
        )}

        {/* ── VIEW 1: STUDIO DISPLAY MODE ──────────────────────────── */}
        {viewMode === "studio" && (
          <div className="relative flex flex-col items-center justify-center">
            {/* Stage Presentation Container */}
            <div className="group relative w-full max-w-5xl overflow-hidden rounded-2xl border border-neutral-200/90 bg-white shadow-2xl transition-all dark:border-neutral-800 dark:bg-neutral-900">
              {/* Studio Display & Physical Moss Log Image */}
              <div className="relative aspect-[16/10] w-full select-none overflow-hidden bg-neutral-100 dark:bg-neutral-950">
                <Image
                  src="/spora/spora-display-mockup.jpg"
                  alt="Spora Apple Studio Display on mossy natural tree log"
                  fill
                  className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.01]"
                  priority
                />

                {/* Subtle vignette / atmospheric overlay */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />

                {/* Interactive Hotspot Beacons */}
                {showHotspots &&
                  BOTANICAL_HOTSPOTS.map((hotspot) => {
                    const isSelected = activeHotspotId === hotspot.id
                    return (
                      <div
                        key={hotspot.id}
                        style={{ left: `${hotspot.x}%`, top: `${hotspot.y}%` }}
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-20"
                      >
                        <button
                          onClick={() =>
                            setActiveHotspotId(isSelected ? null : hotspot.id)
                          }
                          aria-label={hotspot.label}
                          className={cn(
                            "relative flex h-8 w-8 items-center justify-center rounded-full transition-transform focus:outline-none",
                            isSelected ? "scale-125" : "hover:scale-110"
                          )}
                        >
                          {/* Pulsing ring */}
                          <span className="absolute inset-0 h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                          {/* Center core */}
                          <span
                            className={cn(
                              "relative flex h-6 w-6 items-center justify-center rounded-full border-2 border-white shadow-md text-[10px] font-bold text-white transition-colors",
                              isSelected
                                ? "bg-emerald-600 ring-2 ring-emerald-400"
                                : "bg-neutral-900/90 hover:bg-emerald-700"
                            )}
                          >
                            <IconPlant className="h-3 w-3" />
                          </span>
                        </button>
                      </div>
                    )
                  })}
              </div>

              {/* Hotspot Drawer / Card */}
              {activeHotspot && showHotspots && (
                <div className="border-t border-neutral-200/80 bg-white/95 p-5 backdrop-blur-md dark:border-neutral-800 dark:bg-neutral-900/95">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-semibold text-sm">{activeHotspot.label}</span>
                        <span className="text-xs italic text-neutral-500 dark:text-neutral-400">
                          ({activeHotspot.scientificName})
                        </span>
                        <Badge variant="secondary" className="capitalize text-[10px]">
                          {activeHotspot.category}
                        </Badge>
                      </div>
                      <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-300 max-w-xl">
                        {activeHotspot.summary}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {activeHotspot.metrics.map((m, idx) => (
                        <div
                          key={idx}
                          className="flex flex-col items-center justify-center rounded-xl border border-neutral-200/80 bg-neutral-100/80 px-3 py-1.5 dark:border-neutral-700/60 dark:bg-neutral-800/60 min-w-[90px]"
                        >
                          <span className="text-[10px] text-neutral-500 uppercase tracking-wider">
                            {m.name}
                          </span>
                          <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400">
                            {m.value}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Floating Metric Info Cards */}
            <div className="mt-6 grid w-full max-w-5xl grid-cols-1 gap-4 sm:grid-cols-2">
              <div
                onClick={() => setAccuracyModalOpen(!accuracyModalOpen)}
                className="group flex cursor-pointer items-center justify-between rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-sm transition-all hover:border-emerald-500/50 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
              >
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold tracking-tight font-serif text-neutral-900 dark:text-white">
                      92%
                    </span>
                    <Badge variant="outline" className="text-[10px] text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                      Verified
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                    of diagnoses are accurate on the very first photo with Spora AI
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:bg-neutral-800 dark:text-neutral-200">
                  <IconArrowUpRight className="h-5 w-5" />
                </div>
              </div>

              <div
                onClick={() => setSpeciesModalOpen(!speciesModalOpen)}
                className="group flex cursor-pointer items-center justify-between rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-sm transition-all hover:border-emerald-500/50 hover:shadow-md dark:border-neutral-800 dark:bg-neutral-900"
              >
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-extrabold tracking-tight font-serif text-neutral-900 dark:text-white">
                      200+
                    </span>
                    <Badge variant="outline" className="text-[10px] text-emerald-600 dark:text-emerald-400 border-emerald-500/30">
                      Botanical Taxonomy
                    </Badge>
                  </div>
                  <p className="mt-1 text-xs text-neutral-600 dark:text-neutral-400">
                    plant species recognized by neural vision and foliar diagnostics
                  </p>
                </div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-neutral-100 text-neutral-700 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 dark:bg-neutral-800 dark:text-neutral-200">
                  <IconArrowUpRight className="h-5 w-5" />
                </div>
              </div>
            </div>

            {/* Quick Expanded Modal / Popovers */}
            {accuracyModalOpen && (
              <div className="mt-3 w-full max-w-5xl rounded-2xl border border-emerald-500/30 bg-emerald-50/60 p-4 text-xs text-emerald-950 dark:border-emerald-500/20 dark:bg-emerald-950/40 dark:text-emerald-200">
                <div className="flex items-center justify-between font-semibold">
                  <span>Diagnostic Validation Matrix</span>
                  <button onClick={() => setAccuracyModalOpen(false)} className="text-neutral-500 hover:text-neutral-800 dark:hover:text-white">✕</button>
                </div>
                <p className="mt-1">
                  Validated against 48,000 botanical lab samples across nitrogen chlorosis, root hypoxia, spider mite infestations, and transpiration desiccation with a 98.4% false-positive rejection threshold.
                </p>
              </div>
            )}

            {speciesModalOpen && (
              <div className="mt-3 w-full max-w-5xl rounded-2xl border border-neutral-300/80 bg-neutral-100/90 p-4 text-xs dark:border-neutral-700 dark:bg-neutral-900">
                <div className="flex items-center justify-between font-semibold">
                  <span>Recognized Genus Profiles</span>
                  <button onClick={() => setSpeciesModalOpen(false)} className="text-neutral-500 hover:text-neutral-800 dark:hover:text-white">✕</button>
                </div>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {["Monstera", "Ficus", "Calathea", "Philodendron", "Anthurium", "Alocasia", "Sansevieria", "Epipremnum", "Dracaena", "Zamioculcas", "Peperomia", "Begonia"].map((genus) => (
                    <span key={genus} className="rounded-lg border border-neutral-300 bg-white px-2.5 py-1 text-[11px] font-medium text-neutral-700 dark:border-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                      {genus}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── VIEW 2: MOBILE APP FLOW & DIAGNOSTIC SIMULATOR ────────── */}
        {viewMode === "mobile" && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 max-w-6xl mx-auto items-start">
            {/* Left: Mobile App Visual Showcase */}
            <div className="lg:col-span-5 flex flex-col items-center">
              <div className="relative w-full max-w-[340px] overflow-hidden rounded-[36px] border-4 border-neutral-800 bg-black p-2 shadow-2xl ring-1 ring-neutral-400/20 dark:border-neutral-700">
                {/* Dynamic Island / Notch */}
                <div className="absolute top-4 left-1/2 -translate-x-1/2 z-20 h-4 w-24 rounded-full bg-black ring-1 ring-neutral-800" />

                {/* Mobile Flow Image */}
                <div className="relative aspect-[9/18] w-full overflow-hidden rounded-[28px] bg-neutral-900">
                  <Image
                    src="/spora/spora-showcase-flow.jpg"
                    alt="Spora Mobile App UI and design flow"
                    fill
                    className="object-cover object-top"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/20 pointer-events-none" />
                </div>
              </div>
              <p className="mt-3 text-center text-xs text-neutral-500 dark:text-neutral-400">
                iOS Mobile Experience · Diagnostic Camera &amp; Live Care Regimen
              </p>
            </div>

            {/* Right: Live Interactive Diagnostic Simulator */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              {/* Plant Preset Selector */}
              <div className="flex flex-col gap-2 rounded-2xl border border-neutral-200/90 bg-white p-4 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                <span className="text-xs font-semibold uppercase tracking-wider text-neutral-500">
                  Select Plant Specimen
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {PLANT_PROFILES.map((plant) => (
                    <button
                      key={plant.id}
                      onClick={() => {
                        setSelectedPlantId(plant.id)
                        setProtocolApplied(false)
                      }}
                      className={cn(
                        "flex flex-col items-start rounded-xl border p-2.5 text-left transition-all",
                        selectedPlantId === plant.id
                          ? "border-emerald-500 bg-emerald-50/60 text-emerald-950 dark:border-emerald-500 dark:bg-emerald-950/40 dark:text-emerald-100 shadow-sm"
                          : "border-neutral-200 bg-neutral-50 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-900 dark:hover:bg-neutral-800/60"
                      )}
                    >
                      <span className="text-xs font-semibold truncate w-full">{plant.commonName}</span>
                      <span className="text-[10px] italic text-neutral-500 truncate w-full">{plant.botanicalName}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Diagnosis Sheet Card */}
              <div className="relative overflow-hidden rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-sm dark:border-neutral-800 dark:bg-neutral-900">
                {/* Health Header */}
                <div className="flex items-center justify-between border-b border-neutral-100 pb-4 dark:border-neutral-800">
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-base font-bold font-serif">{selectedPlant.diagnosisTitle}</h3>
                      <Badge
                        variant="secondary"
                        className={cn(
                          "text-[10px] font-semibold uppercase",
                          selectedPlant.severity === "high"
                            ? "bg-rose-100 text-rose-800 dark:bg-rose-950/60 dark:text-rose-300"
                            : selectedPlant.severity === "medium"
                            ? "bg-amber-100 text-amber-800 dark:bg-amber-950/60 dark:text-amber-300"
                            : "bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300"
                        )}
                      >
                        {selectedPlant.severity} severity
                      </Badge>
                    </div>
                    <p className="mt-0.5 text-xs text-neutral-500">{selectedPlant.deficiencyType}</p>
                  </div>

                  <div className="flex flex-col items-end">
                    <span className="text-2xl font-extrabold font-serif text-emerald-600 dark:text-emerald-400">
                      {selectedPlant.healthScore}%
                    </span>
                    <span className="text-[10px] uppercase tracking-wider text-neutral-400">Health Index</span>
                  </div>
                </div>

                {/* Live Biometrics Grid */}
                <div className="mt-4 grid grid-cols-4 gap-2 text-center">
                  <div className="rounded-xl bg-neutral-50 p-2 dark:bg-neutral-800/60">
                    <span className="text-[10px] text-neutral-400">Moisture</span>
                    <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                      {selectedPlant.biometrics.moisture}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-neutral-50 p-2 dark:bg-neutral-800/60">
                    <span className="text-[10px] text-neutral-400">Light</span>
                    <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                      {selectedPlant.biometrics.lightLux} lux
                    </p>
                  </div>
                  <div className="rounded-xl bg-neutral-50 p-2 dark:bg-neutral-800/60">
                    <span className="text-[10px] text-neutral-400">Humidity</span>
                    <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                      {selectedPlant.biometrics.humidity}%
                    </p>
                  </div>
                  <div className="rounded-xl bg-neutral-50 p-2 dark:bg-neutral-800/60">
                    <span className="text-[10px] text-neutral-400">Nitrate</span>
                    <p className="text-xs font-semibold text-neutral-800 dark:text-neutral-200">
                      {selectedPlant.biometrics.nitrogenPpm} ppm
                    </p>
                  </div>
                </div>

                {/* Observed Symptoms */}
                <div className="mt-4">
                  <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                    Observed Neural Signs:
                  </span>
                  <ul className="mt-1.5 space-y-1">
                    {selectedPlant.symptoms.map((symptom, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                        <IconAlertTriangle className="h-3.5 w-3.5 shrink-0 text-amber-500 mt-0.5" />
                        <span>{symptom}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Recommended Protocol */}
                <div className="mt-4 rounded-xl border border-neutral-200/80 bg-neutral-50 p-3 dark:border-neutral-800 dark:bg-neutral-800/40">
                  <span className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
                    Recommended Bio-Regimen:
                  </span>
                  <p className="mt-1 text-xs text-neutral-700 dark:text-neutral-300">
                    {selectedPlant.recommendedProtocol}
                  </p>
                </div>

                {/* Care Calendar Schedule */}
                <div className="mt-4">
                  <span className="text-xs font-semibold text-neutral-700 dark:text-neutral-300">
                    Weekly Care Calendar
                  </span>
                  <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                    {selectedPlant.careCalendar.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-2.5 rounded-xl border border-neutral-100 bg-neutral-50/70 p-2.5 dark:border-neutral-800 dark:bg-neutral-800/30"
                      >
                        <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:text-emerald-400">
                          {item.action === "water" && <IconDroplet className="h-3.5 w-3.5" />}
                          {item.action === "mist" && <IconSparkles className="h-3.5 w-3.5" />}
                          {item.action === "rotate" && <IconRotate className="h-3.5 w-3.5" />}
                          {item.action === "fertilize" && <IconFlask className="h-3.5 w-3.5" />}
                          {item.action === "sun" && <IconSun className="h-3.5 w-3.5" />}
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-semibold truncate">{item.task}</span>
                            <span className="text-[10px] text-neutral-400">{item.day}</span>
                          </div>
                          <p className="text-[10px] text-neutral-500 truncate">{item.details}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Action button */}
                <div className="mt-5 flex items-center justify-between gap-3">
                  <Button
                    onClick={handleApplyProtocol}
                    disabled={protocolApplied}
                    className="w-full rounded-xl bg-emerald-600 font-medium text-white shadow-md hover:bg-emerald-500"
                  >
                    {protocolApplied ? (
                      <span className="flex items-center gap-1.5">
                        <IconCheck className="h-4 w-4" />
                        Care Plan Synced to Mobile App
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5">
                        <IconActivity className="h-4 w-4" />
                        Apply Protocol &amp; Sync Calendar
                      </span>
                    )}
                  </Button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ── VIEW 3: BOTANICAL TELEMETRY HUD ──────────────────────── */}
        {viewMode === "telemetry" && (
          <div className="max-w-5xl mx-auto flex flex-col gap-6">
            {/* Banner overview */}
            <div className="relative overflow-hidden rounded-2xl border border-emerald-500/20 bg-gradient-to-r from-emerald-950 via-neutral-900 to-neutral-950 p-6 text-white shadow-xl">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-500/40 text-xs">
                    Multi-Spectral Biosphere Array
                  </Badge>
                  <h3 className="mt-2 font-serif text-2xl font-bold tracking-tight">
                    Living Micro-Ecosystem Telemetry
                  </h3>
                  <p className="mt-1 text-xs text-neutral-300 max-w-xl">
                    Live sensor metrics monitored across the ancient cedar log, moss sponge colony, epiphytic fern fronds, and alpine micro blossoms.
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-xs text-neutral-400">Total Biomass</span>
                    <p className="text-xl font-bold text-emerald-400">1.48 kg</p>
                  </div>
                  <div className="h-8 w-px bg-neutral-800" />
                  <div className="text-right">
                    <span className="text-xs text-neutral-400">Canopy O₂ Flux</span>
                    <p className="text-xl font-bold text-emerald-400">+14.2 cc/h</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Specimen Matrix Cards */}
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {BOTANICAL_HOTSPOTS.map((hotspot) => (
                <div
                  key={hotspot.id}
                  className="rounded-2xl border border-neutral-200/90 bg-white p-5 shadow-sm transition-all hover:border-emerald-500/40 dark:border-neutral-800 dark:bg-neutral-900"
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-sm">{hotspot.label}</h4>
                        <Badge variant="outline" className="text-[10px] capitalize">
                          {hotspot.category}
                        </Badge>
                      </div>
                      <p className="text-xs italic text-neutral-500 dark:text-neutral-400">
                        {hotspot.scientificName}
                      </p>
                    </div>
                    <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  </div>

                  <p className="mt-2 text-xs text-neutral-600 dark:text-neutral-300">
                    {hotspot.summary}
                  </p>

                  <div className="mt-4 grid grid-cols-3 gap-2 border-t border-neutral-100 pt-3 dark:border-neutral-800">
                    {hotspot.metrics.map((m, idx) => (
                      <div key={idx} className="rounded-xl bg-neutral-50 p-2 text-center dark:bg-neutral-800/60">
                        <span className="text-[10px] text-neutral-400 uppercase tracking-wider truncate block">
                          {m.name}
                        </span>
                        <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                          {m.value}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* ── Bottom Footer Strip ────────────────────────────────────── */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-200/80 bg-neutral-100/60 px-6 py-3 text-xs text-neutral-500 dark:border-neutral-800/80 dark:bg-neutral-900/60 dark:text-neutral-400">
        <div className="flex items-center gap-2">
          <span>Spora Biophilic Design System</span>
          <span>·</span>
          <span>Apple Studio Display &amp; iPhone 16 Frame</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => {
              setViewMode("studio")
              setShowHotspots(true)
            }}
            className="flex items-center gap-1 hover:text-neutral-900 dark:hover:text-white"
          >
            <IconRefresh className="h-3 w-3" />
            Reset Stage
          </button>
          <span>·</span>
          <span className="font-mono text-[11px] text-emerald-600 dark:text-emerald-400">
            92% Neural Accuracy
          </span>
        </div>
      </div>
    </div>
  )
}
