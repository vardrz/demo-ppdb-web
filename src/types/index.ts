export interface CalonSiswa {
  namaLengkap: string
  nik: string
  tempatLahir: string
  tanggalLahir: string
  jenisKelamin: '' | 'L' | 'P'
  agama: string
  anakKe: number | ''
  jumlahSaudara: number | ''
  bahasaSehariHari: string
  beratBadan: number | ''
  tinggiBadan: number | ''
  golonganDarah: '' | 'A' | 'B' | 'AB' | 'O' | '-'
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
  wali: OrangTuaItem | null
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
  skhun: FileData | null
  kps: FileData | null
  kip: FileData | null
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
  | { type: 'UPDATE_BERKAS'; payload: { key: string; value: FileData } }
  | { type: 'SET_SUBMITTING'; payload: boolean }
  | { type: 'SET_RESULT'; payload: RegistrationResult }
  | { type: 'RESET' }

export interface RegistrationState {
  currentStep: WizardStep
  data: CalonSiswa
  submitting: boolean
  result: RegistrationResult | null
}

export const initialFileData: FileData = {
  file: null,
  preview: null,
  name: '',
  size: 0,
  valid: true,
}

export const initialOrangTuaItem: OrangTuaItem = {
  nama: '',
  nik: '',
  pekerjaan: '',
  penghasilan: '',
  noHp: '',
}

export const initialAlamat: Alamat = {
  jalan: '',
  rt: '',
  rw: '',
  kelurahan: '',
  kecamatan: '',
  kota: '',
  provinsi: '',
  kodePos: '',
}

export const initialState: RegistrationState = {
  currentStep: 1,
  data: {
    namaLengkap: '',
    nik: '',
    tempatLahir: '',
    tanggalLahir: '',
    jenisKelamin: '',
    agama: '',
    anakKe: '',
    jumlahSaudara: '',
    bahasaSehariHari: '',
    beratBadan: '',
    tinggiBadan: '',
    golonganDarah: '',
    alamat: { ...initialAlamat },
    orangTua: {
      ayah: { ...initialOrangTuaItem },
      ibu: { ...initialOrangTuaItem },
      wali: null,
    },
    berkas: {
      kk: { ...initialFileData },
      aktaKelahiran: { ...initialFileData },
      ijazah: { ...initialFileData },
      foto: { ...initialFileData },
      skhun: null,
      kps: null,
      kip: null,
    },
    jarakKeSekolah: 0,
    koordinatRumah: { lat: 0, lng: 0 },
  },
  submitting: false,
  result: null,
}
