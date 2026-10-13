export type PlantSeverity = "low" | "medium" | "high" | "critical"

export type CareActionType = "water" | "mist" | "sun" | "rotate" | "fertilize"

export interface CareCalendarItem {
  day: string
  task: string
  details: string
  action: CareActionType
}

export interface PlantProfile {
  id: string
  commonName: string
  botanicalName: string
  family: string
  origin: string
  healthScore: number
  diagnosisTitle: string
  deficiencyType: string
  severity: PlantSeverity
  symptoms: string[]
  rootCause: string
  recommendedProtocol: string
  careCalendar: CareCalendarItem[]
  biometrics: {
    moisture: number
    lightLux: number
    humidity: number
    nitrogenPpm: number
  }
}

export interface HotspotMetric {
  name: string
  value: string
  status: "optimal" | "nominal" | "active"
}

export interface BotanicalHotspot {
  id: string
  label: string
  scientificName: string
  x: number // percentage
  y: number // percentage
  category: "moss" | "fern" | "wood" | "blossom"
  metrics: HotspotMetric[]
  summary: string
}

export const PLANT_PROFILES: PlantProfile[] = [
  {
    id: "monstera",
    commonName: "Swiss Cheese Plant",
    botanicalName: "Monstera deliciosa",
    family: "Araceae",
    origin: "Tropical Rainforests of Central America",
    healthScore: 68,
    diagnosisTitle: "High Nitrogen Deficiency",
    deficiencyType: "Cellular Chlorosis & Nutrient Depletion",
    severity: "medium",
    symptoms: [
      "Pale chlorotic yellowing on mature lower leaf blades",
      "Slowed fenestration growth on emerging foliage",
      "Softened petiole rigidity under normal ambient light",
    ],
    rootCause:
      "Rapid vegetative expansion leached substrate nitrogen reserves without organic mineral replenishment.",
    recommendedProtocol:
      "Flush rootbed with pH 6.2 filtered water, followed by a light bio-nitrogen ionic feed (10-4-6 NPK formulation).",
    careCalendar: [
      {
        day: "Mon",
        task: "Substrate Flush",
        details: "Flush 350ml filtered water through soil bed",
        action: "water",
      },
      {
        day: "Wed",
        task: "Foliar Ionic Mist",
        details: "Spray micro-nutrients onto underside of leaf pores",
        action: "mist",
      },
      {
        day: "Fri",
        task: "Orient Light Angle",
        details: "Rotate pot 45° clockwise for uniform diffusion",
        action: "rotate",
      },
      {
        day: "Sun",
        task: "Substrate Sensor Probe",
        details: "Measure capacitance and nitrate ppm balance",
        action: "fertilize",
      },
    ],
    biometrics: {
      moisture: 62,
      lightLux: 1840,
      humidity: 58,
      nitrogenPpm: 24,
    },
  },
  {
    id: "fig",
    commonName: "Fiddle-Leaf Fig",
    botanicalName: "Ficus lyrata",
    family: "Moraceae",
    origin: "Lowland Rainforests of Western Africa",
    healthScore: 54,
    diagnosisTitle: "Root Edema & Moisture Stagnation",
    deficiencyType: "Rootzone Hypoxia & Water Logging",
    severity: "high",
    symptoms: [
      "Reddish-brown edema micro-freckles on nascent foliage",
      "Slight foliar droop despite saturated soil substrate",
      "Substrate odor indicating diminished aeration",
    ],
    rootCause:
      "Dense potting mix retention has created oxygen starvation within the bottom third of the nursery container.",
    recommendedProtocol:
      "Immediately withhold irrigation for 8 days. Aerate the perimeter soil zone with a slender stylus and improve ambient air velocity.",
    careCalendar: [
      {
        day: "Tue",
        task: "Rootbed Aeration",
        details: "Gently pierce potting soil 5cm away from main stem",
        action: "rotate",
      },
      {
        day: "Thu",
        task: "Microfiber Foliar Clean",
        details: "Clear dust particles from glossy leaf surfaces",
        action: "mist",
      },
      {
        day: "Sat",
        task: "Moisture Depth Check",
        details: "Confirm soil dryness down to 7cm root level",
        action: "sun",
      },
    ],
    biometrics: {
      moisture: 89,
      lightLux: 2200,
      humidity: 52,
      nitrogenPpm: 78,
    },
  },
  {
    id: "calathea",
    commonName: "Pin-Stripe Calathea",
    botanicalName: "Calathea ornata",
    family: "Marantaceae",
    origin: "Tropical Understory of Colombia & Ecuador",
    healthScore: 82,
    diagnosisTitle: "Low Ambient Humidity Stress",
    deficiencyType: "Foliar Margin Desiccation",
    severity: "low",
    symptoms: [
      "Subtle brittle curling along outer perimeter margin",
      "Delayed nyctinasty (evening leaf folding cycle)",
      "Loss of high-gloss sheen along dark crimson undersides",
    ],
    rootCause:
      "HVAC heating circulation decreased localized relative humidity beneath the 55% tropical understory threshold.",
    recommendedProtocol:
      "Group with companion ferns on a pebble tray, supplement with daily fine ultrasonic misting, and shield from direct convective drafts.",
    careCalendar: [
      {
        day: "Daily",
        task: "Ultrasonic Mist Session",
        details: "15-minute ambient humidity vapor pulse",
        action: "mist",
      },
      {
        day: "Wed",
        task: "Pebble Tray Refresh",
        details: "Replenish distilled water reservoir below pot",
        action: "water",
      },
      {
        day: "Sat",
        task: "Indirect Canopy Shield",
        details: "Filter high midday sun through sheer linen screen",
        action: "sun",
      },
    ],
    biometrics: {
      moisture: 71,
      lightLux: 1100,
      humidity: 43,
      nitrogenPpm: 52,
    },
  },
]

export const BOTANICAL_HOTSPOTS: BotanicalHotspot[] = [
  {
    id: "moss-colony",
    label: "Polytrichum Moss Colony",
    scientificName: "Polytrichum commune",
    x: 48,
    y: 28,
    category: "moss",
    metrics: [
      { name: "Moisture Index", value: "82%", status: "optimal" },
      { name: "Spore Viability", value: "99.1%", status: "active" },
      { name: "Micro-climate", value: "21.4°C", status: "nominal" },
    ],
    summary:
      "Dense bio-carpet of living moss serving as natural humidity stabilizer and spore reservoir.",
  },
  {
    id: "fern-sprout",
    label: "Asplenium Fern Fronds",
    scientificName: "Asplenium nidus var.",
    x: 36,
    y: 21,
    category: "fern",
    metrics: [
      { name: "Chlorophyll A/B", value: "3.24", status: "optimal" },
      { name: "Photosynthetic Flux", value: "410 µmol", status: "active" },
      { name: "Tissue Turgor", value: "0.92 MPa", status: "optimal" },
    ],
    summary:
      "Vibrant green tender fronds unfurling outward, capturing ambient diffused photons.",
  },
  {
    id: "cedar-bark",
    label: "Aged Cedar Timber Cradle",
    scientificName: "Cedrus deodara lignum",
    x: 24,
    y: 56,
    category: "wood",
    metrics: [
      { name: "Substrate Acidity", value: "pH 6.4", status: "optimal" },
      { name: "Organic Matrix", value: "Cellulose 68%", status: "nominal" },
      { name: "Mycorrhizal Balance", value: "Symbiotic", status: "active" },
    ],
    summary:
      "Deeply furrowed bark log providing porous structural anchor and essential mycorrhizal fungi.",
  },
  {
    id: "micro-blossom",
    label: "Alpine Micro Flora",
    scientificName: "Arenaria montana",
    x: 67,
    y: 31,
    category: "blossom",
    metrics: [
      { name: "Petal Hydration", value: "88%", status: "optimal" },
      { name: "Bloom Vitality", value: "Active Cycle", status: "active" },
      { name: "Nectar pH", value: "6.8", status: "nominal" },
    ],
    summary:
      "Delicate five-petal white blossoms indicating pristine unpolluted atmospheric balance.",
  },
]
