"use client";

import { useState } from "react";
import { HeavenIntro } from "@/components/matrimony/HeavenIntro";
import { SubscriptionCards } from "@/components/matrimony/SubscriptionCards";
import styles from "@/components/matrimony/subscription.module.css";

export default function SubscriptionPage() {
  const [introComplete, setIntroComplete] = useState(false);

  return (
    <main className={styles.pageRoot}>
      {/* Three.js cinematic heaven intro — shown until animation completes */}
      {!introComplete && (
        <HeavenIntro onComplete={() => setIntroComplete(true)} />
      )}

      {/* Subscription tier cards — revealed after intro */}
      <SubscriptionCards visible={introComplete} />
    </main>
  );
}
