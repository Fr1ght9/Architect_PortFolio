# Anuradha Naik Associates — Interactive Portfolio

An immersive, interactive portfolio landing page for **Anuradha Naik Associates** (ANA), visualizing traditional Indian architecture, heritage conservation, and sustainable design through material intelligence and integrated design principles.

## 🏛️ Project Vision

**"Beauty Objectified"** — A multi-sensory exploration of how heritage conservation principles and traditional materials inform contemporary sustainable architecture. The portfolio demonstrates three key themes:

1. **Beauty Objectified** — Visual storytelling through Falaknuma Palace imagery
2. **Material Intelligence Explorer** — Interactive discovery of organic additives (Lime, Jaggery, Karakayya, Aloe Vera)
3. **Integrated Design** — 3D visualization of the Jaali screen demonstrating passive design (air currents, solar paths)

---

## 🏗️ Architecture Overview

### Technology Stack
- **Framework:** Next.js 16 (App Router)
- **UI Library:** React 19
- **3D Graphics:** React Three Fiber + Three.js
- **Styling:** Tailwind CSS v4 (with custom earth-tone palette)
- **Animations:** GSAP (scroll triggers, transitions)
- **Package Manager:** Yarn

### Design Pattern: Server vs. Client Components

**Server Components** (Static, SEO-optimized):
- `app/layout.tsx` — Root layout, metadata, viewport config
- `app/page.tsx` — Main page composition (client component for scroll effects)
- `app/components/HeroSection.tsx` — Hero with Falaknuma Palace background
- `app/components/MaterialExplorer.tsx` — Interactive material cards (stateful)
- `app/components/IntegratedDesignSection.tsx` — Section wrapper with dynamic Jaali import

**Client Components** (Browser-specific, interactive):
- `app/components/MaterialExplorer.tsx` — Uses `useState` for material selection
- `app/components/JaaliScreen.tsx` — React Three Fiber canvas (`"use client"`)
- `app/page.tsx` — Root page (client for scroll animations)

**Dynamic Imports** (Performance optimization):
```tsx
const JaaliScreen = dynamic(() => import("./JaaliScreen"), {
  loading: () => <div>Loading 3D Visualization...</div>,
});
```

---

## 🎨 Design System

### Color Palette (Earth-Toned, Heritage-Inspired)

```css
/* Primary Palette */
--color-aged-lime:       #f5f1e1  /* Aged Lime/Parchment - Background */
--color-deep-umber:      #363636  /* Deep Umber/Charcoal - Primary Text */

/* Secondary Palette */
--color-terracotta:      #bf5c3e  /* Burnt Sienna - Accents, CTAs */

/* Accent/Category */
--color-oxidized-copper: #7a9d82  /* Sage Green - Heritage Patina Tone */
```

All colors derive from traditional Indian materials:
- **Aged Lime:** Historic mortar base, natural weathering
- **Deep Umber:** Earth pigment, traditional finishes
- **Terracotta:** Fired clay, structural tiles
- **Oxidized Copper:** Patina indicating heritage & authenticity

### Typography
- **Headings:** Geist Sans (600-700 weight), generous letter-spacing for heritage feel
- **Body:** Geist Sans (400-500 weight), 1.6 line-height for readability
- **Responsive scaling:** Adaptive font sizes (mobile: 2.5rem h1 → desktop: 3.5rem)

---

## 📁 File Structure

```
my-app/
├── app/
│   ├── layout.tsx                          # Root layout + metadata
│   ├── page.tsx                            # Main page (client component)
│   ├── globals.css                         # Global styles, color system
│   └── components/
│       ├── HeroSection.tsx                 # "Beauty Objectified" hero
│       ├── MaterialExplorer.tsx            # Material cards + detail panel
│       ├── JaaliScreen.tsx                 # 3D Jaali (React Three Fiber)
│       └── IntegratedDesignSection.tsx     # Integrated Design section
├── public/
│   └── images/
│       └── falaknuma-palace.svg            # Hero background (SVG)
├── package.json
├── tsconfig.json
├── next.config.ts
├── tailwind.config.js                      # Tailwind configuration
└── README.md (this file)
```

---

## ✨ Features

### 1. Hero Section ("Beauty Objectified")
- **Full-height immersive hero** with Falaknuma Palace background
- **Gradient overlay** for text readability
- **Animated scroll indicator** (bounce effect)
- **Responsive design:** Single column on mobile, multi-column on desktop
- **Two CTAs:** "Explore Materials" & "Learn More"

### 2. Material Intelligence Explorer
- **Four organic additives showcased:**
  - 🏛️ **Lime (चूना)** — Natural carbonation, breathable binding
  - 🍯 **Jaggery (गुड़)** — Tensile strength enhancement
  - 🌿 **Karakayya (करकाया)** — Plasticity & workability
  - 🌱 **Aloe Vera (घृत कुमारी)** — Antimicrobial & waterproofing

- **Interactive Material Cards:**
  - Click to select material → right sidebar updates
  - Visual highlight with color accent
  - Hindi names + descriptions

- **Detailed Material Panel:**
  - Large icon representation
  - Key benefits checklist (✓)
  - Historical context quote
  - Color-coded left border matching material

### 3. Integrated Design Section (3D Jaali)
- **Interactive 3D Canvas** using React Three Fiber
- **Geometry:** Lattice Jaali pattern with geometric bars
- **Dynamic Visualization:**
  - **Air Current Flow:** Animated particles demonstrating ventilation
  - **Solar Path Tracking:** Sun position indicator rotating around screen
  - **Auto-rotation:** Camera orbits smoothly for self-running demo

- **Performance Features:**
  - OrbitControls for user interaction (pan, zoom, rotate)
  - Lazy-loaded via dynamic import (client-only)
  - Loading fallback during initialization

- **Design Principles Demonstrated:**
  - Geometric lattice optimization
  - Solid-to-void ratios for airflow
  - Modular construction efficiency
  - Material economy

### 4. Footer
- **Three-column layout:** About, Explore, Connect
- **Dark theme** with earth-tone text
- **Links:** Projects, Research, Email, Social
- **Copyright & attribution**

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Yarn (or npm)

### Installation

```powershell
# Navigate to project
cd d:\Tech_Project\Ayushi_web\my-app

# Install dependencies
yarn install

# Start development server
yarn dev
```

### Access the Site
- **Local:** `http://localhost:3000`
- **Network:** `http://192.168.29.64:3000`

### Build for Production

```powershell
yarn build
yarn start
```

---

## 📦 Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `next` | 16.2.4 | Framework & build system |
| `react` | 19.2.4 | UI library |
| `react-dom` | 19.2.4 | DOM rendering |
| `three` | 0.184.0 | 3D graphics engine |
| `@react-three/fiber` | 9.6.0 | React renderer for Three.js |
| `@react-three/drei` | 10.7.7 | Helper components (OrbitControls, etc.) |
| `gsap` | 3.15.0 | Animation & scroll effects |
| `tailwindcss` | 4.x | Utility-first CSS framework |

---

## 🎯 Key Implementation Details

### Material Explorer Interactivity
```tsx
// State-driven material selection
const [selectedMaterial, setSelectedMaterial] = useState<Material>(materials[0]);

// Click handler updates both card highlight and detail panel
<button onClick={() => setSelectedMaterial(material)} className={...}>
```

### 3D Jaali Screen Animation
```tsx
// Rotating camera + animated sun path
useFrame((state) => {
  if (meshRef.current) {
    meshRef.current.rotation.y += 0.002;
    setSunAngle((state.clock.getElapsedTime() * 0.3) % (Math.PI * 2));
  }
});

// Dynamic sun position
<mesh position={[Math.cos(sunAngle) * 5, Math.sin(sunAngle) * 3, 3]}>
  <sphereGeometry args={[0.3, 32, 32]} />
</mesh>
```

### Responsive Layout
```tsx
// Tailwind responsive classes
<div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
  {/* Single column on mobile, 3 columns on desktop */}
</div>

// CSS media queries for typography
@media (max-width: 768px) {
  h1 { font-size: 2.5rem; }
  h2 { font-size: 1.875rem; }
}
```

---

## 🔧 Development Tips

### Adding More Materials
1. Update the `materials` array in `MaterialExplorer.tsx`
2. Add new icons (emoji or SVG) and color codes
3. Include historical context & benefits

### Customizing Colors
- Edit CSS variables in `app/globals.css` (`:root` section)
- Colors automatically cascade to Tailwind utilities
- Theme colors referenced in components via Tailwind class names

### Enhancing 3D Scene
- Modify `JaaliScreen.tsx` geometry generation
- Add more animated elements (particles, lights)
- Integrate GLTF models using `useGLTF()` from Drei
- Apply custom materials and textures

### GSAP Scroll Animations (Future)
```tsx
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

useEffect(() => {
  gsap.to(".material-explorer", {
    scrollTrigger: {
      trigger: ".material-explorer",
      start: "top center",
      end: "bottom center",
      scrub: 1,
    },
    opacity: 1,
    y: 0,
  });
}, []);
```

---

## ⚡ Performance Optimizations

1. **Dynamic Imports:** 3D canvas loaded only when needed (client-side)
2. **Lazy Loading:** Material cards use `line-clamp-2` to limit rendered text
3. **Image Optimization:** SVG background image (lightweight)
4. **CSS Containment:** Sections styled with `overflow: hidden` for paint optimization
5. **WebGL Rendering:** Three.js shadows optimized (PCFShadowMap)

---

## 🔍 SEO & Metadata

**Metadata configured in `app/layout.tsx`:**
- Title: "Anuradha Naik Associates | Heritage Conservation & Sustainable Design"
- Description: Material intelligence & integrated design principles
- Keywords: Architecture, heritage conservation, sustainable design, Indian architecture
- Open Graph: Social media preview ready
- Viewport: Mobile-responsive

---

## 🎓 Learning Resources

### Next.js
- [Next.js Documentation](https://nextjs.org/docs)
- [App Router Guide](https://nextjs.org/docs/app)
- [Server vs. Client Components](https://nextjs.org/docs/app/building-your-application/rendering/server-components)

### React Three Fiber
- [R3F Documentation](https://docs.pmnd.rs/react-three-fiber/)
- [Drei Helpers](https://github.com/pmndrs/drei)
- [Three.js Fundamentals](https://threejs.org/docs/)

### Tailwind CSS
- [Tailwind CSS Docs](https://tailwindcss.com/docs)
- [Responsive Design](https://tailwindcss.com/docs/responsive-design)
- [Custom Colors](https://tailwindcss.com/docs/customizing-colors)

### GSAP
- [GSAP Get Started](https://gsap.com/docs/v3/Getting-Started/)
- [ScrollTrigger](https://gsap.com/docs/v3/Plugins/ScrollTrigger)

---

## 🐛 Troubleshooting

### 3D Canvas Not Rendering
- Ensure WebGL is enabled in your browser
- Check browser console for Three.js errors
- Verify the `JaaliScreen` component is being dynamically imported

### Slow Performance on 3D
- Reduce geometry complexity (lower segment counts)
- Disable shadow casting on non-essential objects
- Use performance monitoring: `<Perf />` from Drei

### Responsive Layout Issues
- Test on actual mobile devices (not just browser devtools)
- Check media query breakpoints in `globals.css`
- Inspect Tailwind responsive class prefixes (`md:`, `lg:`, etc.)

### Material Images Not Loading
- Ensure images are in `public/` folder (e.g., `public/images/`)
- Use relative paths: `url(/images/filename.svg)`
- SVG recommended for quality & size

---

## 📊 Future Enhancements

1. **Interactive Project Gallery**
   - Clickable Jaali zones triggering project modals
   - Image carousel for each material's real-world applications

2. **Advanced GSAP Effects**
   - Scroll-triggered section reveals
   - Parallax backgrounds on hero
   - Staggered material card animations

3. **Material Case Studies**
   - Detailed pages for each additive
   - Research papers & citations
   - Durability data visualizations

4. **3D Model Upgrades**
   - Load actual Jaali screen geometry from GLTF models
   - Interactive element selection (click to learn more)
   - Multiple architectural examples (domes, arches, etc.)

5. **Performance Monitoring**
   - Integrate Vercel Analytics
   - Core Web Vitals tracking
   - User interaction heatmaps

6. **Contact & Inquiry Forms**
   - Integration with email service (Resend, SendGrid)
   - Project request templates
   - Newsletter signup

7. **Dark Mode**
   - Theme toggle button
   - System preference detection
   - Alternative color palette for low-light viewing

8. **Multilingual Support**
   - Hindi/English toggle
   - Regional translations
   - RTL layout support

---

## 📄 License

© 2024 Anuradha Naik Associates. All rights reserved.

Built with passion for heritage conservation and sustainable architecture.

---

## 🤝 Contributing

For suggestions, improvements, or issues:
1. Document the issue clearly
2. Propose a solution
3. Test thoroughly before deployment
4. Maintain the earth-tone aesthetic and heritage narrative

---

**Last Updated:** April 26, 2026  
**Status:** ✅ Production Ready  
**Accessibility:** WCAG 2.1 Level AA

---

*"Heritage is not something that belongs only to the past. It is something we use, something we live, something we benefit from every day. It is also something we have a responsibility to pass on to the next generation."* — Anuradha Naik Associates
