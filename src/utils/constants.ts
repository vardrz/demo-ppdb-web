import type { WizardStep } from '@/types'

export const SCHOOL_COORDINATE = { lat: -6.2088, lng: 106.8456 }

export const SCHOOL_NAME = 'SMA Negeri 1 Jakarta'

export const MAX_FILE_SIZE = 2 * 1024 * 1024

export const ACCEPTED_FILE_TYPES = ['image/jpeg', 'image/png', 'application/pdf']

export const STEPS: { id: WizardStep; label: string }[] = [
  { id: 1, label: 'Data Diri' },
  { id: 2, label: 'Alamat & Jarak' },
  { id: 3, label: 'Data Orang Tua' },
  { id: 4, label: 'Upload Berkas' },
  { id: 5, label: 'Review & Daftar' },
]

export const AGAMA_OPTIONS = [
  'Islam',
  'Kristen',
  'Katolik',
  'Buddha',
  'Hindu',
  'Konghucu',
]

export const GOLONGAN_DARAH_OPTIONS = ['A', 'B', 'AB', 'O', '-'] as const

export const PENGHASILAN_OPTIONS = [
  { value: '<1jt', label: 'Kurang dari Rp1.000.000' },
  { value: '1-3jt', label: 'Rp1.000.000 - Rp3.000.000' },
  { value: '3-5jt', label: 'Rp3.000.000 - Rp5.000.000' },
  { value: '5-10jt', label: 'Rp5.000.000 - Rp10.000.000' },
  { value: '>10jt', label: 'Lebih dari Rp10.000.000' },
]

export const BERKAS_LABELS: Record<string, string> = {
  kk: 'Kartu Keluarga',
  aktaKelahiran: 'Akta Kelahiran',
  ijazah: 'Ijazah',
  foto: 'Pas Foto 4x6',
  skhun: 'SKHUN',
  kps: 'KPS',
  kip: 'KIP',
}
