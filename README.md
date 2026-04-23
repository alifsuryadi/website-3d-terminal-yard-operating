# Terminal Yard Operating

3D interactive landing page untuk **Terminal Yard Operating** — perusahaan logistik truk otonom berbasis AI.

## Tech Stack

| Teknologi | Versi | Kegunaan |
|---|---|---|
| Next.js | 16 (App Router) | Framework utama |
| React | 19 | UI runtime |
| Three.js | 0.170 | 3D engine |
| @react-three/fiber | 9 | React wrapper untuk Three.js |
| @react-three/drei | 10 | Helpers R3F (OrthographicCamera, dll.) |
| GSAP + ScrollTrigger | 3.12 | Animasi scroll (hero pin, reveal) |
| Framer Motion | 11 | Animasi teks & UI |
| Lenis | 1.1 | Smooth scroll |
| Tailwind CSS | 3.4 | Styling |
| TypeScript | 5 | Type safety |

## Sections

```
1. Hero       — Semi-truck 3D di jembatan highway, langit sunset shader, scroll-driven
2. AI Network — Neural network nodes animasi 3D, background hitam
3. Yard View  — Tampilan orthographic overhead, wireframe truck cyan glowing
4. Operations — Schematic terminal yard top-down, truck bergerak real-time
5. YOS        — Background hijau, huruf YOS besar dengan spring animation
```

## Struktur Folder

```
src/
├── app/
│   ├── layout.tsx          # Root layout + SmoothScrollProvider
│   ├── page.tsx            # Merakit semua 5 section
│   └── globals.css
├── components/
│   ├── layout/
│   │   └── Navbar.tsx      # Header nav + logo
│   ├── sections/           # 5 section halaman
│   ├── three/
│   │   ├── scenes/         # R3F Canvas per section (ssr: false)
│   │   ├── models/         # Geometri 3D (SemiTruck, WireframeTruck, dll.)
│   │   └── environment/    # SunsetSky shader
│   └── ui/
│       └── AnimatedText.tsx # framer-motion scroll reveal wrapper
├── providers/
│   └── SmoothScrollProvider.tsx  # Lenis + GSAP ScrollTrigger sync
└── lib/
    ├── gsap.ts             # Registrasi plugin GSAP terpusat
    └── constants.ts        # Warna & konstanta brand
```

## Menjalankan Project

```bash
# Install dependencies
npm install

# Development server (http://localhost:3000)
npm run dev

# Build production
npm run build

# Start production server
npm start
```

## Catatan Teknis

- **Semua objek 3D** dibuat dari geometri primitif Three.js (BoxGeometry, CylinderGeometry, dll.) — tidak ada file GLTF/GLB eksternal
- **SSR disabled** untuk semua Canvas: setiap scene menggunakan `dynamic(() => import(...), { ssr: false })`
- **`transpilePackages: ['three']`** di `next.config.ts` wajib ada — tanpa ini build akan gagal
- **r3f v9** membutuhkan React 19 (r3f v8 tidak kompatibel dengan Turbopack Next.js 16)
- Hero section di-pin selama 3× tinggi viewport menggunakan GSAP ScrollTrigger scrub

## Lisensi

Private — © 2026 Terminal Yard Operating. All rights reserved.
