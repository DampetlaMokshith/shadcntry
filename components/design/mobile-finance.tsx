"use client"

// ─────────────────────────────────────────────────────────────────────────────
// MOBILE FINANCE — Investment App · 3-screen phone showcase  (v2)
//
// v2 updates:
//   • Real-time IST clock across all three status bars
//   • All 3 phones same height via alignItems:"stretch" (tallest wins)
//   • Screen 2 bottom nav is compact (flexShrink:0) — no longer tallest
//   • Showcase gap: 64 px · padding: 56px 80px
//   • Battery "76" correctly baseline-aligned
//   • Keypad "0" spans 3 columns (left-heavy, classic calc layout)
//   • Full interactivity:
//       Screen 1 – stock row selection, Deposit / Withdraw active states
//       Screen 2 – nav tab switching, chart bar hover tooltip, + badge press
//       Screen 3 – enter confirmation flash, max-length guard, animated keys
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useEffect } from "react"
import {
  IconChevronLeft,
  IconBell,
  IconBrandApple,
  IconBrandAmazon,
  IconVideo,
  IconBrandGoogle,
  IconCpu,
  IconDownload,
  IconUpload,
  IconTrendingUp,
  IconChevronRight,
  IconSend,
  IconDotsVertical,
  IconHome,
  IconChartBar,
  IconBriefcase,
  IconSettings,
  IconBackspace,
  IconCornerDownLeft,
  IconPlus,
  IconCreditCard,
  IconCheck,
} from "@tabler/icons-react"

// ─── Design tokens ────────────────────────────────────────────────────────────
const LIME    = "#D4FF00"
const BLUE    = "#3B5AFE"
const DARK    = "#111111"
const GRAY    = "#F4F4F5"
const TEXT    = "#111111"
const MUTED   = "#9CA3AF"
const DIVIDER = "#F3F4F6"
const F       = "'Inter', system-ui, -apple-system, sans-serif"

// ─── Real-time IST clock (UTC +5:30) ─────────────────────────────────────────
function useISTTime() {
  const [time, setTime] = useState("--:--")

  useEffect(() => {
    const tick = () => {
      const now = new Date()
      const utc = now.getTime() + now.getTimezoneOffset() * 60_000
      const ist = new Date(utc + 5.5 * 3_600_000)
      const h   = ist.getHours()
      const m   = ist.getMinutes().toString().padStart(2, "0")
      setTime(`${h}:${m}`)
    }
    tick()
    const id = setInterval(tick, 1000)
    return () => clearInterval(id)
  }, [])

  return time
}

// ─── Phone frame ──────────────────────────────────────────────────────────────
// No explicit height — showcase container uses alignItems:"stretch" so all
// phones expand to the height of the tallest sibling automatically.
function Phone({ children }: { children: React.ReactNode }) {
  return (
    <div
      style={{
        width: 292,
        flexShrink: 0,
        backgroundColor: "#FFFFFF",
        borderRadius: 44,
        overflow: "hidden",
        boxShadow: "0 0 0 10px #DCDCDC, 0 32px 80px rgba(0,0,0,0.22)",
        fontFamily: F,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {children}
    </div>
  )
}

// ─── Status bar ───────────────────────────────────────────────────────────────
function StatusBar({ dark = false, time }: { dark?: boolean; time: string }) {
  const fg = dark ? "#FFFFFF" : "#111111"
  return (
    <div
      style={{
        display: "flex", justifyContent: "space-between", alignItems: "center",
        padding: "14px 22px 6px", color: fg, flexShrink: 0,
      }}
    >
      {/* Clock */}
      <span style={{ fontSize: 13, fontWeight: 700, letterSpacing: "0.3px", lineHeight: 1 }}>
        {time}
      </span>

      <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
        {/* Signal bars */}
        <div style={{ display: "flex", alignItems: "flex-end", gap: 1.5 }}>
          {[3, 5, 7, 9].map((h, i) => (
            <div
              key={i}
              style={{ width: 2.5, height: h, backgroundColor: i < 3 ? fg : `${fg}40`, borderRadius: 1 }}
            />
          ))}
        </div>

        {/* Wi-Fi */}
        <svg width="14" height="10" viewBox="0 0 20 14" fill="none">
          <circle cx="10" cy="12" r="2.2" fill={fg} />
          <path d="M5.8 8.4C7 7.2 8.4 6.6 10 6.6s3 .6 4.2 1.8" stroke={fg} strokeWidth="2" strokeLinecap="round" opacity="0.7" />
          <path d="M2.4 5C4.6 2.8 7.2 1.6 10 1.6s5.4 1.2 7.6 3.4" stroke={fg} strokeWidth="2" strokeLinecap="round" opacity="0.35" />
        </svg>

        {/* Battery — outer flex ensures "76" is vertically centred with icon */}
        <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
          <div style={{
            width: 22, height: 11,
            border: `1.5px solid ${fg}`, borderRadius: 3,
            padding: "1.5px", position: "relative",
            display: "flex", alignItems: "center",
          }}>
            <div style={{ width: "75%", height: "100%", backgroundColor: fg, borderRadius: 1.5 }} />
            {/* Nub */}
            <div style={{
              position: "absolute", right: -3.5, top: "50%",
              transform: "translateY(-50%)",
              width: 2.5, height: 5, backgroundColor: fg, borderRadius: "0 1px 1px 0",
            }} />
          </div>
          {/* "76" — lineHeight:1 removes default descender space so it stays centred */}
          <span style={{ fontSize: 10, fontWeight: 600, color: fg, lineHeight: 1 }}>76</span>
        </div>
      </div>
    </div>
  )
}

// ─── Icon pill button ─────────────────────────────────────────────────────────
function Pill({ children, onClick }: { children: React.ReactNode; onClick?: () => void }) {
  return (
    <button
      onClick={onClick}
      style={{
        width: 40, height: 40, borderRadius: "50%",
        backgroundColor: GRAY, border: "none", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center",
        flexShrink: 0,
        transition: "transform 90ms ease-out, background-color 90ms ease",
      }}
      onMouseDown={e  => { e.currentTarget.style.transform = "scale(0.90)"; e.currentTarget.style.backgroundColor = "#E4E4E6" }}
      onMouseUp={e    => { e.currentTarget.style.transform = "scale(1)";    e.currentTarget.style.backgroundColor = GRAY }}
      onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)";    e.currentTarget.style.backgroundColor = GRAY }}
    >
      {children}
    </button>
  )
}

// ─── Notification dot ─────────────────────────────────────────────────────────
function Dot() {
  return (
    <span style={{
      position: "absolute", top: 7, right: 7,
      width: 8, height: 8, backgroundColor: "#EF4444",
      borderRadius: "50%", border: "2.5px solid white",
    }} />
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SCREEN 1 — Portfolio
// ─────────────────────────────────────────────────────────────────────────────
const STOCKS = [
  { name: "APPLE",  sub: "Apple Micro Inc...",  price: "$72.21", change: "+1.4%", Icon: IconBrandApple  },
  { name: "Amazon", sub: "Amazon Micro Inc...", price: "$80.71", change: "+0.9%", Icon: IconBrandAmazon },
  { name: "Zoom",   sub: "Google Inc...",       price: "$91.35", change: "-0.6%", Icon: IconVideo       },
  { name: "Google", sub: "Alphabet Inc...",     price: "$95.01", change: "+2.1%", Icon: IconBrandGoogle },
  { name: "AMD",    sub: "Advanced Micro...",   price: "$82.20", change: "-1.2%", Icon: IconCpu         },
]

function PortfolioScreen({ time }: { time: string }) {
  const [activeAction, setActiveAction] = useState<"deposit" | "withdraw" | null>(null)
  const [selected, setSelected] = useState<string | null>(null)

  const toggleAction = (a: "deposit" | "withdraw") =>
    setActiveAction(v => (v === a ? null : a))

  return (
    <Phone>
      <StatusBar time={time} />
      <div style={{ padding: "6px 22px 24px", flex: 1, display: "flex", flexDirection: "column" }}>

        {/* ── Nav ── */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 20 }}>
          <Pill><IconChevronLeft size={18} color={TEXT} /></Pill>
          <div style={{ position: "relative" }}>
            <Pill><IconBell size={18} color={TEXT} /></Pill>
            <Dot />
          </div>
        </div>

        {/* ── Portfolio value ── */}
        <p style={{ fontSize: 11.5, color: MUTED, fontWeight: 500, marginBottom: 5 }}>Portfolio Value</p>
        <h2 style={{ fontSize: 38, fontWeight: 800, letterSpacing: "-1.5px", color: TEXT, lineHeight: 1, margin: "0 0 20px" }}>
          $52,520<span style={{ color: "#CECECE" }}>.20</span>
        </h2>

        {/* ── Action buttons ── */}
        <div style={{ display: "flex", gap: 10, marginBottom: 22 }}>
          <button
            onClick={() => toggleAction("deposit")}
            style={{
              flex: 1,
              backgroundColor: activeAction === "deposit" ? "#2340D0" : BLUE,
              color: "#fff", border: "none", borderRadius: 100, padding: "13px 0",
              fontSize: 14, fontWeight: 700, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
              fontFamily: F,
              transition: "background-color 140ms ease, box-shadow 140ms ease",
              boxShadow: activeAction === "deposit" ? "0 6px 20px rgba(59,90,254,0.45)" : "none",
            }}
          >
            <IconDownload size={15} stroke={2.5} />
            Deposit
          </button>
          <button
            onClick={() => toggleAction("withdraw")}
            style={{
              flex: 1,
              backgroundColor: activeAction === "withdraw" ? "#BBDD00" : LIME,
              color: DARK,
              border: activeAction === "withdraw" ? `2.5px solid ${DARK}` : "2.5px solid transparent",
              borderRadius: 100, padding: "13px 0",
              fontSize: 14, fontWeight: 700, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
              fontFamily: F,
              transition: "background-color 140ms ease, border-color 140ms ease, box-shadow 140ms ease",
              boxShadow: activeAction === "withdraw" ? "0 6px 20px rgba(212,255,0,0.55)" : "none",
            }}
          >
            <IconUpload size={15} stroke={2.5} />
            Withdraw
          </button>
        </div>

        {/* ── Stock list ── */}
        {STOCKS.map(({ name, sub, price, change, Icon }) => {
          const isSelected = selected === name
          const isPositive = change.startsWith("+")
          return (
            <div
              key={name}
              onClick={() => setSelected(v => (v === name ? null : name))}
              style={{
                display: "flex", alignItems: "center",
                padding: "10px 8px",
                borderBottom: isSelected ? "none" : `1px solid ${DIVIDER}`,
                borderRadius: isSelected ? 12 : 0,
                backgroundColor: isSelected ? "#EEF2FF" : "transparent",
                cursor: "pointer",
                transition: "background-color 140ms ease",
              }}
            >
              {/* Icon circle */}
              <div style={{
                width: 42, height: 42, borderRadius: "50%",
                backgroundColor: isSelected ? BLUE : DARK,
                display: "flex", alignItems: "center", justifyContent: "center",
                marginRight: 12, flexShrink: 0,
                transition: "background-color 140ms ease",
              }}>
                <Icon size={18} color="white" />
              </div>
              {/* Name */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <p style={{ fontSize: 13, fontWeight: 700, color: TEXT, marginBottom: 2 }}>{name}</p>
                <p style={{ fontSize: 11, color: MUTED }}>{sub}</p>
              </div>
              {/* Price + change */}
              <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 2 }}>
                <span style={{ fontSize: 13, fontWeight: 700, color: isSelected ? BLUE : TEXT }}>{price}</span>
                {isSelected && (
                  <span style={{ fontSize: 10, fontWeight: 600, color: isPositive ? "#22C55E" : "#EF4444" }}>
                    {change}
                  </span>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </Phone>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SCREEN 2 — Investment Home
// ─────────────────────────────────────────────────────────────────────────────
const CHART_BARS = [
  { m: "Jan", pct: 38, hi: false, val: "$950"  },
  { m: "Feb", pct: 48, hi: false, val: "$1100" },
  { m: "Mar", pct: 55, hi: false, val: "$1200" },
  { m: "Apr", pct: 65, hi: false, val: "$1450" },
  { m: "May", pct: 80, hi: true,  val: "$1250" },
  { m: "Jun", pct: 94, hi: false, val: "$2100" },
]

const NAV_ITEMS = [
  { label: "Home",      Icon: IconHome      },
  { label: "Market",    Icon: IconChartBar  },
  { label: "Portfolio", Icon: IconBriefcase },
  { label: "Setting",   Icon: IconSettings  },
]

function InvestmentScreen({ time }: { time: string }) {
  const [activeTab, setActiveTab]   = useState("Home")
  const [hoveredBar, setHoveredBar] = useState<string | null>(null)

  return (
    <Phone>
      <StatusBar time={time} />

      {/* Inner column: content grows (flex:1), nav stays pinned at bottom (flexShrink:0) */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", overflow: "hidden" }}>

        {/* ── Scrollable content ── */}
        <div style={{ flex: 1, padding: "6px 22px 12px", overflow: "hidden" }}>

          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
            {/* Avatar + plus */}
            <div style={{ position: "relative" }}>
              <div style={{ width: 44, height: 44, borderRadius: "50%", overflow: "hidden" }}>
                <svg viewBox="0 0 44 44" width="44" height="44" aria-hidden>
                  <rect width="44" height="44" fill="#B5754A" />
                  <circle cx="22" cy="8"  r="12" fill="#2C140A" />
                  <circle cx="12" cy="14" r="8"  fill="#2C140A" />
                  <circle cx="32" cy="14" r="8"  fill="#2C140A" />
                  <circle cx="22" cy="19" r="10" fill="#F0BA82" />
                  <ellipse cx="22" cy="46" rx="16" ry="13" fill="#7B3F1C" />
                </svg>
              </div>
              <button
                style={{
                  position: "absolute", bottom: -1, right: -1,
                  width: 17, height: 17, borderRadius: "50%",
                  backgroundColor: DARK,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  border: "2px solid white", cursor: "pointer",
                  transition: "transform 90ms ease-out",
                }}
                onMouseDown={e  => (e.currentTarget.style.transform = "scale(0.82)")}
                onMouseUp={e    => (e.currentTarget.style.transform = "scale(1)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              >
                <IconPlus size={8} color="white" stroke={3} />
              </button>
            </div>
            {/* Bell */}
            <div style={{ position: "relative" }}>
              <Pill><IconBell size={18} color={TEXT} /></Pill>
              <Dot />
            </div>
          </div>

          {/* Heading */}
          <h2 style={{ fontSize: 24, fontWeight: 800, color: TEXT, lineHeight: 1.28, marginBottom: 14 }}>
            Starting Your Initial<br />Investment Needs!
          </h2>

          {/* Lime card */}
          <div style={{
            backgroundColor: LIME, borderRadius: 22, padding: "13px 16px 12px",
            marginBottom: 13, position: "relative",
          }}>
            <div style={{
              position: "absolute", top: 12, right: 12,
              width: 32, height: 32, borderRadius: "50%", backgroundColor: DARK,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <IconTrendingUp size={14} color="white" stroke={2.5} />
            </div>
            <p style={{ fontSize: 10, color: "#555", fontWeight: 600, marginBottom: 4 }}>Total for 6 months</p>
            <p style={{ fontSize: 26, fontWeight: 800, color: DARK, letterSpacing: "-0.5px", marginBottom: 10 }}>$5261.53</p>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: DARK, display: "flex", alignItems: "center", gap: 3, cursor: "pointer" }}>
                View All <span style={{ fontSize: 13, lineHeight: 1 }}>↗</span>
              </span>
              <div style={{ display: "flex", gap: 5 }}>
                {["$", "$", "USD"].map((t, i) => (
                  <span key={i} style={{
                    backgroundColor: DARK, color: "white", borderRadius: 100,
                    padding: "3px 8px", fontSize: 9.5, fontWeight: 700,
                  }}>{t}</span>
                ))}
              </div>
            </div>
          </div>

          {/* My Portfolio header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ fontSize: 14.5, fontWeight: 700, color: TEXT }}>My Portfolio</span>
            <IconChevronRight size={16} color={MUTED} />
          </div>

          {/* Portfolio card */}
          <div style={{ backgroundColor: "white", border: `1px solid ${DIVIDER}`, borderRadius: 18, padding: "12px 12px 10px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4 }}>
              <span style={{ fontSize: 11.5, fontWeight: 700, color: TEXT }}>Total Invest</span>
              <div style={{ display: "flex", gap: 9 }}>
                <IconSend          size={13} color={MUTED} style={{ cursor: "pointer" }} />
                <IconCreditCard    size={13} color={MUTED} style={{ cursor: "pointer" }} />
                <IconDotsVertical  size={13} color={MUTED} style={{ cursor: "pointer" }} />
              </div>
            </div>
            <p style={{ fontSize: 22, fontWeight: 800, color: TEXT, letterSpacing: "-0.5px", marginBottom: 2 }}>$8291.61</p>
            <p style={{ fontSize: 9.5, color: MUTED, marginBottom: 10 }}>For This Week</p>

            {/* Bar chart with hover tooltip */}
            <div style={{ position: "relative" }}>
              {/* Tooltip */}
              {hoveredBar !== null && (() => {
                const idx = CHART_BARS.findIndex(b => b.m === hoveredBar)
                const bar = CHART_BARS[idx]
                return (
                  <div style={{
                    position: "absolute",
                    bottom: "calc(100% + 4px)",
                    left: `calc(${(idx / CHART_BARS.length) * 100}% + ${100 / CHART_BARS.length / 2}%)`,
                    transform: "translateX(-50%)",
                    backgroundColor: DARK, color: "white",
                    fontSize: 9, fontWeight: 700,
                    padding: "4px 8px", borderRadius: 6,
                    whiteSpace: "nowrap", zIndex: 10,
                    pointerEvents: "none",
                  }}>
                    {bar.val}
                    <span style={{
                      position: "absolute", bottom: -4, left: "50%", transform: "translateX(-50%)",
                      width: 0, height: 0,
                      borderLeft: "4px solid transparent", borderRight: "4px solid transparent",
                      borderTop: `4px solid ${DARK}`,
                    }} />
                  </div>
                )
              })()}

              {/* Hi-label row */}
              <div style={{ display: "flex", gap: 4, marginBottom: 3 }}>
                {CHART_BARS.map(({ m, hi }) => (
                  <div key={m} style={{ flex: 1, display: "flex", justifyContent: "center" }}>
                    {hi
                      ? <span style={{ fontSize: 7.5, fontWeight: 700, color: "#F97316" }}>$1250</span>
                      : <span style={{ fontSize: 7.5, opacity: 0 }}>·</span>
                    }
                  </div>
                ))}
              </div>

              {/* Bars */}
              <div style={{ display: "flex", gap: 4, height: 64, alignItems: "flex-end" }}>
                {CHART_BARS.map(({ m, pct, hi }) => (
                  <div
                    key={m}
                    style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, cursor: "pointer" }}
                    onMouseEnter={() => setHoveredBar(m)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    <div style={{
                      width: "100%",
                      height: `${pct}%`,
                      borderRadius: "6px 6px 3px 3px",
                      backgroundColor: hoveredBar === m ? "#6B7FFF" : hi ? "#F97316" : BLUE,
                      backgroundImage: hi
                        ? "repeating-linear-gradient(45deg,rgba(255,255,255,0.14) 0px,rgba(255,255,255,0.14) 3px,transparent 3px,transparent 8px)"
                        : undefined,
                      transition: "background-color 100ms ease",
                    }} />
                    <span style={{ fontSize: 7, color: MUTED, fontWeight: 500 }}>{m}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* ── Bottom navigation — compact, flexShrink:0 so it never grows ── */}
        <div style={{
          flexShrink: 0,
          backgroundColor: DARK,
          padding: "8px 16px 12px",
          display: "flex", justifyContent: "space-around", alignItems: "center",
        }}>
          {NAV_ITEMS.map(({ label, Icon }) => {
            const active = activeTab === label
            return (
              <button
                key={label}
                onClick={() => setActiveTab(label)}
                style={{
                  display: "flex", flexDirection: "column", alignItems: "center", gap: 3,
                  backgroundColor: "transparent", border: "none", cursor: "pointer",
                  padding: "2px 6px", fontFamily: F,
                  transition: "transform 90ms ease-out",
                }}
                onMouseDown={e  => (e.currentTarget.style.transform = "scale(0.88)")}
                onMouseUp={e    => (e.currentTarget.style.transform = "scale(1)")}
                onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
              >
                <Icon size={18} color={active ? "white" : "#5A5A5A"} />
                <span style={{ fontSize: 9, fontWeight: active ? 700 : 500, color: active ? "white" : "#5A5A5A" }}>
                  {label}
                </span>
              </button>
            )
          })}
        </div>
      </div>
    </Phone>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SCREEN 3 — Buy
// ─────────────────────────────────────────────────────────────────────────────
function BuyScreen({ time }: { time: string }) {
  const [amount, setAmount]       = useState("20,000")
  const [confirmed, setConfirmed] = useState(false)

  const press = (k: string) => {
    if (confirmed) return
    switch (k) {
      case "del": return setAmount(v => v.slice(0, -1))
      case "C":   return setAmount("")
      case "ok":
        if (!amount) return
        setConfirmed(true)
        setTimeout(() => { setConfirmed(false) }, 2000)
        return
      default:
        if (amount.replace(/[^0-9]/g, "").length >= 9) return // max digits
        setAmount(v => v + k)
    }
  }

  // Shared key visual style
  const keyBase: React.CSSProperties = {
    height: 52, borderRadius: 14, border: "none",
    fontSize: 20, fontWeight: 700, cursor: "pointer",
    display: "flex", alignItems: "center", justifyContent: "center",
    letterSpacing: "-0.5px", fontFamily: F,
    transition: "transform 70ms ease-out, box-shadow 70ms ease-out",
  }
  const pressDown = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "scale(0.93)"
    e.currentTarget.style.boxShadow = "inset 0 2px 6px rgba(0,0,0,0.10)"
  }
  const pressUp = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.currentTarget.style.transform = "scale(1)"
    e.currentTarget.style.boxShadow = "none"
  }

  return (
    <Phone>
      <StatusBar time={time} />
      <div style={{ padding: "6px 22px 22px", flex: 1, display: "flex", flexDirection: "column" }}>

        {/* ── Header ── */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <Pill><IconChevronLeft size={18} color={TEXT} /></Pill>
            <span style={{ fontSize: 16, fontWeight: 700, color: TEXT, fontFamily: F }}>Buy</span>
          </div>
          <Pill><IconDotsVertical size={18} color={TEXT} /></Pill>
        </div>

        {/* ── Stock row (lime bg) ── */}
        <div style={{
          backgroundColor: LIME, borderRadius: 18, padding: "13px 16px",
          display: "flex", alignItems: "center", gap: 12, marginBottom: 12,
        }}>
          <div style={{ width: 42, height: 42, borderRadius: "50%", backgroundColor: DARK, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <IconVideo size={18} color="white" />
          </div>
          <div style={{ flex: 1 }}>
            <p style={{ fontSize: 14, fontWeight: 700, color: DARK }}>Zoom</p>
            <p style={{ fontSize: 11, color: "#555" }}>Google Inc...</p>
          </div>
          <span style={{ fontSize: 16, fontWeight: 800, color: DARK }}>$91.35</span>
        </div>

        {/* ── Balance ── */}
        <p style={{ fontSize: 11, color: MUTED, textAlign: "center", marginBottom: 12, fontFamily: F }}>
          Balance cash Available: $25,578.39
        </p>

        {/* ── Amount input / confirmation ── */}
        <div style={{
          border: `2px solid ${confirmed ? "#22C55E" : BLUE}`,
          borderRadius: 18, padding: "15px 20px", marginBottom: 16,
          display: "flex", alignItems: "center", justifyContent: "center",
          backgroundColor: confirmed ? "#F0FDF4" : "transparent",
          minHeight: 70,
          transition: "border-color 180ms ease, background-color 180ms ease",
        }}>
          {confirmed ? (
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 30, height: 30, borderRadius: "50%", backgroundColor: "#22C55E", display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IconCheck size={16} color="white" stroke={3} />
              </div>
              <span style={{ fontSize: 17, fontWeight: 800, color: "#22C55E", fontFamily: F }}>Order Confirmed!</span>
            </div>
          ) : (
            <span style={{ fontSize: 34, fontWeight: 800, color: TEXT, letterSpacing: "-1.5px", display: "flex", alignItems: "center", fontFamily: F }}>
              ${amount || "0"}
              <span style={{ display: "inline-block", width: 2.5, height: 34, backgroundColor: BLUE, marginLeft: 3, borderRadius: 2, animation: "mf-blink 1s step-end infinite" }} />
            </span>
          )}
        </div>

        {/* ── Keypad ── */}
        <div style={{ display: "flex", flexDirection: "column", gap: 9, marginTop: "auto" }}>
          {/* Rows 1–3: standard 4-column */}
          {([ ["7","8","9","del"], ["4","5","6","C"], ["1","2","3",","] ] as const).map((row, ri) => (
            <div key={ri} style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 9 }}>
              {row.map((k) => (
                <button key={k} onClick={() => press(k)}
                  style={{ ...keyBase, backgroundColor: GRAY, color: TEXT }}
                  onMouseDown={pressDown} onMouseUp={pressUp} onMouseLeave={pressUp}
                >
                  {k === "del" ? <IconBackspace size={20} color={TEXT} /> : k}
                </button>
              ))}
            </div>
          ))}

          {/* Row 4: "0" spans 3 columns left-aligned · "ok" occupies last column */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 9 }}>
            {/* 0 — wide left key, text left-padded */}
            <button
              onClick={() => press("0")}
              style={{ ...keyBase, gridColumn: "1 / 4", backgroundColor: GRAY, color: TEXT, justifyContent: "flex-start", paddingLeft: 26 }}
              onMouseDown={pressDown} onMouseUp={pressUp} onMouseLeave={pressUp}
            >
              0
            </button>
            {/* Enter / OK */}
            <button
              onClick={() => press("ok")}
              style={{ ...keyBase, gridColumn: "4 / 5", backgroundColor: LIME, color: DARK }}
              onMouseDown={pressDown} onMouseUp={pressUp} onMouseLeave={pressUp}
            >
              <IconCornerDownLeft size={20} color={DARK} />
            </button>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes mf-blink {
          0%, 100% { opacity: 1; }
          50%       { opacity: 0; }
        }
      `}</style>
    </Phone>
  )
}

// ─────────────────────────────────────────────────────────────────────────────
// SHOWCASE — 3 phones side-by-side
// alignItems:"stretch" makes all phones adopt the height of the tallest one
// ─────────────────────────────────────────────────────────────────────────────
export default function MobileFinance() {
  const time = useISTTime()

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');
      `}</style>
      <div
        style={{
          display: "flex",
          gap: 64,
          padding: "56px 80px",
          backgroundColor: "#E2E2E2",
          justifyContent: "center",
          alignItems: "stretch",   /* ← all phones become the same height */
          minWidth: "max-content",
          overflow: "auto",
        }}
      >
        <PortfolioScreen   time={time} />
        <InvestmentScreen  time={time} />
        <BuyScreen         time={time} />
      </div>
    </>
  )
}
