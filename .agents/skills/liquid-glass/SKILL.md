---
name: liquid-glass
description: Real-time WebGL shader-based physical liquid glass effects using @ybouane/liquidglass and WebGL/SVG refraction pipelines. Use when the user requests realistic glass, glassmorphism with refraction, chromatic aberration, Blinn-Phong specular highlights, draggable glass buttons/cards, or asks about liquid-glass.ybouane.com.
user-invocable: true
---

# LiquidGlass Shader Engine (@ybouane/liquidglass)

LiquidGlass is a real-time WebGL multi-pass shader engine created by Yassine Bouanane (`@ybouane/liquidglass`, [liquid-glass.ybouane.com](https://liquid-glass.ybouane.com/)). It renders physically accurate optical glass with Snell's law refraction, chromatic dispersion, Blinn-Phong specular highlights, variable dual-tier blur, and draggable physics over live DOM content.

---

## 1. Core Architecture & Shading Pipeline

1. **Backdrop Rasterization**:
   - The engine captures the DOM container (`root`) containing backgrounds, textured imagery, typography, and media.
   - Dynamic elements (videos, animated canvases, counters) are tagged with `data-dynamic` to trigger per-frame raster updates.

2. **Multi-Pass WebGL Processing**:
   - **Displacement & Normal Mapping**: Computes continuous surface normals from element bounding geometry, `cornerRadius`, and `zRadius` depth.
   - **Snell's Law Refraction**: Offsets backdrop sampling rays based on optical index `refraction`.
   - **Chromatic Dispersion**: Splits Red, Green, and Blue rays (`chromAberration`) for realistic rainbow edge fringing.
   - **Blinn-Phong Specular & Fresnel**: Adds directional light reflections, specular glints (`specular`), and viewing-angle Fresnel edge lighting (`fresnel`, `edgeHighlight`).
   - **Layered Compositing**: Supports glass-on-glass rendering with depth-sorted multi-pass buffers.

---

## 2. Configuration Options (`LiquidGlassConfig`)

| Option | Type | Default | Description |
| :--- | :--- | :--- | :--- |
| `refraction` | `number` | `0.69` | Intensity of light bending (0.0 to 1.5) |
| `chromAberration` | `number` | `0.05` | RGB wavelength dispersion / edge fringing (0.0 to 0.2) |
| `blurAmount` | `number` | `0` | Gaussian depth blur (0.0 = crisp refraction, 1.0 = heavy frosted) |
| `edgeHighlight` | `number` | `0.05` | Intensity of the glass rim highlight |
| `specular` | `number` | `0` | Blinn-Phong specular catchlight intensity |
| `fresnel` | `number` | `1.0` | Fresnel reflection at grazing angles |
| `cornerRadius` | `number` | `65` | Corner radius in pixels |
| `zRadius` | `number` | `40` | 3D curvature / convex depth in pixels |
| `bevelMode` | `number` | `0` | `0` = biconvex pill, `1` = dome (flat bottom) |
| `floating` | `boolean` | `false` | Enables drag-and-drop interactive physics |
| `button` | `boolean` | `false` | Enables button hover/active spring mechanics |
| `shadowOpacity` | `number` | `0.3` | Ambient drop shadow opacity |

---

## 3. DOM & HTML Structural Rules

1. **Root Container**:
   - Must have `position: relative` or `position: absolute`.
   - Must contain a textured or gradient background (glass needs visual contrast to refract).
2. **Glass Elements**:
   - Must be direct children of the `root` container with class `glass`.
   - Per-element configuration is passed via `data-config='{"refraction": 0.8, "blurAmount": 0.2}'`.
3. **Dynamic Updates**:
   - Add `data-dynamic` attribute to any child elements whose content changes continuously.

---

## 4. Next.js / React Integration Pattern

```tsx
'use client';

import React, { useEffect, useRef, useState } from 'react';

// ESM CDN dynamic loader (avoids server-side / node bundling issues)
async function loadLiquidGlass() {
  if (typeof window === 'undefined') return null;
  const dynamicImport = new Function('url', 'return import(url)');
  const mod = await dynamicImport('https://cdn.jsdelivr.net/npm/@ybouane/liquidglass/dist/index.js');
  return mod.LiquidGlass;
}

export function LiquidGlassStage({
  children,
  className,
  defaults,
}: {
  children: React.ReactNode;
  className?: string;
  defaults?: Record<string, any>;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const instanceRef = useRef<any>(null);

  useEffect(() => {
    let active = true;

    async function init() {
      if (!rootRef.current) return;
      try {
        const LiquidGlass = await loadLiquidGlass();
        if (!active || !rootRef.current || !LiquidGlass) return;

        if (instanceRef.current) {
          instanceRef.current.destroy();
          instanceRef.current = null;
        }

        const glassElements = rootRef.current.querySelectorAll('.glass');
        if (glassElements.length === 0) return;

        instanceRef.current = await LiquidGlass.init({
          root: rootRef.current,
          glassElements,
          defaults: {
            refraction: 0.69,
            chromAberration: 0.05,
            blurAmount: 0,
            floating: true,
            button: true,
            ...defaults,
          },
        });
      } catch (err) {
        console.error('LiquidGlass init error:', err);
      }
    }

    init();

    return () => {
      active = false;
      if (instanceRef.current) {
        instanceRef.current.destroy();
        instanceRef.current = null;
      }
    };
  }, [defaults]);

  return (
    <div ref={rootRef} className={`relative overflow-hidden ${className}`}>
      {children}
    </div>
  );
}
```

---

## 5. Key Best Practices

- **Refraction Needs Texture**: Always place liquid glass over colorful mesh gradients, high-contrast wallpapers, animal prints, or typography. On flat single-color fills, refraction is invisible.
- **Clean Destruction**: Always call `instance.destroy()` in React cleanup to prevent WebGL context leaks.
- **Hardware Acceleration**: LiquidGlass utilizes WebGL2/WebGL1 contexts. Ensure viewport dimensions and canvas DPR match for maximum crispness.
