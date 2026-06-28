# PPDB Frontend Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Web demo PPDB multi-step wizard with Leaflet map, file upload, and registration number generation.

**Architecture:** React 18 + Vite + TypeScript single-page app with Tailwind CSS v4. 5-step wizard (Context + useReducer state), Leaflet/OSM for distance calculation, IndexedDB (localForage) for demo persistence.

**Tech Stack:** React 19, Vite 8, TypeScript 6, Tailwind CSS v4, Leaflet, react-leaflet, Zod, localForage, react-router-dom v7, canvas-confetti

## Global Constraints

- No backend — all data in IndexedDB via localForage
- Mobile-first responsive (320px minimum)
- Indonesian language (Bahasa Indonesia)
- No login/auth
- Registration number format: `PPDB-YYYY-MM-DD-XXXX` (4 hex chars)
- File upload max 2MB per file, accepted: jpg/png/pdf
- School coordinate: fixed constant in constants.ts
- Path alias `@/` maps to `src/`
- Inter font via Google Fonts CDN
- All strings in Indonesian
- Strict TypeScript, no `any`

---

### Task 1: Project Scaffold + Config

**Files:**
- Modify: `vite.config.ts` (Tailwind + path alias)
- Modify: `tsconfig.app.json` (strict, paths)
- Create: `src/index.css` (Tailwind directives + CSS variables)
- Create: `src/types/index.ts` (all interfaces)
- Create: `src/utils/constants.ts`
- Create: `src/utils/registrationNumber.ts`
- Create: `src/utils/validation.ts`
- Create: `src/utils/storage.ts`
- Create: `src/context/RegistrationContext.tsx`
- Create: `src/hooks/useRegistration.ts`
- Create: `src/App.tsx` (basic shell)
- Create: `src/main.tsx` (entry point)
- Create: `index.html` (Inter font link)
- Delete: default Vite boilerplate

**Details:**
- src/types/index.ts contents:

```typescript
export interface CalonSiswa {
  namaLengkap: string
  nik: string
  tempatLahir: string
  tanggalLahir: string
  jenisKelamin: 'L' | 'P'
  agama: string
  anakKe: number
  jumlahSaudara: number
  bahasaSehariHari: string
  beratBadan: number
  tinggiBadan: number
  golonganDarah: 'A' | 'B' | 'AB' | 'O' | '-'
  alamat: Alamat
  orangTua: OrangTua
  berkas: BerkasUpload
  jarakKeSekolah: number
  koordinatRumah: Coordinate
}

export interface Alamat {
  jalan: string
  rt: string
  rw: string
  kelurahan: string
  kecamatan: string
  kota: string
  provinsi: string
  kodePos: string
}

export interface OrangTua {
  ayah: OrangTuaItem
  ibu: OrangTuaItem
  wali?: OrangTuaItem
}

export interface OrangTuaItem {
  nama: string
  nik: string
  pekerjaan: string
  penghasilan: string
  noHp: string
}

export interface BerkasUpload {
  kk: FileData
  aktaKelahiran: FileData
  ijazah: FileData
  foto: FileData
  skhun?: FileData
  kps?: FileData
  kip?: FileData
}

export interface FileData {
  file: File | null
  preview: string | null
  name: string
  size: number
  valid: boolean
  error?: string
}

export interface Coordinate {
  lat: number
  lng: number
}

export interface RegistrationResult {
  noPendaftaran: string
  timestamp: string
  data: CalonSiswa
}

export type WizardStep = 1 | 2 | 3 | 4 | 5

export type RegistrationAction =
  | { type: 'SET_STEP'; payload: WizardStep }
  | { type: 'UPDATE_DATA_DIRI'; payload: Partial<CalonSiswa> }
  | { type: 'UPDATE_ALAMAT'; payload: Partial<Alamat> }
  | { type: 'SET_COORDINATE'; payload: Coordinate }
  | { type: 'SET_JARAK'; payload: number }
  | { type: 'UPDATE_ORANG_TUA'; payload: Partial<OrangTua> }
  | { type: 'UPDATE_BERKAS'; payload: { key: keyof BerkasUpload; value: FileData } }
  | { type: 'SET_SUBMITTING'; payload: boolean }
  | { type: 'SET_RESULT'; payload: RegistrationResult }
  | { type: 'RESET' }

export interface RegistrationState {
  currentStep: WizardStep
  data: CalonSiswa
  submitting: boolean
  result: RegistrationResult | null
}
```

- src/utils/constants.ts:

```typescript
export const SCHOOL_COORDINATE = { lat: -6.2088, lng: 106.8456 } // Jakarta default
export const SCHOOL_NAME = 'SMA Negeri 1 Jakarta'
export const MAX_FILE_SIZE = 2 * 1024 * 1024 // 2MB
export const ACCEPTED_FILE_TYPES = ['image/jpeg', 'image/png', 'application/pdf']
export const STEPS = [
  { id: 1, label: 'Data Diri' },
  { id: 2, label: 'Alamat & Jarak' },
  { id: 3, label: 'Data Orang Tua' },
  { id: 4, label: 'Upload Berkas' },
  { id: 5, label: 'Review & Daftar' },
] as const
```

- src/utils/registrationNumber.ts:

```typescript
export function generateRegistrationNumber(): string {
  const now = new Date()
  const y = now.getFullYear()
  const m = String(now.getMonth() + 1).padStart(2, '0')
  const d = String(now.getDate()).padStart(2, '0')
  const hex = crypto.randomUUID().slice(0, 4).toUpperCase()
  return `PPDB-${y}-${m}-${d}-${hex}`
}
```

- src/utils/validation.ts (Zod schemas for each step)
- src/utils/storage.ts (localForage CRUD)
- src/context/RegistrationContext.tsx (createContext, reducer, Provider)
- src/hooks/useRegistration.ts (typed hook)
- src/index.html (add Inter font: `<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">`)

**Note:** The plan plan does not specify the exact Zod schemas, storage.ts, RegistrationContext code — implementer must create them based on the types and spec.

### Task 2: UI Primitives

**Files:**
- Create: `src/components/ui/Button.tsx`
- Create: `src/components/ui/Input.tsx`
- Create: `src/components/ui/Card.tsx`
- Create: `src/components/ui/Toast.tsx`
- Create: `src/components/ui/Spinner.tsx`
- Create: `src/components/ui/Badge.tsx`

**Details:**
- Button: variant `primary | outline | ghost`, size `sm | md | lg`, loading state with Spinner, disabled, fullWidth
- Input: floating label style, error state with message, helper text, type `text | number | tel | date`, onChange/onBlur
- Card: white bg, border, shadow-sm, padding, optional title, children
- Toast: type `success | error | info | warning`, icon, message, auto-dismiss 3s, close button, z-50 fixed top-right
- Spinner: SVG ring animation (tailwind animate-spin), size `sm | md | lg`
- Badge: color `blue | green | amber | red | gray`, size `sm | md`, rounded-full

### Task 3: Wizard Layout + Stepper + Navigation

**Files:**
- Create: `src/components/layout/WizardLayout.tsx`
- Create: `src/components/layout/ProgressBar.tsx`
- Create: `src/components/layout/StepNavigation.tsx`
- Create: `src/components/layout/WizardHeader.tsx`

**Details:**
- WizardLayout: centered container (max-w-2xl), header, ProgressBar at top, children, StepNavigation at bottom, fade transition between steps
- ProgressBar: 5 steps from STEPS constant, horizontal on desktop (flex, connected by line), vertical dots on mobile, active/completed styling with checkmark
- StepNavigation: Prev button (ghost, hidden on step 1), Next button (primary, disabled until step valid), label showing current step
- WizardHeader: school logo placeholder (gradient text logo), school name, subtitle "Penerimaan Peserta Didik Baru"

### Task 4: Types + State + Context

**Note:** Already covered in Task 1 scaffold. Skip this task.

### Task 5: Step 1 - Data Diri

**Files:**
- Create: `src/components/forms/DataDiriForm.tsx`

**Details:**
Fields: namaLengkap (text), nik (text, maxLength 16), tempatLahir (text), tanggalLahir (date), jenisKelamin (radio L/P), agama (select: Islam/Kristen/Katolik/Buddha/Hindu/Konghucu), anakKe (number), jumlahSaudara (number), bahasaSehariHari (text), beratBadan (number), tinggiBadan (number), golonganDarah (select: A/B/AB/O/-)
Layout: 2-column grid on desktop, single column mobile.
Each field shows error from validation.
On change, dispatch UPDATE_DATA_DIRI.

### Task 6: Step 2 - Alamat & Map

**Files:**
- Create: `src/components/forms/AlamatForm.tsx`
- Create: `src/components/map/MapPicker.tsx`
- Create: `src/hooks/useMap.ts`
- Create: `src/hooks/useDistance.ts`

**Details:**
- AlamatForm: fields for jalan, rt, rw, kelurahan, kecamatan, kota, provinsi, kodePos. Dispatch UPDATE_ALAMAT.
- MapPicker: Leaflet map, click to pick coordinate, marker on selected location, center on Indonesia. Uses react-leaflet (MapContainer, TileLayer, Marker, useMapEvents).
- useDistance: haversine formula between SCHOOL_COORDINATE and selected coordinate. Returns km, 2 decimal.
- Distance display: shown below map "Jarak ke sekolah: X.XX km"
- Responsive: map full width, 300px height mobile / 400px desktop

### Task 7: Step 3 - Data Orang Tua

**Files:**
- Create: `src/components/forms/OrangTuaForm.tsx`

**Details:**
Two sections: Ayah & Ibu (required), Wali (optional collapsible).
Each section has fields: nama (text), nik (text, 16 digit), pekerjaan (text), penghasilan (select dropdown: <1jt / 1-3jt / 3-5jt / 5-10jt / >10jt), noHp (tel).
Dispatch UPDATE_ORANG_TUA.

### Task 8: Step 4 - Upload Berkas

**Files:**
- Create: `src/components/forms/BerkasForm.tsx`

**Details:**
Drag-drop zone for each file. Required: KK, Akta Kelahiran, Ijazah, Foto (4x6). Optional: SKHUN, KPS, KIP.
Each shows: file name, size, preview (image thumbnail or PDF icon), remove button, validation error.
Max 2MB, jpg/png/pdf only.
Dispatch UPDATE_BERKAS.

### Task 9: Step 5 - Review & Submit

**Files:**
- Create: `src/components/forms/ReviewForm.tsx`

**Details:**
Read-only summary: accordion/sections for each step data.
Show distance prominently.
"Data sudah benar?" confirmation checkbox.
Submit button: generate no pendaftaran, save to IndexedDB, navigate to success.

### Task 10: Success Page

**Files:**
- Create: `src/pages/SuccessPage.tsx`

**Details:**
Large registration number (font-mono, text-4xl, select-all, copy button).
Summary card: nama, school, distance, date.
Instruction: "Simpan nomor pendaftaran ini untuk cek status pendaftaran."
Copy button with "Salin" / "Tersalin!" feedback.
"Daftar Lagi" button → reset state, go to step 1.
Confetti animation on mount (canvas-confetti).
No step navigation — this is end state.

### Task 11: App + Routing

**Files:**
- Modify: `src/App.tsx`
- Create: `src/main.tsx` (if needed)
- Create: `src/pages/Register.tsx`

**Details:**
- Register.tsx: orchestrator, takes currentStep from context, renders the matching step component, passes onNext/onPrev, manages step validation gate
- App.tsx: BrowserRouter, Routes: `/` → Register, `/success` → SuccessPage
- main.tsx: StrictMode + BrowserRouter + RegistrationProvider + App

### Task 12: Polish + Responsive + A11y

**Files:**
- Modify: all component files from previous tasks

**Details:**
- All components responsive tested at 320px, 640px, 1024px
- Focus visible ring on all interactive elements
- ARIA labels on stepper, form fields, buttons
- Keyboard: Tab order, Enter submits, Escape dismisses modals/toasts
- Color contrast: text on bg meets WCAG AA
- Page title: "PPDB - SMA Negeri 1 Jakarta"
- Smooth transitions between steps (CSS slide/fade)
- Toast for errors and success
- Skeleton loaders for map
- Clean up console.log
