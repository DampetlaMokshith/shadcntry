# Spora Plant AI Studio Component Design Spec

## Overview
A modern, biophilic hardware-and-software showcase component created for the `/design/assets` gallery page. Inspired by the botanical aesthetic of Spora ("Grow healthier plants with AI"), the component highlights high-resolution Apple Studio Display and iOS mockups embedded on physical mossy bark and fern landscapes, combined with real-time interactive botanical telemetry and an interactive plant diagnosis simulator.

## Assets Strategy
The reference images uploaded by the user will be stored in `/public/spora/`:
1. `public/spora/spora-display-mockup.jpg`: High-resolution Apple Studio Display desktop mockup resting on a natural mossy wood log with delicate white blossoms and ferns.
2. `public/spora/spora-showcase-flow.jpg`: Multi-device biophilic layout showcasing the iOS app, diagnosis cards ("Diagnosis: High Nitrogen Deficiency"), and the botanical design system.

## Component Architecture
* **Component Path**: `components/design/spora-plant-studio.tsx`
* **Page Integration**: Registered in `COMPONENTS` array inside `app/design/assets/page.tsx`:
  - `id`: `"spora-plant-studio"`
  - `title`: `"Spora Plant AI Studio"`
  - `description`: `"Biophilic hardware & software showcase — Apple Studio Display & iOS app on moss bed with interactive botanical telemetry and live AI diagnosis simulator"`
  - `tags`: `["biophilic", "hardware-mockup", "ai-diagnostics", "interactive", "botanical"]`
  - `span`: `"full"`
  - `height`: `760`

## Features & Interactivity

### 1. View Navigation
A segmented pill navigation lets users switch smoothly between three interactive perspectives:
* **Studio Display (Desktop)**: Focuses on the flagship Apple Studio Display mockup positioned over the physical moss bed with interactive telemetry pins.
* **Mobile Diagnosis Flow (iOS)**: Interactive split view featuring the mobile app interface and live plant diagnostic scenario selector.
* **Botanical Telemetry**: An analytical sensor overlay inspecting real-time biometrics of the moss, fern, and cedar wood substrate.

### 2. Interactive Botanical Telemetry Hotspots
Four pulsing beacon hotspots placed on the botanical substrate in Desktop mode:
* **Pin 1 (Polytrichum Moss Colony)**: Moisture Index (82%), Spore Viability (99%), Micro-climate Temp (21.4°C).
* **Pin 2 (Asplenium Fern Sprout)**: Chlorophyll A/B Ratio (3.2), Photosynthetic Flux (410 µmol), Foliage Turgor (Optimal).
* **Pin 3 (Aged Cedar Wood Log)**: Substrate Acidity (pH 6.4), Organic Decomposition (Low), Fungal Balance (Symbiotic).
* **Pin 4 (Alpine Micro Blossom)**: Flowering Phase (Early Bloom), Pollen Count (Active), Hydration Reserve (88%).
Clicking any hotspot opens a sleek frosted-glass popover card with animated stat progress bars and live telemetry badges.

### 3. Interactive AI Plant Diagnosis Simulator
In the Mobile & Diagnostic views, users can explore real plant cases:
* **Plant Presets**:
  * *Monstera Deliciosa*: Chlorosis & Nitrogen Deficiency. Health Score: 68%. Action: Flush soil & replenish nitrogen.
  * *Ficus Lyrata (Fiddle Leaf Fig)*: Root Edema & Moisture Stress. Health Score: 54%. Action: Adjust drainage & bi-weekly hydration.
  * *Calathea Ornata*: Low Humidity Leaf Necrosis. Health Score: 79%. Action: Foliar misting & ambient humidity buffer.
* **Interactive Scan Button**:
  * Clicking "Run AI Scan" initiates a 1.2s scanning line animation across the plant preview, updates health score metrics, and displays an updated diagnostic badge.
* **Care Protocol Calendar**:
  * Displays upcoming weekly care milestones (Watering, Nutrient feeding, Light angle adjustment).
  * Clicking "Apply Protocol" triggers an interactive confirmation banner with notification chime/feedback.

### 4. Floating Stat Cards & Polish
* Floating white rounded stat cards replicating the authentic design:
  * `92%`: "of diagnoses are accurate on the very first photo" (with expandable accuracy matrix).
  * `200+`: "plant species recognized by Spora AI" (with filterable genus chips).
* Smooth spring transitions between views.
* Compatible with both light and dark modes of `/design/assets`.

## Error Handling & Accessibility
* Next.js static asset loading with fallback placeholders if images are loading.
* Keyboard-accessible buttons and hotspots with ARIA labels and focus rings.
* Responsive breakpoints: collapses into a single-column layout on mobile devices (`< 768px`) with touch-friendly tap targets.
