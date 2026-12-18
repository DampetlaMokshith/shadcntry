"use client"

// ─────────────────────────────────────────────────────────────────────────────
// MONETRA — Finance Management Landing Page
//
// Sections (top → bottom):
//   1. Navbar          – logo · nav links · CTA
//   2. Hero            – dreamy sky bg, SVG clouds, hot-air balloons, 3D card
//   3. Partner logos   – PayPal · Stripe · Visa · Mastercard · Shopify
//   4. Stats           – 7M+ · 120+ · 180M
//   5. Features cards  – 3 cards with icons
//   6. Social proof    – photo + floating UI badges
//   7. Feature demos   – Smart Analytics · Transfer Money
//   8. Testimonials    – large bg watermark + photo + stars
//   9. Workflow        – 3 steps
//  10. CTA footer hero – clouds + balloons
//  11. Footer          – links + socials
//
// Design tokens:
//   Primary:  #7C3AED (violet-600)
//   Dark:     #0F0A23
//   Lavender: #EDE9FE / #F5F3FF
//   White:    #FAFAFE
// Typography: Plus Jakarta Sans (Google Fonts)
// ─────────────────────────────────────────────────────────────────────────────

import { useState } from "react"
import {
  IconMenu2,
  IconX,
  IconCreditCard,
  IconShoppingCart,
  IconChartBar,
  IconArrowRight,
  IconStar,
  IconStarFilled,
  IconArrowUpRight,
  IconShield,
  IconBuildingBank,
  IconDeviceAnalytics,
  IconBrandLinkedin,
  IconBrandTwitter,
  IconBrandInstagram,
  IconBrandYoutube,
  IconCheck,
  IconChevronRight,
  IconCircleDotted,
} from "@tabler/icons-react"

// ─── Tokens ───────────────────────────────────────────────────────────────────
const V   = "#7C3AED"   // violet primary
const VL  = "#A78BFA"   // violet light
const VD  = "#4C1D95"   // violet dark
const VBG = "#F5F3FF"   // lavender bg
const VBG2 = "#EDE9FE"  // slightly deeper lavender
const DARK = "#0F0A23"  // near-black navy
const F   = "'Plus Jakarta Sans', system-ui, sans-serif"

// ─── SVG: Cloud shape ─────────────────────────────────────────────────────────
function Cloud({
  w = 120, h = 60, opacity = 1, color = "white",
}: { w?: number; h?: number; opacity?: number; color?: string }) {
  return (
    <svg width={w} height={h} viewBox="0 0 120 60" fill="none" aria-hidden style={{ opacity }}>
      <ellipse cx="60" cy="40" rx="55" ry="22" fill={color} />
      <ellipse cx="38" cy="34" rx="25" ry="20" fill={color} />
      <ellipse cx="78" cy="30" rx="30" ry="24" fill={color} />
      <ellipse cx="55" cy="24" rx="22" ry="18" fill={color} />
    </svg>
  )
}

// ─── SVG: Hot air balloon ─────────────────────────────────────────────────────
function Balloon({
  size = 60, color1 = V, color2 = VL, color3 = "#F59E0B",
}: { size?: number; color1?: string; color2?: string; color3?: string }) {
  return (
    <svg width={size} height={size * 1.3} viewBox="0 0 60 78" fill="none" aria-hidden>
      {/* Ropes */}
      <line x1="20" y1="52" x2="24" y2="62" stroke="#AAA" strokeWidth="1" />
      <line x1="40" y1="52" x2="36" y2="62" strokeWidth="1" stroke="#AAA" />
      {/* Basket */}
      <rect x="22" y="62" width="16" height="10" rx="3" fill="#D97706" />
      {/* Balloon body */}
      <ellipse cx="30" cy="28" rx="26" ry="30" fill={color1} />
      {/* Stripe 1 */}
      <path d="M9 20 Q30 8 51 20" stroke={color2} strokeWidth="6" fill="none" strokeLinecap="round" />
      {/* Stripe 2 */}
      <path d="M5 34 Q30 22 55 34" stroke={color3} strokeWidth="5" fill="none" strokeLinecap="round" />
      {/* Highlight */}
      <ellipse cx="20" cy="18" rx="7" ry="10" fill="rgba(255,255,255,0.25)" />
      {/* Top knot */}
      <circle cx="30" cy="2" r="4" fill={VD} />
    </svg>
  )
}

// ─── SVG: Parachute figure ────────────────────────────────────────────────────
function Parachute({ size = 50, color = V }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size * 1.4} viewBox="0 0 50 70" fill="none" aria-hidden>
      {/* Chute */}
      <path d="M5 22 Q25 2 45 22" stroke={color} strokeWidth="2" fill={color} fillOpacity="0.15" />
      <ellipse cx="25" cy="22" rx="20" ry="8" fill={color} fillOpacity="0.3" />
      {/* Strings */}
      <line x1="10" y1="22" x2="22" y2="44" stroke={color} strokeWidth="0.8" />
      <line x1="40" y1="22" x2="28" y2="44" stroke={color} strokeWidth="0.8" />
      <line x1="25" y1="14" x2="25" y2="44" stroke={color} strokeWidth="0.8" />
      {/* Figure */}
      <circle cx="25" cy="50" r="5" fill="#F0BA82" />
      <rect x="20" y="55" width="10" height="12" rx="3" fill="#1E1B4B" />
    </svg>
  )
}

// ─── SVG: 3D Credit card ─────────────────────────────────────────────────────
function CreditCard3D() {
  return (
    <div style={{ position: "relative", width: 280, height: 180 }}>
      {/* Shadow card behind */}
      <div style={{
        position: "absolute", top: 18, left: 18,
        width: 260, height: 160, borderRadius: 20,
        background: "linear-gradient(135deg, #4C1D95 0%, #2E1065 100%)",
        transform: "rotate(6deg)",
        opacity: 0.5,
      }} />
      {/* Main card */}
      <div style={{
        position: "absolute", top: 0, left: 0,
        width: 260, height: 160, borderRadius: 20,
        background: "linear-gradient(135deg, #7C3AED 0%, #5B21B6 40%, #2E1065 100%)",
        boxShadow: "0 24px 60px rgba(124,58,237,0.5), 0 8px 20px rgba(0,0,0,0.3)",
        overflow: "hidden",
        padding: "24px 24px 20px",
        display: "flex", flexDirection: "column", justifyContent: "space-between",
      }}>
        {/* Glossy overlay */}
        <div style={{
          position: "absolute", top: 0, left: 0, right: 0, height: "50%",
          background: "linear-gradient(180deg, rgba(255,255,255,0.15) 0%, rgba(255,255,255,0) 100%)",
          borderRadius: "20px 20px 0 0",
        }} />
        {/* Holographic circles */}
        <div style={{ position: "absolute", right: -20, top: -20, width: 140, height: 140, borderRadius: "50%", background: "radial-gradient(circle, rgba(167,139,250,0.4) 0%, transparent 70%)" }} />
        <div style={{ position: "absolute", right: 20, bottom: -30, width: 100, height: 100, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.5) 0%, transparent 70%)" }} />

        {/* Top row: logo + chip */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", position: "relative" }}>
          <span style={{ color: "white", fontWeight: 800, fontSize: 18, letterSpacing: "-0.5px", fontFamily: F }}>monetra</span>
          {/* EMV chip */}
          <div style={{ width: 34, height: 26, borderRadius: 5, background: "linear-gradient(135deg, #FFD700, #FFA500)", boxShadow: "0 2px 6px rgba(0,0,0,0.4)" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2, padding: "3px 4px" }}>
              {Array.from({ length: 9 }).map((_, i) => <div key={i} style={{ height: 5, background: "rgba(0,0,0,0.3)", borderRadius: 1 }} />)}
            </div>
          </div>
        </div>

        {/* Card number */}
        <div style={{ position: "relative" }}>
          <p style={{ color: "rgba(255,255,255,0.55)", fontSize: 9, letterSpacing: "1px", marginBottom: 6, fontFamily: F }}>CARD NUMBER</p>
          <p style={{ color: "white", fontSize: 16, letterSpacing: "3px", fontWeight: 600, fontFamily: "'Courier New', monospace" }}>
            ••••  ••••  ••••  4291
          </p>
        </div>

        {/* Bottom row */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", position: "relative" }}>
          <div>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 8, letterSpacing: "1px", marginBottom: 3, fontFamily: F }}>CARD HOLDER</p>
            <p style={{ color: "white", fontSize: 12, fontWeight: 600, fontFamily: F }}>Alex Johnson</p>
          </div>
          <div style={{ textAlign: "right" }}>
            <p style={{ color: "rgba(255,255,255,0.5)", fontSize: 8, letterSpacing: "1px", marginBottom: 3, fontFamily: F }}>EXPIRES</p>
            <p style={{ color: "white", fontSize: 12, fontWeight: 600, fontFamily: F }}>09/28</p>
          </div>
          {/* Mastercard circles */}
          <div style={{ display: "flex", position: "relative" }}>
            <div style={{ width: 28, height: 28, borderRadius: "50%", backgroundColor: "#EB001B", opacity: 0.9 }} />
            <div style={{ width: 28, height: 28, borderRadius: "50%", backgroundColor: "#F79E1B", opacity: 0.9, marginLeft: -10 }} />
          </div>
        </div>
      </div>
    </div>
  )
}

// ─── NAVBAR ───────────────────────────────────────────────────────────────────
function Navbar() {
  const [open, setOpen] = useState(false)
  const links = ["Features", "Pricing", "About", "Blog", "Contact"]

  return (
    <nav style={{
      position: "sticky", top: 0, zIndex: 50,
      backgroundColor: "rgba(245,243,255,0.85)",
      backdropFilter: "blur(12px)",
      borderBottom: "1px solid rgba(124,58,237,0.1)",
      fontFamily: F,
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 32px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
        {/* Logo */}
        <a href="#" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none" }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: `linear-gradient(135deg, ${V} 0%, ${VD} 100%)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <IconCreditCard size={18} color="white" stroke={2} />
          </div>
          <span style={{ fontSize: 20, fontWeight: 800, color: DARK, letterSpacing: "-0.5px" }}>monetra</span>
        </a>

        {/* Desktop links */}
        <div style={{ display: "flex", gap: 32, alignItems: "center" }}>
          {links.map(l => (
            <a key={l} href="#" style={{ fontSize: 14, fontWeight: 500, color: "#4B5563", textDecoration: "none", transition: "color 150ms", cursor: "pointer" }}
              onMouseEnter={e => (e.currentTarget.style.color = V)}
              onMouseLeave={e => (e.currentTarget.style.color = "#4B5563")}
            >{l}</a>
          ))}
        </div>

        {/* CTA */}
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <a href="#" style={{ fontSize: 14, fontWeight: 600, color: V, textDecoration: "none" }}>Log in</a>
          <button style={{
            background: `linear-gradient(135deg, ${V} 0%, ${VD} 100%)`,
            color: "white", border: "none", borderRadius: 50,
            padding: "10px 22px", fontSize: 14, fontWeight: 700, cursor: "pointer",
            boxShadow: `0 4px 16px rgba(124,58,237,0.35)`,
            fontFamily: F,
            transition: "transform 120ms ease, box-shadow 120ms ease",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = `0 6px 22px rgba(124,58,237,0.5)` }}
            onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)";    e.currentTarget.style.boxShadow = `0 4px 16px rgba(124,58,237,0.35)` }}
          >
            Get Started →
          </button>
        </div>
      </div>
    </nav>
  )
}

// ─── HERO ─────────────────────────────────────────────────────────────────────
function Hero() {
  return (
    <section style={{
      position: "relative", overflow: "hidden",
      background: "linear-gradient(160deg, #EDE9FE 0%, #F5F3FF 30%, #EFF6FF 65%, #DBEAFE 100%)",
      minHeight: 680,
      fontFamily: F,
    }}>
      {/* ── Sky atmosphere glow ── */}
      <div style={{ position: "absolute", top: -80, left: "50%", transform: "translateX(-50%)", width: 700, height: 400, borderRadius: "50%", background: "radial-gradient(ellipse, rgba(167,139,250,0.25) 0%, transparent 70%)", pointerEvents: "none" }} />

      {/* ── Clouds background layer ── */}
      <div style={{ position: "absolute", top: 20, left: -30, opacity: 0.9, animation: "mfloat 8s ease-in-out infinite" }}><Cloud w={180} h={90} color="white" /></div>
      <div style={{ position: "absolute", top: 60, left: 120, opacity: 0.65, animation: "mfloat 10s ease-in-out infinite 1s" }}><Cloud w={120} h={60} color="white" /></div>
      <div style={{ position: "absolute", top: 10, right: 20, opacity: 0.85, animation: "mfloat 9s ease-in-out infinite 0.5s" }}><Cloud w={200} h={100} color="white" /></div>
      <div style={{ position: "absolute", top: 80, right: 180, opacity: 0.6, animation: "mfloat 11s ease-in-out infinite 2s" }}><Cloud w={140} h={70} color="rgba(200,190,255,0.8)" /></div>
      <div style={{ position: "absolute", bottom: 40, left: 80, opacity: 0.75, animation: "mfloat 7s ease-in-out infinite 0.8s" }}><Cloud w={160} h={80} color="white" /></div>
      <div style={{ position: "absolute", bottom: 20, right: 100, opacity: 0.7 }}><Cloud w={220} h={110} color="white" /></div>
      <div style={{ position: "absolute", top: 160, left: "45%", opacity: 0.5 }}><Cloud w={90} h={45} color="white" /></div>

      {/* ── Hot air balloons ── */}
      <div style={{ position: "absolute", top: 30, right: 280, animation: "mrise 14s ease-in-out infinite" }}>
        <Balloon size={70} color1={V} color2={VL} color3="#F59E0B" />
      </div>
      <div style={{ position: "absolute", top: 80, left: 200, animation: "mrise 18s ease-in-out infinite 3s" }}>
        <Balloon size={45} color1="#EC4899" color2="#F9A8D4" color3="#FDE68A" />
      </div>
      <div style={{ position: "absolute", bottom: 100, right: 60, animation: "mrise 12s ease-in-out infinite 1.5s" }}>
        <Balloon size={38} color1="#059669" color2="#34D399" color3="#FCD34D" />
      </div>

      {/* ── Parachutes ── */}
      <div style={{ position: "absolute", top: 120, right: 430, animation: "mrise 20s ease-in-out infinite 2s" }}>
        <Parachute size={40} color={V} />
      </div>
      <div style={{ position: "absolute", bottom: 160, left: 60, animation: "mrise 16s ease-in-out infinite 5s" }}>
        <Parachute size={30} color="#EC4899" />
      </div>

      {/* ── Content ── */}
      <div style={{ position: "relative", zIndex: 10, maxWidth: 1200, margin: "0 auto", padding: "80px 32px 60px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 48, alignItems: "center" }}>
        {/* Left */}
        <div>
          {/* Badge */}
          <div style={{ display: "inline-flex", alignItems: "center", gap: 8, backgroundColor: "rgba(124,58,237,0.1)", border: `1px solid rgba(124,58,237,0.25)`, borderRadius: 50, padding: "6px 16px", marginBottom: 28 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", backgroundColor: V, animation: "mpulse 2s ease-in-out infinite" }} />
            <span style={{ fontSize: 13, fontWeight: 600, color: V }}>The Future of Finance is Here</span>
          </div>

          <h1 style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.08, color: DARK, marginBottom: 24, letterSpacing: "-2px" }}>
            The Smarter Way<br />
            <span style={{ backgroundImage: `linear-gradient(135deg, ${V} 0%, #A855F7 50%, #EC4899 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              to Manage Money
            </span>
          </h1>

          <p style={{ fontSize: 17, color: "#6B7280", lineHeight: 1.7, marginBottom: 40, maxWidth: 440 }}>
            Monetra gives you full visibility of your finances — track spending, grow savings,
            and move money instantly. All in one beautifully simple app.
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: 14, alignItems: "center", marginBottom: 48 }}>
            <button style={{
              background: `linear-gradient(135deg, ${V} 0%, ${VD} 100%)`,
              color: "white", border: "none", borderRadius: 50,
              padding: "15px 30px", fontSize: 15, fontWeight: 700, cursor: "pointer",
              boxShadow: `0 8px 28px rgba(124,58,237,0.4)`, fontFamily: F,
              display: "flex", alignItems: "center", gap: 8,
              transition: "transform 120ms ease, box-shadow 120ms ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)" }}
              onMouseLeave={e => { e.currentTarget.style.transform = "scale(1)" }}
            >
              Start for Free <IconArrowRight size={16} stroke={2.5} />
            </button>
            <button style={{
              background: "white", color: DARK, border: `2px solid rgba(124,58,237,0.3)`,
              borderRadius: 50, padding: "13px 26px", fontSize: 15, fontWeight: 600, cursor: "pointer",
              fontFamily: F, display: "flex", alignItems: "center", gap: 8,
              transition: "border-color 150ms ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = V }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = "rgba(124,58,237,0.3)" }}
            >
              ▶ Watch Demo
            </button>
          </div>

          {/* Trust row */}
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex" }}>
              {["#F0BA82", "#B5754A", "#E879F9", "#818CF8", "#34D399"].map((c, i) => (
                <div key={i} style={{
                  width: 32, height: 32, borderRadius: "50%", backgroundColor: c,
                  border: "2.5px solid white", marginLeft: i ? -8 : 0,
                  boxShadow: "0 2px 6px rgba(0,0,0,0.15)",
                }} />
              ))}
            </div>
            <div>
              <div style={{ display: "flex", gap: 2, marginBottom: 2 }}>
                {[...Array(5)].map((_, i) => <IconStarFilled key={i} size={13} color="#F59E0B" />)}
              </div>
              <p style={{ fontSize: 12, color: "#6B7280", fontWeight: 500 }}>Loved by 7M+ users worldwide</p>
            </div>
          </div>
        </div>

        {/* Right — card + floating UI elements */}
        <div style={{ position: "relative", display: "flex", justifyContent: "center", alignItems: "center", height: 400 }}>
          {/* Glow blob behind card */}
          <div style={{
            position: "absolute", width: 320, height: 320, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(124,58,237,0.25) 0%, transparent 70%)",
            animation: "mglowpulse 4s ease-in-out infinite",
          }} />

          {/* Credit card (slightly rotated) */}
          <div style={{ transform: "rotate(-4deg) translateY(-10px)", position: "relative", zIndex: 5 }}>
            <CreditCard3D />
          </div>

          {/* Floating: balance widget */}
          <div style={{
            position: "absolute", bottom: 30, left: -20, zIndex: 10,
            backgroundColor: "white", borderRadius: 18, padding: "14px 18px",
            boxShadow: "0 12px 40px rgba(0,0,0,0.12)",
            animation: "mfloat 6s ease-in-out infinite 1s",
          }}>
            <p style={{ fontSize: 10, color: "#9CA3AF", fontWeight: 500, marginBottom: 4, fontFamily: F }}>Total Balance</p>
            <p style={{ fontSize: 22, fontWeight: 800, color: DARK, letterSpacing: "-0.5px", fontFamily: F }}>$52,480.00</p>
            <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 4 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#10B981", fontFamily: F }}>↑ +2.4%</span>
              <span style={{ fontSize: 11, color: "#9CA3AF", fontFamily: F }}>this week</span>
            </div>
          </div>

          {/* Floating: send notification */}
          <div style={{
            position: "absolute", top: 10, right: -10, zIndex: 10,
            backgroundColor: "white", borderRadius: 16, padding: "12px 16px",
            boxShadow: "0 12px 36px rgba(0,0,0,0.10)",
            display: "flex", alignItems: "center", gap: 10,
            animation: "mfloat 7s ease-in-out infinite",
          }}>
            <div style={{ width: 36, height: 36, borderRadius: "50%", backgroundColor: VBG2, display: "flex", alignItems: "center", justifyContent: "center" }}>
              <IconArrowUpRight size={16} color={V} stroke={2.5} />
            </div>
            <div>
              <p style={{ fontSize: 11, fontWeight: 700, color: DARK, fontFamily: F }}>Payment Sent</p>
              <p style={{ fontSize: 10, color: "#9CA3AF", fontFamily: F }}>$240.00 to Sarah</p>
            </div>
          </div>

          {/* Floating: spending badge */}
          <div style={{
            position: "absolute", bottom: 80, right: -30, zIndex: 10,
            backgroundColor: V, borderRadius: 50, padding: "8px 16px",
            boxShadow: `0 8px 24px rgba(124,58,237,0.4)`,
            animation: "mfloat 9s ease-in-out infinite 2s",
          }}>
            <p style={{ fontSize: 12, fontWeight: 700, color: "white", fontFamily: F }}>📈 +18% savings</p>
          </div>
        </div>
      </div>

      {/* ── Keyframe styles ── */}
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap');
        @keyframes mfloat  { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-12px)} }
        @keyframes mrise   { 0%,100%{transform:translateY(0) rotate(0deg)} 50%{transform:translateY(-18px) rotate(3deg)} }
        @keyframes mpulse  { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:0.6;transform:scale(1.3)} }
        @keyframes mglowpulse { 0%,100%{opacity:0.6;transform:scale(1)} 50%{opacity:1;transform:scale(1.1)} }
        @keyframes mslide  { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }
        @keyframes mbar    { from{height:0} to{height:var(--bh)} }
        @keyframes mcount  { from{opacity:0;transform:scale(0.8)} to{opacity:1;transform:scale(1)} }
      `}</style>
    </section>
  )
}

// ─── PARTNER LOGOS ────────────────────────────────────────────────────────────
function Partners() {
  const logos = [
    { name: "PayPal",     color: "#003087" },
    { name: "Stripe",     color: "#635BFF" },
    { name: "Visa",       color: "#1A1F71" },
    { name: "Mastercard", color: "#EB001B" },
    { name: "Shopify",    color: "#96BF48" },
    { name: "Apple Pay",  color: "#000000" },
  ]

  return (
    <section style={{ backgroundColor: "white", padding: "32px 32px", borderBottom: "1px solid #F3F4F6", fontFamily: F }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <p style={{ textAlign: "center", fontSize: 12, fontWeight: 600, color: "#9CA3AF", letterSpacing: "2px", marginBottom: 24, textTransform: "uppercase" }}>
          Trusted & integrated with
        </p>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 48, flexWrap: "wrap" }}>
          {logos.map(({ name, color }) => (
            <div key={name} style={{ display: "flex", alignItems: "center", gap: 8, opacity: 0.55, transition: "opacity 150ms", cursor: "default" }}
              onMouseEnter={e => (e.currentTarget.style.opacity = "1")}
              onMouseLeave={e => (e.currentTarget.style.opacity = "0.55")}
            >
              <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: color }} />
              <span style={{ fontSize: 15, fontWeight: 700, color: "#374151" }}>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── STATS ────────────────────────────────────────────────────────────────────
function Stats() {
  const items = [
    { value: "7M+",  label: "Active Users",       sub: "Growing every day" },
    { value: "120+", label: "Countries Supported", sub: "Global reach" },
    { value: "$180M",label: "Moved Monthly",        sub: "Safely & instantly" },
  ]

  return (
    <section style={{ backgroundColor: "white", padding: "80px 32px", fontFamily: F }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", textAlign: "center" }}>
        <p style={{ fontSize: 13, fontWeight: 700, color: V, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 14 }}>Our Impact</p>
        <h2 style={{ fontSize: 44, fontWeight: 800, color: DARK, letterSpacing: "-1.5px", marginBottom: 56 }}>
          Powering Financial<br />Growth Globally
        </h2>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 2, maxWidth: 800, margin: "0 auto" }}>
          {items.map(({ value, label, sub }, i) => (
            <div key={label} style={{
              padding: "40px 24px",
              borderRight: i < 2 ? "1px solid #F3F4F6" : "none",
            }}>
              <p style={{ fontSize: 52, fontWeight: 800, color: V, letterSpacing: "-2px", marginBottom: 8 }}>{value}</p>
              <p style={{ fontSize: 16, fontWeight: 700, color: DARK, marginBottom: 6 }}>{label}</p>
              <p style={{ fontSize: 13, color: "#9CA3AF" }}>{sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── FEATURE CARDS ────────────────────────────────────────────────────────────
function FeatureCards() {
  const cards = [
    {
      icon: <IconShoppingCart size={28} color={V} />,
      title: "Smart Spending",
      desc: "Automatically categorize every purchase and see exactly where your money goes with AI-powered insights.",
      bg: VBG,
      cta: "Explore Spending →",
    },
    {
      icon: <IconShield size={28} color={V} />,
      title: "Credit Score Guard",
      desc: "Monitor your credit score in real time. Get alerts and tips to improve your financial health score.",
      bg: VBG,
      cta: "Check My Score →",
    },
    {
      icon: <IconDeviceAnalytics size={28} color={V} />,
      title: "Money Analytics",
      desc: "Beautiful dashboards that show your net worth, cash flow trends, and investment performance at a glance.",
      bg: VBG,
      cta: "View Analytics →",
    },
  ]

  return (
    <section style={{ backgroundColor: "white", padding: "0 32px 80px", fontFamily: F }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: V, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 14 }}>Features</p>
          <h2 style={{ fontSize: 44, fontWeight: 800, color: DARK, letterSpacing: "-1.5px" }}>
            Designed Around Your<br />Financial Journey
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {cards.map(({ icon, title, desc, bg, cta }) => (
            <div key={title}
              style={{
                backgroundColor: bg, borderRadius: 24, padding: "32px 28px",
                border: "1px solid rgba(124,58,237,0.1)",
                transition: "transform 200ms ease, box-shadow 200ms ease",
                cursor: "pointer",
              }}
              onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-6px)"; e.currentTarget.style.boxShadow = "0 20px 50px rgba(124,58,237,0.15)" }}
              onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none" }}
            >
              <div style={{ width: 56, height: 56, borderRadius: 16, backgroundColor: "white", display: "flex", alignItems: "center", justifyContent: "center", marginBottom: 24, boxShadow: "0 4px 16px rgba(124,58,237,0.15)" }}>
                {icon}
              </div>
              <h3 style={{ fontSize: 20, fontWeight: 700, color: DARK, marginBottom: 12 }}>{title}</h3>
              <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.7, marginBottom: 24 }}>{desc}</p>
              <a href="#" style={{ fontSize: 14, fontWeight: 700, color: V, textDecoration: "none", display: "flex", alignItems: "center", gap: 6 }}>
                {cta}
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── SOCIAL PROOF ─────────────────────────────────────────────────────────────
function SocialProof() {
  return (
    <section style={{
      background: `linear-gradient(135deg, ${VBG2} 0%, #F5F3FF 100%)`,
      padding: "80px 32px", fontFamily: F, overflow: "hidden",
    }}>
      <div style={{ maxWidth: 1200, margin: "0 auto", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 64, alignItems: "center" }}>
        {/* Left text */}
        <div>
          <p style={{ fontSize: 13, fontWeight: 700, color: V, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 14 }}>Community</p>
          <h2 style={{ fontSize: 44, fontWeight: 800, color: DARK, letterSpacing: "-1.5px", lineHeight: 1.12, marginBottom: 28 }}>
            Join 15 Million+ Users<br />Building a Smarter<br />Financial Future
          </h2>
          <p style={{ fontSize: 16, color: "#6B7280", lineHeight: 1.7, marginBottom: 36 }}>
            From first-time budgeters to seasoned investors, Monetra adapts to every
            financial goal — so you always feel in control.
          </p>

          {/* Feature list */}
          {["Zero hidden fees, ever", "Bank-grade 256-bit encryption", "Instant card freeze if lost", "Live 24/7 support team"].map(f => (
            <div key={f} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
              <div style={{ width: 22, height: 22, borderRadius: "50%", backgroundColor: V, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <IconCheck size={12} color="white" stroke={3} />
              </div>
              <span style={{ fontSize: 14, fontWeight: 600, color: "#374151" }}>{f}</span>
            </div>
          ))}

          <button style={{
            marginTop: 32, background: `linear-gradient(135deg, ${V} 0%, ${VD} 100%)`,
            color: "white", border: "none", borderRadius: 50,
            padding: "14px 28px", fontSize: 15, fontWeight: 700, cursor: "pointer",
            boxShadow: `0 8px 24px rgba(124,58,237,0.4)`, fontFamily: F,
          }}>
            Join Free Today
          </button>
        </div>

        {/* Right: person + floating badges */}
        <div style={{ position: "relative", height: 480, display: "flex", alignItems: "center", justifyContent: "center" }}>
          {/* Person illustration placeholder — glowing circle bg */}
          <div style={{
            width: 320, height: 380,
            borderRadius: 32,
            background: "linear-gradient(160deg, rgba(124,58,237,0.2) 0%, rgba(167,139,250,0.3) 100%)",
            display: "flex", alignItems: "flex-end", justifyContent: "center",
            overflow: "hidden",
            boxShadow: "0 24px 60px rgba(124,58,237,0.2)",
          }}>
            {/* Stylised person silhouette using CSS */}
            <svg width="220" height="320" viewBox="0 0 220 320" fill="none" aria-hidden>
              {/* Body */}
              <ellipse cx="110" cy="280" rx="80" ry="60" fill={VD} opacity="0.9" />
              <rect x="70" y="180" width="80" height="120" rx="20" fill={VD} opacity="0.9" />
              {/* Head */}
              <circle cx="110" cy="150" r="55" fill="#F0BA82" />
              {/* Hair */}
              <path d="M55 140 Q50 80 110 70 Q170 80 165 140" fill="#1A0A00" />
              <ellipse cx="110" cy="78" rx="40" ry="18" fill="#1A0A00" />
              {/* Smile */}
              <path d="M92 158 Q110 172 128 158" stroke="#D97706" strokeWidth="3" strokeLinecap="round" fill="none" />
              {/* Eyes */}
              <circle cx="95" cy="146" r="5" fill="#1A0A00" />
              <circle cx="125" cy="146" r="5" fill="#1A0A00" />
              <circle cx="97" cy="144" r="2" fill="white" />
              <circle cx="127" cy="144" r="2" fill="white" />
            </svg>
          </div>

          {/* Floating badge: emoji reactions */}
          <div style={{
            position: "absolute", top: 30, right: -10,
            backgroundColor: "white", borderRadius: 50, padding: "10px 18px",
            boxShadow: "0 8px 28px rgba(0,0,0,0.12)",
            fontSize: 20, display: "flex", gap: 6,
            animation: "mfloat 7s ease-in-out infinite",
          }}>
            💰 🎯 🚀
          </div>

          {/* Floating badge: savings milestone */}
          <div style={{
            position: "absolute", bottom: 60, right: -20,
            backgroundColor: V, borderRadius: 16, padding: "14px 18px",
            boxShadow: `0 10px 30px rgba(124,58,237,0.4)`,
            animation: "mfloat 9s ease-in-out infinite 1.5s",
          }}>
            <p style={{ fontSize: 11, color: "rgba(255,255,255,0.7)", fontWeight: 500, marginBottom: 4, fontFamily: F }}>Goal reached 🎉</p>
            <p style={{ fontSize: 20, fontWeight: 800, color: "white", fontFamily: F }}>$10,000 saved!</p>
          </div>

          {/* Floating badge: user count */}
          <div style={{
            position: "absolute", top: 110, left: -30,
            backgroundColor: "white", borderRadius: 16, padding: "12px 16px",
            boxShadow: "0 8px 24px rgba(0,0,0,0.10)",
            animation: "mfloat 8s ease-in-out infinite 3s",
          }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ display: "flex" }}>
                {["#F0BA82", "#B5754A", "#818CF8"].map((c, i) => (
                  <div key={i} style={{ width: 24, height: 24, borderRadius: "50%", backgroundColor: c, border: "2px solid white", marginLeft: i ? -6 : 0 }} />
                ))}
              </div>
              <div>
                <p style={{ fontSize: 12, fontWeight: 700, color: DARK, fontFamily: F }}>+2,400 joined</p>
                <p style={{ fontSize: 10, color: "#9CA3AF", fontFamily: F }}>this week</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── FEATURE DEMOS ────────────────────────────────────────────────────────────
function FeatureDemos() {
  const [hoveredBar, setHoveredBar] = useState<number | null>(null)
  const bars = [40, 65, 50, 80, 55, 95, 72]
  const months = ["Jan","Feb","Mar","Apr","May","Jun","Jul"]

  return (
    <section style={{ backgroundColor: "white", padding: "80px 32px", fontFamily: F }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: V, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 14 }}>Product</p>
          <h2 style={{ fontSize: 44, fontWeight: 800, color: DARK, letterSpacing: "-1.5px" }}>
            Explore Features Designed to<br />Simplify Your Finances
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 24 }}>
          {/* Smart Analytics */}
          <div style={{ backgroundColor: VBG, borderRadius: 28, padding: "36px", border: "1px solid rgba(124,58,237,0.1)" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8 }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: V, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IconDeviceAnalytics size={22} color="white" />
              </div>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: DARK }}>Smart Analytics</h3>
                <p style={{ fontSize: 12, color: "#9CA3AF" }}>Real-time spending insights</p>
              </div>
            </div>

            {/* Balance display */}
            <div style={{ backgroundColor: "white", borderRadius: 20, padding: "24px", marginBottom: 20, boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
              <p style={{ fontSize: 12, color: "#9CA3AF", marginBottom: 6 }}>Current Balance</p>
              <p style={{ fontSize: 36, fontWeight: 800, color: DARK, letterSpacing: "-1px", marginBottom: 4 }}>$1,400.50</p>
              <span style={{ fontSize: 12, fontWeight: 600, color: "#10B981" }}>↑ +8.2% from last month</span>
            </div>

            {/* Interactive bar chart */}
            <div style={{ backgroundColor: "white", borderRadius: 20, padding: "20px", boxShadow: "0 4px 20px rgba(0,0,0,0.06)" }}>
              <p style={{ fontSize: 13, fontWeight: 700, color: DARK, marginBottom: 16 }}>Spending Overview</p>
              <div style={{ display: "flex", gap: 8, height: 100, alignItems: "flex-end", marginBottom: 8 }}>
                {bars.map((pct, i) => (
                  <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer" }}
                    onMouseEnter={() => setHoveredBar(i)}
                    onMouseLeave={() => setHoveredBar(null)}
                  >
                    {hoveredBar === i && (
                      <span style={{ fontSize: 9, fontWeight: 700, color: V, whiteSpace: "nowrap" }}>${pct * 12}</span>
                    )}
                    <div style={{
                      width: "100%", height: `${pct}%`,
                      borderRadius: "6px 6px 2px 2px",
                      backgroundColor: hoveredBar === i ? V : i === 5 ? V : "#E0D9FF",
                      transition: "background-color 100ms ease",
                    }} />
                    <span style={{ fontSize: 8, color: "#9CA3AF" }}>{months[i]}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Transfer Money */}
          <div style={{ backgroundColor: DARK, borderRadius: 28, padding: "36px", position: "relative", overflow: "hidden" }}>
            {/* bg glow */}
            <div style={{ position: "absolute", top: -40, right: -40, width: 200, height: 200, borderRadius: "50%", background: "radial-gradient(circle, rgba(124,58,237,0.4) 0%, transparent 70%)", pointerEvents: "none" }} />

            <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 8, position: "relative" }}>
              <div style={{ width: 44, height: 44, borderRadius: 14, backgroundColor: V, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IconBuildingBank size={22} color="white" />
              </div>
              <div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: "white" }}>Transfer Money</h3>
                <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)" }}>Fast & fee-free transfers</p>
              </div>
            </div>

            {/* Send form UI */}
            <div style={{ position: "relative", backgroundColor: "rgba(255,255,255,0.07)", borderRadius: 20, padding: "24px", marginBottom: 16 }}>
              <p style={{ fontSize: 12, color: "rgba(255,255,255,0.5)", marginBottom: 8 }}>Send to</p>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                {[{ name: "Sarah M.", color: "#F0BA82" }, { name: "James K.", color: "#818CF8" }, { name: "Priya S.", color: "#34D399" }].map(({ name, color }) => (
                  <div key={name} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 6, cursor: "pointer" }}>
                    <div style={{ width: 44, height: 44, borderRadius: "50%", backgroundColor: color, border: "2px solid rgba(255,255,255,0.2)", boxShadow: "0 4px 12px rgba(0,0,0,0.3)" }} />
                    <span style={{ fontSize: 10, color: "rgba(255,255,255,0.6)", fontWeight: 500 }}>{name.split(" ")[0]}</span>
                  </div>
                ))}
                <div style={{ width: 44, height: 44, borderRadius: "50%", border: "2px dashed rgba(255,255,255,0.2)", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
                  <span style={{ color: "rgba(255,255,255,0.5)", fontSize: 20, lineHeight: 1 }}>+</span>
                </div>
              </div>
              <p style={{ fontSize: 11, color: "rgba(255,255,255,0.4)", marginBottom: 6 }}>Amount</p>
              <p style={{ fontSize: 38, fontWeight: 800, color: "white", letterSpacing: "-1px" }}>$240.00</p>
            </div>

            <button style={{
              width: "100%", backgroundColor: V, color: "white", border: "none",
              borderRadius: 16, padding: "16px", fontSize: 15, fontWeight: 700, cursor: "pointer",
              fontFamily: F, boxShadow: `0 8px 24px rgba(124,58,237,0.5)`,
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            }}>
              Send Now <IconArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

// ─── TESTIMONIALS ─────────────────────────────────────────────────────────────
function Testimonials() {
  const reviews = [
    { name: "Alex Johnson", role: "Freelance Designer", stars: 5, text: "Monetra completely changed how I manage my business finances. The analytics dashboard is stunning and incredibly useful. I save hours every month." },
    { name: "Priya Sharma",  role: "Product Manager",   stars: 5, text: "The auto-categorization is almost magical. I no longer dread budgeting — Monetra makes it feel like a game. My savings have gone up 40% in 3 months." },
    { name: "Marcus Webb",   role: "Startup Founder",   stars: 5, text: "Instant transfers, zero fees, and the best UX I've ever seen in a finance app. We use Monetra for all our team payments. Absolute game changer." },
  ]

  return (
    <section style={{ backgroundColor: "#FAFAFE", padding: "80px 32px", fontFamily: F, position: "relative", overflow: "hidden" }}>
      {/* Large bg watermark */}
      <div style={{
        position: "absolute", bottom: -30, left: "50%", transform: "translateX(-50%)",
        fontSize: 130, fontWeight: 900, color: "rgba(124,58,237,0.05)",
        whiteSpace: "nowrap", letterSpacing: "-4px", pointerEvents: "none",
        userSelect: "none",
      }}>
        TESTIMONIAL
      </div>

      <div style={{ maxWidth: 1200, margin: "0 auto", position: "relative" }}>
        <div style={{ textAlign: "center", marginBottom: 56 }}>
          <p style={{ fontSize: 13, fontWeight: 700, color: V, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 14 }}>Reviews</p>
          <h2 style={{ fontSize: 44, fontWeight: 800, color: DARK, letterSpacing: "-1.5px" }}>
            Trusted By Millions Of<br />Users Globally
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 24 }}>
          {reviews.map(({ name, role, stars, text }, idx) => (
            <div key={name} style={{
              backgroundColor: "white", borderRadius: 24, padding: "28px",
              border: "1px solid #F3F4F6",
              boxShadow: idx === 1 ? `0 20px 50px rgba(124,58,237,0.12)` : "0 4px 16px rgba(0,0,0,0.05)",
              transform: idx === 1 ? "scale(1.03)" : "scale(1)",
              transition: "transform 200ms ease, box-shadow 200ms ease",
            }}
              onMouseEnter={e => { e.currentTarget.style.transform = "scale(1.04)"; e.currentTarget.style.boxShadow = `0 24px 60px rgba(124,58,237,0.18)` }}
              onMouseLeave={e => { e.currentTarget.style.transform = idx === 1 ? "scale(1.03)" : "scale(1)"; e.currentTarget.style.boxShadow = idx === 1 ? `0 20px 50px rgba(124,58,237,0.12)` : "0 4px 16px rgba(0,0,0,0.05)" }}
            >
              {/* Stars */}
              <div style={{ display: "flex", gap: 3, marginBottom: 16 }}>
                {[...Array(stars)].map((_, i) => <IconStarFilled key={i} size={15} color="#F59E0B" />)}
              </div>
              {/* Text */}
              <p style={{ fontSize: 14, color: "#374151", lineHeight: 1.7, marginBottom: 24 }}>&ldquo;{text}&rdquo;</p>
              {/* Author */}
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <div style={{
                  width: 44, height: 44, borderRadius: "50%",
                  background: `linear-gradient(135deg, ${V} 0%, ${VL} 100%)`,
                  display: "flex", alignItems: "center", justifyContent: "center",
                  color: "white", fontWeight: 700, fontSize: 16, fontFamily: F,
                }}>
                  {name[0]}
                </div>
                <div>
                  <p style={{ fontSize: 14, fontWeight: 700, color: DARK }}>{name}</p>
                  <p style={{ fontSize: 12, color: "#9CA3AF" }}>{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── WORKFLOW ─────────────────────────────────────────────────────────────────
function Workflow() {
  const steps = [
    { n: "01", title: "Create Your Account",    desc: "Sign up in 2 minutes — no credit card required. Verify your identity securely and you're good to go.", icon: <IconCircleDotted size={24} color={V} /> },
    { n: "02", title: "Connect Your Bank",       desc: "Link any bank or card with one click. We use bank-level encryption to keep your data completely safe.",   icon: <IconBuildingBank    size={24} color={V} /> },
    { n: "03", title: "Start Smart Spending",    desc: "Set budgets, track goals, transfer money instantly. Monetra learns your habits and helps you do more.", icon: <IconChartBar         size={24} color={V} /> },
  ]

  return (
    <section style={{ backgroundColor: "white", padding: "80px 32px", fontFamily: F }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Big bg text */}
        <div style={{ textAlign: "center", position: "relative", marginBottom: 56 }}>
          <div style={{
            position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)",
            fontSize: 100, fontWeight: 900, color: "rgba(124,58,237,0.05)",
            whiteSpace: "nowrap", letterSpacing: "-4px", pointerEvents: "none",
            userSelect: "none",
          }}>
            MONETRA
          </div>
          <p style={{ fontSize: 13, fontWeight: 700, color: V, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 14, position: "relative" }}>How It Works</p>
          <h2 style={{ fontSize: 44, fontWeight: 800, color: DARK, letterSpacing: "-1.5px", position: "relative" }}>
            Monetra Smart Spending<br />Workflows
          </h2>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 32 }}>
          {steps.map(({ n, title, desc, icon }, idx) => (
            <div key={n} style={{ position: "relative" }}>
              {/* Connector line */}
              {idx < 2 && (
                <div style={{ position: "absolute", top: 28, left: "calc(100% + 8px)", width: "calc(100% - 16px)", height: 2, background: `linear-gradient(90deg, ${VL}, transparent)`, pointerEvents: "none" }} />
              )}
              <div style={{
                backgroundColor: VBG, borderRadius: 24, padding: "32px 28px",
                border: "1px solid rgba(124,58,237,0.1)",
                transition: "transform 200ms ease, box-shadow 200ms ease",
              }}
                onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = "0 16px 40px rgba(124,58,237,0.15)" }}
                onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none" }}
              >
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 20 }}>
                  <div style={{ width: 52, height: 52, borderRadius: 16, backgroundColor: "white", display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(124,58,237,0.15)" }}>
                    {icon}
                  </div>
                  <span style={{ fontSize: 40, fontWeight: 900, color: "rgba(124,58,237,0.12)", letterSpacing: "-2px", lineHeight: 1 }}>{n}</span>
                </div>
                <h3 style={{ fontSize: 18, fontWeight: 700, color: DARK, marginBottom: 10 }}>{title}</h3>
                <p style={{ fontSize: 14, color: "#6B7280", lineHeight: 1.7 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// ─── CTA FOOTER HERO ─────────────────────────────────────────────────────────
function CTASection() {
  return (
    <section style={{
      position: "relative", overflow: "hidden",
      background: "linear-gradient(160deg, #DBEAFE 0%, #EDE9FE 40%, #F5F3FF 70%, #EEF2FF 100%)",
      padding: "100px 32px 80px",
      fontFamily: F,
    }}>
      {/* Clouds */}
      <div style={{ position: "absolute", top: 10, left: -20, opacity: 0.9 }}><Cloud w={200} h={100} /></div>
      <div style={{ position: "absolute", top: 40, left: 150, opacity: 0.6 }}><Cloud w={140} h={70} /></div>
      <div style={{ position: "absolute", top: 0, right: 0, opacity: 0.9 }}><Cloud w={220} h={110} /></div>
      <div style={{ position: "absolute", top: 60, right: 200, opacity: 0.55 }}><Cloud w={120} h={60} color="rgba(200,190,255,0.7)" /></div>
      <div style={{ position: "absolute", bottom: 20, left: 60, opacity: 0.7 }}><Cloud w={180} h={90} /></div>
      <div style={{ position: "absolute", bottom: 0, right: 80, opacity: 0.8 }}><Cloud w={260} h={130} /></div>

      {/* Balloons */}
      <div style={{ position: "absolute", top: 20, right: 320, animation: "mrise 14s ease-in-out infinite" }}>
        <Balloon size={65} color1={V} color2={VL} color3="#F59E0B" />
      </div>
      <div style={{ position: "absolute", top: 50, left: 240, animation: "mrise 18s ease-in-out infinite 4s" }}>
        <Balloon size={42} color1="#EC4899" color2="#F9A8D4" color3="#FDE68A" />
      </div>
      <div style={{ position: "absolute", bottom: 80, right: 100, animation: "mrise 12s ease-in-out infinite 2s" }}>
        <Balloon size={35} color1="#059669" color2="#34D399" color3="#FCD34D" />
      </div>
      <div style={{ position: "absolute", bottom: 120, left: 80, animation: "mrise 16s ease-in-out infinite 1s" }}>
        <Balloon size={30} color1="#F59E0B" color2="#FDE68A" color3="#A78BFA" />
      </div>

      {/* Parachutes */}
      <div style={{ position: "absolute", top: 80, left: 350, animation: "mrise 20s ease-in-out infinite" }}>
        <Parachute size={44} color={V} />
      </div>
      <div style={{ position: "absolute", bottom: 150, right: 300, animation: "mrise 17s ease-in-out infinite 3s" }}>
        <Parachute size={32} color="#EC4899" />
      </div>

      {/* Content */}
      <div style={{ position: "relative", zIndex: 10, textAlign: "center", maxWidth: 680, margin: "0 auto" }}>
        <p style={{ fontSize: 13, fontWeight: 700, color: V, letterSpacing: "2px", textTransform: "uppercase", marginBottom: 18 }}>Get Started</p>
        <h2 style={{ fontSize: 56, fontWeight: 800, color: DARK, letterSpacing: "-2px", lineHeight: 1.08, marginBottom: 24 }}>
          Your Future Begins<br />
          <span style={{ backgroundImage: `linear-gradient(135deg, ${V} 0%, #A855F7 50%, #EC4899 100%)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            with Smarter Finance
          </span>
        </h2>
        <p style={{ fontSize: 17, color: "#6B7280", lineHeight: 1.7, marginBottom: 40 }}>
          Join millions building wealth with Monetra. No fees. No hidden charges. Just smarter money, every day.
        </p>
        <div style={{ display: "flex", gap: 14, justifyContent: "center", alignItems: "center" }}>
          <button style={{
            background: `linear-gradient(135deg, ${V} 0%, ${VD} 100%)`,
            color: "white", border: "none", borderRadius: 50,
            padding: "17px 36px", fontSize: 16, fontWeight: 700, cursor: "pointer",
            boxShadow: `0 10px 32px rgba(124,58,237,0.45)`,
            fontFamily: F, display: "flex", alignItems: "center", gap: 8,
            transition: "transform 120ms ease",
          }}
            onMouseEnter={e => (e.currentTarget.style.transform = "scale(1.04)")}
            onMouseLeave={e => (e.currentTarget.style.transform = "scale(1)")}
          >
            Start for Free <IconArrowRight size={18} />
          </button>
        </div>
        <p style={{ marginTop: 20, fontSize: 13, color: "#9CA3AF" }}>No credit card required · Cancel anytime</p>
      </div>
    </section>
  )
}

// ─── FOOTER ───────────────────────────────────────────────────────────────────
function Footer() {
  const cols = [
    { title: "Product",   links: ["Features", "Pricing", "Security", "Roadmap"] },
    { title: "Company",   links: ["About Us", "Blog", "Careers", "Press Kit"]  },
    { title: "Resources", links: ["Docs", "API", "Community", "Status"]         },
    { title: "Legal",     links: ["Privacy", "Terms", "Cookies", "Compliance"]  },
  ]

  return (
    <footer style={{ backgroundColor: DARK, padding: "64px 32px 32px", fontFamily: F }}>
      <div style={{ maxWidth: 1200, margin: "0 auto" }}>
        {/* Top grid */}
        <div style={{ display: "grid", gridTemplateColumns: "2fr 1fr 1fr 1fr 1fr", gap: 40, marginBottom: 56 }}>
          {/* Brand */}
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
              <div style={{ width: 34, height: 34, borderRadius: 10, background: `linear-gradient(135deg, ${V} 0%, ${VD} 100%)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <IconCreditCard size={18} color="white" />
              </div>
              <span style={{ fontSize: 20, fontWeight: 800, color: "white" }}>monetra</span>
            </div>
            <p style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", lineHeight: 1.7, maxWidth: 240, marginBottom: 28 }}>
              The smarter way to manage, grow, and move your money. Built for the modern generation.
            </p>
            {/* Socials */}
            <div style={{ display: "flex", gap: 12 }}>
              {[
                { Icon: IconBrandTwitter,   label: "Twitter"   },
                { Icon: IconBrandLinkedin,  label: "LinkedIn"  },
                { Icon: IconBrandInstagram, label: "Instagram" },
                { Icon: IconBrandYoutube,   label: "YouTube"   },
              ].map(({ Icon, label }) => (
                <button key={label} aria-label={label} style={{
                  width: 38, height: 38, borderRadius: 10,
                  backgroundColor: "rgba(255,255,255,0.08)",
                  border: "1px solid rgba(255,255,255,0.1)",
                  display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer",
                  transition: "background-color 150ms ease",
                }}
                  onMouseEnter={e => (e.currentTarget.style.backgroundColor = V)}
                  onMouseLeave={e => (e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.08)")}
                >
                  <Icon size={17} color="rgba(255,255,255,0.7)" />
                </button>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map(({ title, links }) => (
            <div key={title}>
              <p style={{ fontSize: 13, fontWeight: 700, color: "rgba(255,255,255,0.9)", marginBottom: 20, letterSpacing: "0.5px" }}>{title}</p>
              {links.map(link => (
                <a key={link} href="#" style={{ display: "block", fontSize: 13, color: "rgba(255,255,255,0.45)", textDecoration: "none", marginBottom: 12, transition: "color 150ms" }}
                  onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.9)")}
                  onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.45)")}
                >
                  {link}
                </a>
              ))}
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", paddingTop: 28, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <p style={{ fontSize: 13, color: "rgba(255,255,255,0.35)" }}>© 2025 Monetra, Inc. All rights reserved.</p>
          <div style={{ display: "flex", gap: 24 }}>
            {["Privacy Policy", "Terms of Service", "Cookie Settings"].map(t => (
              <a key={t} href="#" style={{ fontSize: 13, color: "rgba(255,255,255,0.35)", textDecoration: "none", transition: "color 150ms" }}
                onMouseEnter={e => (e.currentTarget.style.color = "rgba(255,255,255,0.7)")}
                onMouseLeave={e => (e.currentTarget.style.color = "rgba(255,255,255,0.35)")}
              >{t}</a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

// ─── ROOT EXPORT ──────────────────────────────────────────────────────────────
export default function MonEtra() {
  return (
    <div style={{ fontFamily: F }}>
      <Navbar />
      <Hero />
      <Partners />
      <Stats />
      <FeatureCards />
      <SocialProof />
      <FeatureDemos />
      <Testimonials />
      <Workflow />
      <CTASection />
      <Footer />
    </div>
  )
}
