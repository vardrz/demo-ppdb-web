import { z } from 'zod'

export const step1Schema = z.object({
  namaLengkap: z.string().min(2, 'Nama minimal 2 karakter'),
  nik: z.string().length(16, 'NIK harus 16 digit'),
  tempatLahir: z.string().min(1, 'Tempat lahir wajib diisi'),
  tanggalLahir: z.string().min(1, 'Tanggal lahir wajib diisi').refine(
    (val) => !isNaN(Date.parse(val)),
    'Format tanggal tidak valid'
  ),
  jenisKelamin: z.enum(['L', 'P'], { message: 'Pilih jenis kelamin' }),
  agama: z.string().min(1, 'Pilih agama'),
  anakKe: z.number({ message: 'Wajib diisi' }).min(1).max(20),
  jumlahSaudara: z.number({ message: 'Wajib diisi' }).min(0).max(30),
  bahasaSehariHari: z.string().min(1, 'Wajib diisi'),
  beratBadan: z.number({ message: 'Wajib diisi' }).min(1).max(300),
  tinggiBadan: z.number({ message: 'Wajib diisi' }).min(20).max(300),
  golonganDarah: z.enum(['A', 'B', 'AB', 'O', '-'], { message: 'Pilih golongan darah' }),
})

export const alamatSchema = z.object({
  jalan: z.string().min(3, 'Alamat jalan minimal 3 karakter'),
  rt: z.string().min(1, 'RT wajib diisi'),
  rw: z.string().min(1, 'RW wajib diisi'),
  kelurahan: z.string().min(1, 'Kelurahan wajib diisi'),
  kecamatan: z.string().min(1, 'Kecamatan wajib diisi'),
  kota: z.string().min(1, 'Kota wajib diisi'),
  provinsi: z.string().min(1, 'Provinsi wajib diisi'),
  kodePos: z.string().min(5, 'Kode pos minimal 5 digit'),
})

export const orangTuaItemSchema = z.object({
  nama: z.string().min(2, 'Nama minimal 2 karakter'),
  nik: z.string().length(16, 'NIK harus 16 digit'),
  pekerjaan: z.string().min(1, 'Pekerjaan wajib diisi'),
  penghasilan: z.string().min(1, 'Pilih penghasilan'),
  noHp: z.string().min(10, 'No HP minimal 10 digit').regex(/^[0-9]+$/, 'Hanya angka'),
})

export const coordinateSchema = z.object({
  lat: z.number().min(-90).max(90),
  lng: z.number().min(-180).max(180),
})

export function validateField(schema: z.ZodTypeAny, value: unknown): string | null {
  const result = schema.safeParse(value)
  if (!result.success) {
    const issues = 'issues' in result.error ? result.error.issues : (result.error as any).errors ?? []
    const first = issues[0]
    return first?.message ?? null
  }
  return null
}
