"use client";

import styles from "./subscription.module.css";

/* ── Tier definitions ──────────────────────────────────────────────────────── */

const TIERS = [
  {
    id: "noor",
    arabicName: "نور",
    englishName: "Noor",
    meaning: "Light",
    price: "Free",
    priceSub: "Forever",
    features: [
      "Basic profile with photos",
      "3 contact requests / month",
      "Browse verified profiles",
      "Islamic values filter",
      "Wali guardian access",
    ],
    cta: "Start Free",
    featured: false,
    badge: null as string | null,
  },
  {
    id: "baraka",
    arabicName: "بركة",
    englishName: "Baraka",
    meaning: "Blessing",
    price: "₹499",
    priceSub: "/ month",
    features: [
      "Full verified profile",
      "Unlimited contact requests",
      "Blue verification badge",
      "Advanced compatibility filter",
      "Priority in search results",
      "Wali guardian co-approval",
      "Chat & voice messages",
    ],
    cta: "Choose Baraka",
    featured: true,
    badge: "Most Chosen" as string | null,
  },
  {
    id: "jannah",
    arabicName: "جنة",
    englishName: "Jannah",
    meaning: "Paradise",
    price: "₹999",
    priceSub: "/ month",
    features: [
      "Everything in Baraka",
      "AI-powered compatibility matching",
      "Video introduction calls",
      "Dedicated matchmaking advisor",
      "Family introduction feature",
      "Profile spotlighted for 30 days",
      "Exclusive events invitations",
    ],
    cta: "Enter Jannah",
    featured: false,
    badge: null as string | null,
  },
] as const;

/* ── Micro icons ────────────────────────────────────────────────────────────── */

function CrescentIcon() {
  return (
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 3a9 9 0 1 0 9 9c0-.46-.04-.92-.1-1.36a5.389 5.389 0 0 1-4.4 2.26 5.403 5.403 0 0 1-3.14-9.8c-.44-.06-.9-.1-1.36-.1z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg
      width="15"
      height="15"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function StarIcon() {
  return (
    <svg
      width="11"
      height="11"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
    </svg>
  );
}

/* ── Single tier card ───────────────────────────────────────────────────────── */

interface TierCardProps {
  tier: (typeof TIERS)[number];
  index: number;
}

function TierCard({ tier, index }: TierCardProps) {
  return (
    <div
      className={`${styles.card} ${tier.featured ? styles.cardFeatured : ""}`}
      style={{ animationDelay: `${index * 110}ms` }}
      role="listitem"
    >
      <div className={styles.cardInner}>
        {/* Islamic star watermark */}
        <div className={styles.islamicPattern} aria-hidden="true" />

        {/* Featured badge */}
        {tier.badge && (
          <div className={styles.badge}>
            <CrescentIcon />
            {tier.badge}
          </div>
        )}

        {/* Arabic calligraphy name */}
        <div className={styles.arabicName} lang="ar" dir="rtl">
          {tier.arabicName}
        </div>

        {/* English name + meaning */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "0.45rem",
            marginBottom: "0",
          }}
        >
          <span
            style={{
              fontWeight: 800,
              fontSize: "1.45rem",
              color: "oklch(0.22 0.04 82)",
              letterSpacing: "-0.025em",
            }}
          >
            {tier.englishName}
          </span>
          <span
            style={{
              fontSize: "0.82rem",
              color: "oklch(0.52 0.08 82)",
            }}
          >
            — {tier.meaning}
          </span>
        </div>

        {/* Price block */}
        <div
          style={{
            display: "flex",
            alignItems: "baseline",
            gap: "0.35rem",
            margin: "1.3rem 0 1.6rem",
          }}
        >
          <span
            style={{
              fontSize: "2.8rem",
              fontWeight: 900,
              color: "oklch(0.30 0.12 82)",
              letterSpacing: "-0.045em",
              lineHeight: 1,
            }}
          >
            {tier.price}
          </span>
          <span style={{ fontSize: "0.82rem", color: "oklch(0.52 0.08 82)" }}>
            {tier.priceSub}
          </span>
        </div>

        {/* Divider */}
        <div
          style={{
            height: "1px",
            background:
              "linear-gradient(90deg, transparent, oklch(0.80 0.16 82 / 0.28), transparent)",
            marginBottom: "1.3rem",
          }}
        />

        {/* Feature list */}
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: "0 0 2.2rem",
            display: "flex",
            flexDirection: "column",
            gap: "0.65rem",
          }}
          aria-label={`${tier.englishName} features`}
        >
          {tier.features.map((feature) => (
            <li
              key={feature}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.65rem",
                fontSize: "0.88rem",
                color: "oklch(0.33 0.04 82)",
                lineHeight: "1.35",
              }}
            >
              <span
                style={{
                  color: "oklch(0.58 0.15 82)",
                  flexShrink: 0,
                  display: "flex",
                }}
              >
                <CheckIcon />
              </span>
              {feature}
            </li>
          ))}
        </ul>

        {/* CTA button */}
        <button
          className={`${styles.ctaBtn} ${!tier.featured ? styles.ctaBtnOutline : ""}`}
          aria-label={`Subscribe to ${tier.englishName} plan`}
          id={`cta-${tier.id}`}
          type="button"
        >
          {tier.cta}
        </button>
      </div>
    </div>
  );
}

/* ── Decorative Arabic calligraphy header ───────────────────────────────────── */

function ArabicBismillah() {
  return (
    <div
      style={{
        fontFamily: "var(--font-arabic, 'Scheherazade New', 'Amiri', serif)",
        fontSize: "clamp(1.1rem, 2.5vw, 1.6rem)",
        direction: "rtl",
        color: "oklch(0.55 0.12 82)",
        textAlign: "center",
        letterSpacing: "0.04em",
        marginBottom: "0.75rem",
        opacity: 0.7,
      }}
      lang="ar"
      dir="rtl"
      aria-label="Bismillah ir-rahman ir-rahim"
    >
      بِسْمِ اللَّهِ الرَّحْمَنِ الرَّحِيمِ
    </div>
  );
}

/* ── Main export ────────────────────────────────────────────────────────────── */

interface SubscriptionCardsProps {
  visible: boolean;
}

export function SubscriptionCards({ visible }: SubscriptionCardsProps) {
  if (!visible) return null;

  return (
    <section
      className={styles.cardsSection}
      aria-label="Subscription plans"
    >
      {/* Ambient glow orbs */}
      <div className={`${styles.ambientOrb} ${styles.orbGold}`} aria-hidden="true" />
      <div className={`${styles.ambientOrb} ${styles.orbBlue}`} aria-hidden="true" />
      <div className={`${styles.ambientOrb} ${styles.orbPink}`} aria-hidden="true" />

      {/* Section header */}
      <div className={styles.sectionTitle}>
        <ArabicBismillah />
        <h1>
          Choose Your Path to{" "}
          <span style={{ color: "oklch(0.60 0.15 82)", fontStyle: "italic" }}>
            Blessed Union
          </span>
        </h1>
        <p>
          Every plan is built on trust, modesty, and Islamic values. Find your
          perfect match with barakah.
        </p>
        {/* Decorative stars */}
        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "0.5rem",
            marginTop: "1rem",
            color: "oklch(0.70 0.14 82)",
          }}
          aria-hidden="true"
        >
          <StarIcon />
          <StarIcon />
          <CrescentIcon />
          <StarIcon />
          <StarIcon />
        </div>
      </div>

      {/* Tier cards grid */}
      <div className={styles.cardsGrid} role="list">
        {TIERS.map((tier, i) => (
          <TierCard key={tier.id} tier={tier} index={i} />
        ))}
      </div>

      {/* Footer trust note */}
      <p
        style={{
          textAlign: "center",
          fontSize: "0.78rem",
          color: "oklch(0.52 0.06 82)",
          marginTop: "0.75rem",
          maxWidth: "48ch",
          lineHeight: "1.6",
        }}
      >
        All plans include halal-certified matching algorithm and 24/7 moderation.
        Cancel anytime. No riba — all payments are one-time or monthly.
      </p>
    </section>
  );
}
