"use client"

// ─────────────────────────────────────────────────────────────────────────────
// CLAY LOGIN — Claymorphism & Flat-Clean Minimal Login UI
//
// Faithfully replicates the SurveySparrow-style reference:
//   • Sky-blue → off-white diagonal gradient background
//   • 3 precisely-placed 3D white clouds (large TL, small TR, medium BR)
//   • Cute chubby bird mascot peeking from left edge of card:
//       – Creamy beige round body, tiny crest feathers on head
//       – Wire-frame circular glasses, large round dark eyes
//       – Tiny orange triangular beak, red bow-tie
//       – One arm/wing gripping a thin wooden stick/perch
//       – Right half of body visible, left half hidden behind card
//   • White card: logo, "Welcome back!", email, Continue (teal), OR, Google, Apple, sign-up
//   • Fully interactive: validation, error shake, loading spinner, success state
//   • Mobile-responsive + accessible
// ─────────────────────────────────────────────────────────────────────────────

import { useState, useCallback, useId } from "react"

// ─── Design tokens ────────────────────────────────────────────────────────────
const TEAL      = "#1C9E90"
const TEAL_HOV  = "#14837A"
const INK       = "#1A1A2E"
const INK_MID   = "#6B7280"
const INK_LIGHT = "#9CA3AF"
const BORDER    = "#E5E7EB"
const FOCUS_RNG = "0 0 0 3px rgba(28,158,144,0.18)"
const F = "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif"

// ─── Realistic 3D Puffy Cloud SVG ─────────────────────────────────────────────
// Each cloud is pure-white spherical puffs with per-puff radial gradients,
// soft blue-grey undersides and a feathered drop shadow — matches the 3D render.
function Cloud3D({ width = 220, id = "a" }: { width?: number; id?: string }) {
  const gid = `cg-${id}`
  const sid = `cs-${id}`
  return (
    <svg
      viewBox="0 0 440 260"
      width={width}
      height={width * (260 / 440)}
      aria-hidden
      overflow="visible"
      style={{ display: "block" }}
    >
      <defs>
        {/* Per-puff radial — bright white top, soft grey-blue underside */}
        <radialGradient id={`${gid}-p1`} cx="38%" cy="28%" r="62%">
          <stop offset="0%"   stopColor="#FFFFFF" />
          <stop offset="72%"  stopColor="#F4F8FC" />
          <stop offset="100%" stopColor="#DCE9F4" />
        </radialGradient>
        <radialGradient id={`${gid}-p2`} cx="42%" cy="25%" r="58%">
          <stop offset="0%"   stopColor="#FFFFFF" />
          <stop offset="68%"  stopColor="#F2F7FB" />
          <stop offset="100%" stopColor="#D8E6F2" />
        </radialGradient>
        <radialGradient id={`${gid}-p3`} cx="40%" cy="30%" r="60%">
          <stop offset="0%"   stopColor="#FFFFFF" />
          <stop offset="70%"  stopColor="#F5F9FC" />
          <stop offset="100%" stopColor="#DAE8F3" />
        </radialGradient>
        <radialGradient id={`${gid}-p4`} cx="45%" cy="22%" r="55%">
          <stop offset="0%"   stopColor="#FFFFFF" />
          <stop offset="65%"  stopColor="#F6FAFE" />
          <stop offset="100%" stopColor="#DDEAF5" />
        </radialGradient>
        <radialGradient id={`${gid}-p5`} cx="35%" cy="30%" r="65%">
          <stop offset="0%"   stopColor="#FFFFFF" />
          <stop offset="75%"  stopColor="#F3F8FC" />
          <stop offset="100%" stopColor="#D6E5F1" />
        </radialGradient>
        {/* Underside fill (flat base connecting all puffs) */}
        <linearGradient id={`${gid}-base`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor="#E8F1F8" />
          <stop offset="100%" stopColor="#D4E4EF" />
        </linearGradient>
        {/* Ambient shadow under cloud */}
        <radialGradient id={sid} cx="50%" cy="50%" r="50%">
          <stop offset="0%"   stopColor="rgba(140,180,210,0.22)" />
          <stop offset="100%" stopColor="rgba(140,180,210,0)" />
        </radialGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="220" cy="252" rx="165" ry="10" fill={`url(#${sid})`} />

      {/* ── Underside base (flat bottom connecting puffs) ── */}
      <path
        d="M72 190 Q130 218 220 215 Q310 218 368 190 L368 200 Q310 232 220 230 Q130 232 72 200 Z"
        fill={`url(#${gid}-base)`}
      />

      {/* ── Puff 1 (far left, smaller) ── */}
      <circle cx="88"  cy="166" r="62"  fill={`url(#${gid}-p5)`} />
      {/* ── Puff 2 (centre-left, tallest) ── */}
      <circle cx="168" cy="132" r="90"  fill={`url(#${gid}-p1)`} />
      {/* ── Puff 3 (centre, main peak) ── */}
      <circle cx="252" cy="128" r="96"  fill={`url(#${gid}-p2)`} />
      {/* ── Puff 4 (right) ── */}
      <circle cx="340" cy="158" r="72"  fill={`url(#${gid}-p3)`} />
      {/* ── Small puff front-right ── */}
      <circle cx="390" cy="178" r="48"  fill={`url(#${gid}-p4)`} />
      {/* ── Small puff front-left ── */}
      <circle cx="50"  cy="184" r="44"  fill={`url(#${gid}-p5)`} />

      {/* Fill gap at base (connect bottom edges smoothly) */}
      <path
        d="M72 190 Q100 210 168 206 Q220 210 252 205 Q310 210 368 190
           Q368 200 310 220 Q252 228 168 224 Q100 228 72 200 Z"
        fill="#EAF2F9"
      />

      {/* ── Specular highlights (top of each main puff) ── */}
      <ellipse cx="158" cy="100" rx="32" ry="14" fill="rgba(255,255,255,0.60)" />
      <ellipse cx="245" cy="94"  rx="36" ry="16" fill="rgba(255,255,255,0.55)" />
      <ellipse cx="82"  cy="150" rx="18" ry="8"  fill="rgba(255,255,255,0.45)" />
      <ellipse cx="338" cy="136" rx="22" ry="10" fill="rgba(255,255,255,0.40)" />
    </svg>
  )
}

// ─── Chubby Bird Mascot ────────────────────────────────────────────────────────
// Matches reference: cream/beige round body, crest, round wire-frame glasses,
// big dark eyes, small orange beak, red bow-tie, stick perch.
// Only the RIGHT half is visible (left half is behind the card).
function BirdMascot({ height = 300 }: { height?: number }) {
  const w = height * 0.72
  return (
    <svg
      viewBox="0 0 260 420"
      width={w}
      height={height}
      aria-hidden
      overflow="visible"
      style={{ display: "block" }}
    >
      <defs>
        {/* Body gradient — warm creamy beige, brighter at top */}
        <radialGradient id="bm-body" cx="48%" cy="35%" r="58%">
          <stop offset="0%"   stopColor="#F8F0DC" />
          <stop offset="55%"  stopColor="#EDE0C4" />
          <stop offset="100%" stopColor="#D9C9A0" />
        </radialGradient>
        {/* Belly gradient — lighter warm cream */}
        <radialGradient id="bm-belly" cx="50%" cy="40%" r="55%">
          <stop offset="0%"   stopColor="#FDFAF2" />
          <stop offset="60%"  stopColor="#F5EDD8" />
          <stop offset="100%" stopColor="#EAE0C8" />
        </radialGradient>
        {/* Head gradient */}
        <radialGradient id="bm-head" cx="45%" cy="32%" r="56%">
          <stop offset="0%"   stopColor="#F9F1DD" />
          <stop offset="55%"  stopColor="#EDE0C4" />
          <stop offset="100%" stopColor="#DACAA2" />
        </radialGradient>
        {/* Eye white gradient */}
        <radialGradient id="bm-eye" cx="38%" cy="32%" r="60%">
          <stop offset="0%"   stopColor="#FFFFFF" />
          <stop offset="80%"  stopColor="#F0EEE8" />
          <stop offset="100%" stopColor="#E0DACE" />
        </radialGradient>
        {/* Wing gradient */}
        <radialGradient id="bm-wing" cx="50%" cy="40%" r="60%">
          <stop offset="0%"   stopColor="#EBD9B0" />
          <stop offset="100%" stopColor="#C9B080" />
        </radialGradient>
      </defs>

      {/* ── Body (chubby round torso) ── */}
      <ellipse cx="145" cy="268" rx="88" ry="96" fill="url(#bm-body)" />

      {/* Body side shading (right side darker) */}
      <path
        d="M210 240 Q230 268 220 310 Q210 340 190 355 Q210 330 215 295 Q220 265 210 240 Z"
        fill="rgba(0,0,0,0.05)"
      />

      {/* ── Belly (lighter oval on front) ── */}
      <ellipse cx="138" cy="278" rx="54" ry="68" fill="url(#bm-belly)" />

      {/* ── Long tail feathers (fan from left/back of body) ── */}
      {/* The tail fans leftward — bird faces right toward the card */}
      {/* Feather 1: central tail feather (longest) */}
      <path
        d="M72 290 Q18 268 -28 278 Q-42 292 -30 308 Q-12 316 18 304 Q46 294 72 306 Z"
        fill="#DBC898"
      />
      {/* Feather 1 quill line */}
      <path d="M72 298 Q20 292 -22 294" stroke="#C0A870" strokeWidth="1.2" fill="none" strokeLinecap="round" />

      {/* Feather 2: upper tail feather */}
      <path
        d="M70 262 Q16 238 -26 244 Q-40 256 -28 270 Q-10 276 20 264 Q48 254 70 275 Z"
        fill="#E2D0A8"
      />
      {/* Feather 2 quill line */}
      <path d="M70 268 Q18 258 -20 260" stroke="#C0A870" strokeWidth="1.2" fill="none" strokeLinecap="round" />

      {/* Feather 3: lower tail feather */}
      <path
        d="M70 318 Q18 304 -22 314 Q-36 330 -22 342 Q-4 346 24 334 Q50 322 70 330 Z"
        fill="#D4C090"
      />
      {/* Feather 3 quill line */}
      <path d="M70 324 Q18 320 -18 326" stroke="#C0A870" strokeWidth="1.2" fill="none" strokeLinecap="round" />

      {/* Feather tip specular highlights */}
      <ellipse cx="-25" cy="290" rx="6" ry="3" fill="rgba(255,255,255,0.25)" />
      <ellipse cx="-22" cy="260" rx="5" ry="2.5" fill="rgba(255,255,255,0.22)" />
      <ellipse cx="-18" cy="322" rx="5" ry="2.5" fill="rgba(255,255,255,0.20)" />

      {/* ── Right wing (visible, gripping stick) ── */}
      <path
        d="M195 245 Q230 252 240 278 Q248 305 235 322 Q224 335 210 325
           Q220 308 218 285 Q215 265 200 252 Z"
        fill="url(#bm-wing)"
      />
      {/* Wing feather lines */}
      <path d="M208 260 Q228 275 228 300" stroke="rgba(180,140,70,0.3)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M215 270 Q232 285 230 310" stroke="rgba(180,140,70,0.25)" strokeWidth="1.5" fill="none" strokeLinecap="round" />
      {/* Finger/claw gripping stick */}
      <path d="M228 298 Q244 295 248 305 Q244 315 232 310" stroke="#C8A070" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M230 310 Q246 308 248 318 Q244 326 234 322" stroke="#C8A070" strokeWidth="3" fill="none" strokeLinecap="round" />

      {/* ── Head (round, large relative to body) ── */}
      <ellipse cx="142" cy="152" rx="76" ry="72" fill="url(#bm-head)" />

      {/* Head bottom shading blend into neck/body */}
      <path
        d="M80 185 Q100 220 145 225 Q185 220 204 185 Q185 205 145 208 Q108 205 80 185 Z"
        fill="url(#bm-body)"
        opacity="0.7"
      />

      {/* ── Crest feathers (tiny tuft on top of head) ── */}
      <path d="M128 82 Q122 56 132 44 Q138 60 136 80 Z" fill="#D4C090" />
      <path d="M142 78 Q138 50 148 38 Q154 54 152 76 Z" fill="#DCC89A" />
      <path d="M156 82 Q154 56 162 46 Q166 62 164 82 Z" fill="#D4C090" />
      {/* Crest base overlap */}
      <ellipse cx="144" cy="84" rx="22" ry="8" fill="url(#bm-head)" />

      {/* ── Face cream patch ── */}
      <ellipse cx="142" cy="156" rx="58" ry="54" fill="url(#bm-belly)" opacity="0.6" />

      {/* ── Eyes (large round, very expressive) ── */}
      {/* Left eye socket (dark circle for depth) */}
      <circle cx="114" cy="142" r="26" fill="#1A1614" />
      {/* Left eye white */}
      <circle cx="114" cy="142" r="22" fill="url(#bm-eye)" />
      {/* Left iris */}
      <circle cx="114" cy="144" r="14" fill="#1A1614" />
      {/* Left pupil */}
      <circle cx="114" cy="144" r="9"  fill="#0A0806" />
      {/* Left eye specular highlight (upper-left) */}
      <circle cx="107" cy="137" r="4.5" fill="rgba(255,255,255,0.92)" />
      <circle cx="118" cy="133" r="2"   fill="rgba(255,255,255,0.60)" />

      {/* Right eye socket */}
      <circle cx="166" cy="142" r="26" fill="#1A1614" />
      {/* Right eye white */}
      <circle cx="166" cy="142" r="22" fill="url(#bm-eye)" />
      {/* Right iris */}
      <circle cx="166" cy="144" r="14" fill="#1A1614" />
      {/* Right pupil */}
      <circle cx="166" cy="144" r="9"  fill="#0A0806" />
      {/* Right eye specular */}
      <circle cx="159" cy="137" r="4.5" fill="rgba(255,255,255,0.92)" />
      <circle cx="170" cy="133" r="2"   fill="rgba(255,255,255,0.60)" />

      {/* ── Wire-frame glasses ── */}
      {/* Left frame ring */}
      <circle cx="114" cy="142" r="26" fill="none" stroke="#5C4A2A" strokeWidth="2.8" />
      {/* Right frame ring */}
      <circle cx="166" cy="142" r="26" fill="none" stroke="#5C4A2A" strokeWidth="2.8" />
      {/* Nose bridge (short connector between frames) */}
      <path
        d="M140 140 Q142 136 144 140"
        stroke="#5C4A2A" strokeWidth="2.5" fill="none" strokeLinecap="round"
      />
      {/* Left temple (goes off left edge, hidden behind card) */}
      <path
        d="M88 128 Q72 122 58 126"
        stroke="#5C4A2A" strokeWidth="2.5" fill="none" strokeLinecap="round"
      />
      {/* Right temple */}
      <path
        d="M192 128 Q210 122 226 126"
        stroke="#5C4A2A" strokeWidth="2.5" fill="none" strokeLinecap="round"
      />
      {/* Top rim highlight on glasses */}
      <path d="M92 126 Q114 118 136 126" stroke="rgba(255,255,255,0.30)" strokeWidth="1.5" fill="none" />
      <path d="M144 126 Q166 118 188 126" stroke="rgba(255,255,255,0.30)" strokeWidth="1.5" fill="none" />

      {/* ── Beak (small, cute, orange-yellow, triangular) ── */}
      <path d="M132 170 L140 188 L148 170 Q140 174 132 170 Z" fill="#F0A030" />
      <path d="M132 170 L140 178 L148 170 Z" fill="#D88820" opacity="0.7" />
      {/* Beak highlight */}
      <path d="M133 171 Q140 175 147 171" stroke="rgba(255,200,80,0.5)" strokeWidth="1.2" fill="none" />

      {/* ── Bow tie ── */}
      {/* Left wing of bow tie */}
      <path d="M108 236 L130 244 L108 252 Q104 244 108 236 Z" fill="#C0392B" />
      {/* Right wing of bow tie */}
      <path d="M172 236 L150 244 L172 252 Q176 244 172 236 Z" fill="#C0392B" />
      {/* Centre knot */}
      <ellipse cx="140" cy="244" rx="11" ry="9" fill="#A52B1E" />
      {/* Bow tie highlights */}
      <path d="M112 238 Q116 242 112 246" stroke="rgba(255,255,255,0.20)" strokeWidth="2" fill="none" />
      <path d="M168 238 Q164 242 168 246" stroke="rgba(255,255,255,0.20)" strokeWidth="2" fill="none" />
      <ellipse cx="140" cy="241" rx="5" ry="3" fill="rgba(255,255,255,0.18)" />
    </svg>
  )
}

// ─── Brand Logo ────────────────────────────────────────────────────────────────
function BrandLogo() {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: 8, justifyContent: "center" }}>
      <svg viewBox="0 0 28 28" width={22} height={22} aria-hidden>
        <rect width="28" height="28" rx="6" fill={TEAL} />
        <path d="M8 14 Q14 7 20 14 Q14 21 8 14 Z" fill="white" opacity="0.92" />
        <circle cx="14" cy="14" r="2.8" fill="white" />
      </svg>
      <span style={{ fontFamily: F, fontWeight: 700, fontSize: 14, color: INK, letterSpacing: "-0.01em" }}>
        SurveySparrow
      </span>
    </div>
  )
}

// ─── Google Icon ──────────────────────────────────────────────────────────────
function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" width={17} height={17} aria-hidden>
      <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
      <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
      <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
      <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
    </svg>
  )
}

// ─── Apple Icon ───────────────────────────────────────────────────────────────
function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width={17} height={17} fill={INK} aria-hidden>
      <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
    </svg>
  )
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function ClayLogin() {
  const [email, setEmail]      = useState("")
  const [focused, setFocused]  = useState(false)
  const [loading, setLoading]  = useState(false)
  const [submitted, setSubmit] = useState(false)
  const [error, setError]      = useState("")
  const uid    = useId()
  const emailId = `${uid}-email`

  const handleContinue = useCallback(() => {
    const t = email.trim()
    if (!t) { setError("Please enter your email address."); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(t)) { setError("Please enter a valid email address."); return }
    setError(""); setLoading(true)
    setTimeout(() => { setLoading(false); setSubmit(true) }, 1400)
  }, [email])

  const handleSocial = useCallback(() => {
    setLoading(true)
    setTimeout(() => setLoading(false), 900)
  }, [])

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

        /* ── Cloud gentle drift ── */
        @keyframes cl-drift {
          0%,100% { transform: translateY(0px); }
          50%      { transform: translateY(-10px); }
        }

        /* ── Card entrance ── */
        @keyframes cl-card-in {
          from { opacity:0; transform: translateY(18px) scale(0.975); }
          to   { opacity:1; transform: translateY(0)    scale(1); }
        }

        /* ── Shimmer on loading button ── */
        @keyframes cl-shimmer {
          0%   { background-position: -200% center; }
          100% { background-position:  200% center; }
        }
        .cl-btn-loading {
          background: linear-gradient(90deg, ${TEAL} 25%, ${TEAL_HOV} 50%, ${TEAL} 75%) !important;
          background-size: 200% 100% !important;
          animation: cl-shimmer 1.2s ease-in-out infinite !important;
        }

        /* ── Error shake ── */
        @keyframes cl-shake {
          0%,100% { transform:translateX(0); }
          18%     { transform:translateX(-5px); }
          36%     { transform:translateX(5px); }
          54%     { transform:translateX(-4px); }
          72%     { transform:translateX(4px); }
        }
        .cl-shake { animation: cl-shake 340ms ease-in-out; }

        /* ── Success pop ── */
        @keyframes cl-pop {
          0%   { transform:scale(0) rotate(-12deg); opacity:0; }
          60%  { transform:scale(1.12) rotate(4deg); opacity:1; }
          100% { transform:scale(1) rotate(0deg); opacity:1; }
        }
        .cl-pop { animation: cl-pop 400ms cubic-bezier(0.34,1.56,0.64,1) both; }

        /* ── Social button hover ── */
        .cl-social {
          transition: transform 150ms ease, box-shadow 150ms ease;
          cursor: pointer;
        }
        @media (hover:hover) and (pointer:fine) {
          .cl-social:hover {
            transform: translateY(-2px);
            box-shadow: 0 5px 16px rgba(0,0,0,0.09) !important;
          }
        }
        .cl-social:active { transform: scale(0.97) !important; }

        /* ── Scene container ── */
        .cl-scene {
          position: relative;
          width: 100%;
          min-height: 580px;
          overflow: hidden;
          border-radius: 20px;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 48px 24px 56px;
          box-sizing: border-box;
        }

        /* ── Card ── */
        .cl-card-wrap {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 380px;
          /* Push card right so bird has room to peek from left */
          margin-left: 100px;
          animation: cl-card-in 480ms cubic-bezier(0.34,1.56,0.64,1) both;
        }

        /* ── Bird: maximum behind card, only right-edge sliver visible ── */
        .cl-bird-wrap {
          position: absolute;
          bottom: 18px;
          /* Push left so mostly hidden — only right side peeks out */
          left: calc(50% - 308px);
          z-index: 5;  /* BELOW card z-index:10 */
        }

        /* ── Input focus style ── */
        .cl-input:focus {
          outline: none;
          border-color: ${TEAL} !important;
          box-shadow: ${FOCUS_RNG} !important;
        }

        /* ── Continue btn hover ── */
        .cl-continue-btn:not(:disabled):hover {
          background: ${TEAL_HOV} !important;
          box-shadow: 0 6px 20px rgba(28,158,144,0.36) !important;
        }
        .cl-continue-btn:not(:disabled):active {
          transform: scale(0.98);
        }

        /* ── Responsive ── */
        @media (max-width: 800px) {
          .cl-card-wrap { margin-left: 60px; }
          .cl-bird-wrap { left: calc(50% - 278px); }
        }
        @media (max-width: 640px) {
          .cl-card-wrap { margin-left: 24px; max-width: 320px; }
          .cl-bird-wrap { left: calc(50% - 256px); }
        }
        @media (max-width: 520px) {
          .cl-card-wrap { margin-left: 0; max-width: 100%; }
          .cl-bird-wrap { display: none; }
          .cl-scene { padding: 36px 16px 40px; min-height: 520px; }
        }

        /* ── Reduce motion ── */
        @media (prefers-reduced-motion: reduce) {
          .cl-scene * { animation: none !important; transition: none !important; }
        }
      `}</style>

      {/* ──────────────────────────────────────────────────────────────────── */}
      {/* SCENE                                                               */}
      {/* ──────────────────────────────────────────────────────────────────── */}
      <div
        className="cl-scene"
        style={{
          // Reference image: sky blue top → soft near-white bottom-left
          background: "linear-gradient(145deg, #B8DEF0 0%, #CCE9F5 28%, #E0F2FA 58%, #F4FBFF 100%)",
        }}
        role="region"
        aria-label="Login"
      >

        {/* ─── Cloud 1: Large — top-left ────────────────────────────────── */}
        <div
          style={{
            position: "absolute",
            top: "-8%",
            left: "-6%",
            animation: "cl-drift 9s ease-in-out infinite",
            filter: "drop-shadow(0 18px 36px rgba(90,150,190,0.16))",
          }}
        >
          <Cloud3D width={250} id="tl" />
        </div>

        {/* ─── Cloud 2: Small — top-right (partially overlapping card edge) ── */}
        <div
          style={{
            position: "absolute",
            top: "4%",
            right: "5%",
            animation: "cl-drift 11s ease-in-out infinite",
            animationDelay: "2.2s",
            filter: "drop-shadow(0 10px 22px rgba(90,150,190,0.14))",
          }}
        >
          <Cloud3D width={150} id="tr" />
        </div>

        {/* ─── Cloud 3: Medium — bottom-right ──────────────────────────── */}
        <div
          style={{
            position: "absolute",
            bottom: "4%",
            right: "2%",
            animation: "cl-drift 10s ease-in-out infinite",
            animationDelay: "1.1s",
            filter: "drop-shadow(0 14px 28px rgba(90,150,190,0.14))",
          }}
        >
          <Cloud3D width={180} id="br" />
        </div>

        {/* ─── Bird mascot — half-hidden behind card's left edge ───────── */}
        <div className="cl-bird-wrap" aria-hidden>
          {/* Clip the bird so its left half is hidden behind the card */}
          <div style={{ overflow: "hidden", width: "54%", position: "relative" }}>
            <div style={{ position: "relative", left: "-46%" }}>
              <BirdMascot height={300} />
            </div>
          </div>
        </div>

        {/* ─── Login card ───────────────────────────────────────────────── */}
        <div className="cl-card-wrap">
          <div
            style={{
              background: "#FFFFFF",
              borderRadius: 20,
              padding: "32px 32px 26px",
              boxShadow: [
                "0 1px 2px rgba(0,0,0,0.03)",
                "0 4px 12px rgba(0,0,0,0.06)",
                "0 20px 48px rgba(0,0,0,0.09)",
              ].join(", "),
            }}
          >
            {/* Logo */}
            <div style={{ marginBottom: 26 }}>
              <BrandLogo />
            </div>

            {submitted ? (
              /* ── Success state ── */
              <div style={{ textAlign: "center", padding: "10px 0 18px" }}>
                <div className="cl-pop" style={{ fontSize: 46, lineHeight: 1, marginBottom: 14 }}>✅</div>
                <p style={{ fontFamily: F, fontWeight: 700, fontSize: 18, color: INK, margin: "0 0 8px" }}>
                  Check your inbox!
                </p>
                <p style={{ fontFamily: F, fontSize: 13, color: INK_MID, lineHeight: 1.65, margin: 0 }}>
                  We sent a magic link to{" "}
                  <strong style={{ color: INK }}>{email}</strong>
                </p>
              </div>
            ) : (
              <>
                {/* Heading */}
                <h1 style={{
                  fontFamily: F,
                  fontWeight: 800,
                  fontSize: 24,
                  color: INK,
                  margin: "0 0 22px",
                  letterSpacing: "-0.025em",
                  lineHeight: 1.2,
                }}>
                  Welcome back!
                </h1>

                {/* Email input */}
                <div style={{ marginBottom: 12 }}>
                  <label
                    htmlFor={emailId}
                    style={{
                      position: "absolute", width: 1, height: 1,
                      overflow: "hidden", clip: "rect(0,0,0,0)", whiteSpace: "nowrap",
                    }}
                  >
                    Email address
                  </label>

                  <div style={{ position: "relative" }}>
                    {/* Left icon */}
                    <span
                      style={{
                        position: "absolute", left: 13, top: "50%", transform: "translateY(-50%)",
                        color: focused ? TEAL : "#C0C8D0",
                        transition: "color 140ms ease",
                        display: "flex", alignItems: "center", pointerEvents: "none",
                      }}
                      aria-hidden
                    >
                      <svg viewBox="0 0 20 20" width={15} height={15} fill="currentColor">
                        <path d="M2 6.25A2.25 2.25 0 014.25 4h11.5A2.25 2.25 0 0118 6.25v.388L10 11.25 2 6.638V6.25z"/>
                        <path d="M2 8.012V14a2 2 0 002 2h12a2 2 0 002-2V8.012l-7.55 4.42a.75.75 0 01-.9 0L2 8.012z"/>
                      </svg>
                    </span>

                    <input
                      id={emailId}
                      type="email"
                      autoComplete="email"
                      value={email}
                      onChange={(e) => { setEmail(e.target.value); if (error) setError("") }}
                      onFocus={() => setFocused(true)}
                      onBlur={() => setFocused(false)}
                      onKeyDown={(e) => e.key === "Enter" && handleContinue()}
                      placeholder="Email"
                      aria-required
                      aria-invalid={!!error}
                      aria-describedby={error ? `${uid}-err` : undefined}
                      className={`cl-input${error ? " cl-shake" : ""}`}
                      style={{
                        width: "100%",
                        padding: "12px 14px 12px 36px",
                        fontFamily: F,
                        fontSize: 14,
                        fontWeight: 500,
                        color: INK,
                        background: "#F8FAFB",
                        border: `1.5px solid ${error ? "#EF4444" : BORDER}`,
                        borderRadius: 10,
                        outline: "none",
                        boxShadow: error ? "0 0 0 3px rgba(239,68,68,0.10)" : "0 1px 2px rgba(0,0,0,0.04)",
                        transition: "border-color 140ms ease, box-shadow 140ms ease",
                        boxSizing: "border-box",
                      }}
                    />
                  </div>

                  {error && (
                    <p
                      id={`${uid}-err`}
                      role="alert"
                      style={{
                        fontFamily: F, fontSize: 12, color: "#EF4444",
                        margin: "5px 0 0 2px",
                        display: "flex", alignItems: "center", gap: 4,
                      }}
                    >
                      <svg viewBox="0 0 16 16" width={11} height={11} fill="currentColor" aria-hidden>
                        <path d="M8 1a7 7 0 100 14A7 7 0 008 1zm0 3a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 018 4zm0 8a1 1 0 110-2 1 1 0 010 2z"/>
                      </svg>
                      {error}
                    </p>
                  )}
                </div>

                {/* Continue button */}
                <button
                  id={`${uid}-continue`}
                  onClick={handleContinue}
                  disabled={loading}
                  aria-busy={loading}
                  className={`cl-continue-btn${loading ? " cl-btn-loading" : ""}`}
                  style={{
                    width: "100%",
                    padding: "13px 20px",
                    fontFamily: F,
                    fontWeight: 700,
                    fontSize: 15,
                    color: "#FFFFFF",
                    background: TEAL,
                    border: "none",
                    borderRadius: 10,
                    cursor: loading ? "wait" : "pointer",
                    boxShadow: "0 4px 14px rgba(28,158,144,0.30)",
                    transition: "background 130ms ease, box-shadow 130ms ease, transform 100ms ease",
                    marginBottom: 16,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 8,
                  }}
                >
                  {loading ? (
                    <>
                      <svg viewBox="0 0 24 24" width={16} height={16} fill="none" aria-hidden>
                        <circle cx="12" cy="12" r="10" stroke="rgba(255,255,255,0.30)" strokeWidth="3"/>
                        <path d="M12 2a10 10 0 0 1 10 10" stroke="white" strokeWidth="3" strokeLinecap="round">
                          <animateTransform attributeName="transform" type="rotate"
                            from="0 12 12" to="360 12 12" dur="0.72s" repeatCount="indefinite"/>
                        </path>
                      </svg>
                      Signing in…
                    </>
                  ) : "Continue"}
                </button>

                {/* OR divider */}
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
                  <div style={{ flex: 1, height: 1, background: BORDER }} />
                  <span style={{
                    fontFamily: F, fontSize: 11, fontWeight: 600,
                    color: INK_LIGHT, letterSpacing: "0.06em",
                  }}>OR</span>
                  <div style={{ flex: 1, height: 1, background: BORDER }} />
                </div>

                {/* Social buttons */}
                <div style={{ display: "flex", flexDirection: "column", gap: 9, marginBottom: 18 }}>
                  <button
                    id={`${uid}-google`}
                    className="cl-social"
                    onClick={handleSocial}
                    disabled={loading}
                    aria-label="Continue with Google"
                    style={{
                      width: "100%", padding: "11px 18px",
                      fontFamily: F, fontWeight: 600, fontSize: 14, color: INK,
                      background: "#FFFFFF",
                      border: `1.5px solid ${BORDER}`,
                      borderRadius: 10,
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 9,
                      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                    }}
                  >
                    <GoogleIcon /> Continue with Google
                  </button>

                  <button
                    id={`${uid}-apple`}
                    className="cl-social"
                    onClick={handleSocial}
                    disabled={loading}
                    aria-label="Continue with Apple"
                    style={{
                      width: "100%", padding: "11px 18px",
                      fontFamily: F, fontWeight: 600, fontSize: 14, color: INK,
                      background: "#FFFFFF",
                      border: `1.5px solid ${BORDER}`,
                      borderRadius: 10,
                      display: "flex", alignItems: "center", justifyContent: "center", gap: 9,
                      boxShadow: "0 1px 3px rgba(0,0,0,0.06)",
                    }}
                  >
                    <AppleIcon /> Continue with Apple
                  </button>
                </div>

                {/* Sign-up */}
                <p style={{ fontFamily: F, fontSize: 12.5, color: INK_MID, textAlign: "center", margin: 0 }}>
                  New to SurveySparrow?{" "}
                  <button
                    id={`${uid}-signup`}
                    onClick={() => {}}
                    style={{
                      background: "none", border: "none",
                      fontFamily: F, fontSize: 12.5, fontWeight: 600, color: TEAL,
                      cursor: "pointer", padding: 0,
                      textDecoration: "underline",
                      textDecorationColor: `${TEAL}66`,
                      textUnderlineOffset: 2,
                    }}
                  >
                    Sign up
                  </button>
                </p>
              </>
            )}
          </div>

          {/* Footer */}
          <div style={{
            marginTop: 14,
            display: "flex",
            justifyContent: "center",
            gap: 14,
            flexWrap: "wrap",
          }}>
            {["© SurveySparrow Inc", "Privacy Policy", "Terms & Conditions"].map((item, i) => (
              <span
                key={item}
                style={{
                  fontFamily: F,
                  fontSize: 10.5,
                  color: "rgba(26,26,46,0.46)",
                  cursor: i > 0 ? "pointer" : "default",
                }}
              >
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}
