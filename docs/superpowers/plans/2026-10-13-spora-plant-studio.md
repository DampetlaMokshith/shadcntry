# Spora Plant AI Studio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a sleek, biophilic hardware-and-software showcase component featuring the Apple Studio Display on a mossy nature bed and interactive iOS plant diagnosis simulator, and integrate it into `/design/assets`.

**Architecture:** A modular React component with two primary modes (Desktop Studio Display and Mobile App Flow) plus an analytical Botanical Telemetry HUD. Uses static optimized assets in `public/spora/`, rich interactive state for plant diagnosis simulations, pulsing telemetry hotspot pins on the physical moss log, and fluid transitions.

**Tech Stack:** Next.js (App Router), React 19, TypeScript, Tailwind CSS, Tabler Icons (`@tabler/icons-react`), shadcn UI tokens.

---

### Task 1: Asset Preparation & Setup

**Files:**
- Create: `public/spora/spora-display-mockup.jpg`
- Create: `public/spora/spora-showcase-flow.jpg`

- [ ] **Step 1: Create the public/spora directory**

Run PowerShell command:
```powershell
New-Item -ItemType Directory -Force -Path "d:\shadcntry\public\spora"
```

- [ ] **Step 2: Copy reference images into public/spora**

Run PowerShell command:
```powershell
Copy-Item "C:\Users\moksh\.gemini\antigravity-ide\brain\1f6af378-8caa-4f63-adf2-ebd019aab4f4\.user_uploaded\media_1791906011942.jpg" "d:\shadcntry\public\spora\spora-display-mockup.jpg"
Copy-Item "C:\Users\moksh\.gemini\antigravity-ide\brain\1f6af378-8caa-4f63-adf2-ebd019aab4f4\.user_uploaded\media_1791906002435.jpg" "d:\shadcntry\public\spora\spora-showcase-flow.jpg"
```

- [ ] **Step 3: Verify asset files exist and have non-zero size**

Run:
```powershell
Get-ChildItem "d:\shadcntry\public\spora" | Select-Object Name, Length
```
Expected:
`spora-display-mockup.jpg` (~236 KB) and `spora-showcase-flow.jpg` (~134 KB).

- [ ] **Step 4: Commit asset additions**

```bash
git add public/spora
git commit -m "assets: add spora nature display and flow images"
```

---

### Task 2: Botanical Data Models & Telemetry Config

**Files:**
- Create: `components/design/spora-plant-studio-data.ts`

- [ ] **Step 1: Define TypeScript interfaces and mock datasets**

Write `components/design/spora-plant-studio-data.ts` containing:
- `PlantProfile`: ID, common name, botanical name, image status, health score, diagnosis title, deficiency type, risk level, symptoms array, recommended protocol, and weekly care calendar milestones.
- `BotanicalHotspot`: ID, label, category, coordinates `(x: percentage, y: percentage)`, metrics list (e.g. moisture, pH, chlorophyll, temperature), and description.
- `PLANT_PROFILES`: Monstera Deliciosa, Ficus Lyrata (Fiddle Leaf Fig), and Calathea Ornata.
- `BOTANICAL_HOTSPOTS`: Polytrichum Moss Colony, Asplenium Fern Sprout, Aged Cedar Wood Log, Alpine Micro Blossom.

- [ ] **Step 2: Verify type definitions compile without errors**

Run:
```powershell
npx tsc --noEmit components/design/spora-plant-studio-data.ts
```
Expected: PASS with 0 errors.

- [ ] **Step 3: Commit data models**

```bash
git add components/design/spora-plant-studio-data.ts
git commit -m "feat(spora): add botanical data models and telemetry configuration"
```

---

### Task 3: Build Spora Plant AI Studio Component

**Files:**
- Create: `components/design/spora-plant-studio.tsx`

- [ ] **Step 1: Implement the interactive component**

Include:
- Top Header: Brand pill `spora.`, live AI version indicator, view mode switcher (`'studio'` | `'mobile'` | `'telemetry'`), and action buttons (`Run AI Scan`, `Toggle Pins`).
- Mode 1 (`'studio'`):
  - High-res Studio Display centered on the mossy log substrate (`/spora/spora-display-mockup.jpg`).
  - Pulsing beacon hotspot markers positioned on the botanical substrate with click-to-expand telemetry cards.
  - Authentic floating stat badges at the bottom corners (`92% accuracy`, `200+ species`).
- Mode 2 (`'mobile'`):
  - Split presentation: Phone showcase mockup (`/spora/spora-showcase-flow.jpg`) on the left, interactive AI Diagnostic Console on the right.
  - Interactive plant selector (Monstera, Fiddle Leaf Fig, Calathea).
  - Animated AI scan line effect during diagnosis.
  - Interactive Care Calendar with "Apply Protocol" feedback toast.
- Mode 3 (`'telemetry'`):
  - Analytical botanical dashboard overlay displaying multi-sensor readings for the moss colony, fern shoots, and timber substrate.
- Responsive styles, smooth transitions, dark & light theme styling.

- [ ] **Step 2: Verify component TypeScript compilation**

Run:
```powershell
npx tsc --noEmit
```
Expected: PASS with 0 errors.

- [ ] **Step 3: Commit the new component**

```bash
git add components/design/spora-plant-studio.tsx
git commit -m "feat(design): implement SporaPlantStudio component"
```

---

### Task 4: Integrate Component into `/design/assets/page.tsx`

**Files:**
- Modify: `app/design/assets/page.tsx`

- [ ] **Step 1: Import SporaPlantStudio and register in COMPONENTS array**

Add import:
```tsx
import SporaPlantStudio from "@/components/design/spora-plant-studio"
```
Append entry to `COMPONENTS`:
```tsx
  {
    id: "spora-plant-studio",
    title: "Spora Plant AI Studio",
    description: "Biophilic hardware & software showcase — Apple Studio Display & iOS app on moss bed with interactive botanical telemetry and live AI diagnosis simulator",
    tags: ["biophilic", "hardware-mockup", "ai-diagnostics", "interactive", "botanical"],
    span: "full",
    height: 840,
    component: <SporaPlantStudio />,
  },
```

- [ ] **Step 2: Test Next.js build / typecheck**

Run:
```powershell
npm run build
```
Expected: Next.js build succeeds with compiled `/design/assets` route.

- [ ] **Step 3: Commit page integration**

```bash
git add app/design/assets/page.tsx
git commit -m "feat(design): register spora-plant-studio in design assets showcase"
```

---

### Task 5: End-to-End Verification & Visual Polish

**Files:**
- Verify in browser: `http://localhost:3000/design/assets`

- [ ] **Step 1: Verify the running dev server on localhost:3000/design/assets**

Use browser subagent or curl to verify:
- Page loads with HTTP 200.
- Spora Plant AI Studio card renders with both images properly aligned.
- View switcher smoothly switches between Desktop Display, Mobile Flow, and Telemetry modes.
- Pulsing pins expand with telemetry details.
- Plant diagnostic scan runs and updates care calendar.

- [ ] **Step 2: Commit final polish and verification**

```bash
git commit --allow-empty -m "chore(spora): complete verification of spora plant ai studio"
```
