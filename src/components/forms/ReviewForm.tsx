import { useState, type FormEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Card } from '@/components/ui/Card'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { useRegistration } from '@/hooks/useRegistration'
import { generateRegistrationNumber } from '@/utils/registrationNumber'
import { saveResult, clearDraft } from '@/utils/storage'
import { BERKAS_LABELS, SCHOOL_NAME } from '@/utils/constants'
import type { RegistrationResult, FileData } from '@/types'

interface SectionProps {
  title: string
  defaultOpen?: boolean
  children: React.ReactNode
}

function Section({ title, defaultOpen = true, children }: SectionProps) {
  const [open, setOpen] = useState(defaultOpen)
  return (
    <Card className="!p-0 overflow-hidden">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors cursor-pointer"
      >
        <h3 className="text-lg font-semibold text-text">{title}</h3>
        <svg
          className={`w-5 h-5 text-text-muted transition-transform ${open ? 'rotate-180' : ''}`}
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={2}
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
        </svg>
      </button>
      {open && <div className="px-6 pb-6">{children}</div>}
    </Card>
  )
}

function Field({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="flex items-baseline gap-2">
      <span className="text-sm text-text-muted shrink-0 w-36">{label}</span>
      <span className="text-sm font-medium text-text">{(value ?? '').toString() || '-'}</span>
    </div>
  )
}

function FileRow({ fileKey, fileData }: { fileKey: string; fileData: FileData | null }) {
  const label = BERKAS_LABELS[fileKey] ?? fileKey
  const hasFile = fileData?.file !== null
  return (
    <div className="flex items-center justify-between py-1.5">
      <span className="text-sm text-text">{label}</span>
      <span className="flex items-center gap-2">
        {hasFile ? (
          <>
            <span className="text-sm text-text-muted truncate max-w-[180px]">{fileData!.name}</span>
            <Badge color="green">
              <svg className="w-3 h-3 mr-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
              Sudah
            </Badge>
          </>
        ) : (
          <Badge color="gray">Belum</Badge>
        )}
      </span>
    </div>
  )
}

const DATA_DIRI_FIELDS: { key: string; label: string }[] = [
  { key: 'namaLengkap', label: 'Nama Lengkap' },
  { key: 'nik', label: 'NIK' },
  { key: 'tempatLahir', label: 'Tempat Lahir' },
  { key: 'tanggalLahir', label: 'Tanggal Lahir' },
  { key: 'jenisKelamin', label: 'Jenis Kelamin' },
  { key: 'agama', label: 'Agama' },
  { key: 'anakKe', label: 'Anak Ke' },
  { key: 'jumlahSaudara', label: 'Jumlah Saudara' },
  { key: 'bahasaSehariHari', label: 'Bahasa Sehari-hari' },
  { key: 'beratBadan', label: 'Berat Badan' },
  { key: 'tinggiBadan', label: 'Tinggi Badan' },
  { key: 'golonganDarah', label: 'Golongan Darah' },
]

const JK_MAP: Record<string, string> = { L: 'Laki-laki', P: 'Perempuan' }

const ALAMAT_FIELDS: { key: string; label: string }[] = [
  { key: 'jalan', label: 'Jalan' },
  { key: 'rt', label: 'RT' },
  { key: 'rw', label: 'RW' },
  { key: 'kelurahan', label: 'Kelurahan' },
  { key: 'kecamatan', label: 'Kecamatan' },
  { key: 'kota', label: 'Kota/Kabupaten' },
  { key: 'provinsi', label: 'Provinsi' },
  { key: 'kodePos', label: 'Kode Pos' },
]

const FILE_KEYS = ['kk', 'aktaKelahiran', 'ijazah', 'foto', 'skhun', 'kps', 'kip'] as const

export function ReviewForm() {
  const { state, dispatch } = useRegistration()
  const navigate = useNavigate()
  const [confirmed, setConfirmed] = useState(false)
  const [showError, setShowError] = useState(false)
  const submitting = state.submitting

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    if (!confirmed) {
      setShowError(true)
      return
    }
    setShowError(false)
    dispatch({ type: 'SET_SUBMITTING', payload: true })

    try {
      const noPendaftaran = generateRegistrationNumber()
      const result: RegistrationResult = {
        noPendaftaran,
        timestamp: new Date().toISOString(),
        data: state.data,
      }
      await saveResult(result)
      await clearDraft()
      dispatch({ type: 'SET_RESULT', payload: result })
      navigate('/success')
    } catch {
      dispatch({ type: 'SET_SUBMITTING', payload: false })
    }
  }

  const { data } = state
  const jk = JK_MAP[data.jenisKelamin] || data.jenisKelamin || '-'

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Section title="Data Diri">
        <div className="space-y-2">
          {DATA_DIRI_FIELDS.map(({ key, label }) => {
            const raw = (data as unknown as Record<string, unknown>)[key]
            let value: string | number = (raw ?? '') as string | number
            if (key === 'jenisKelamin') value = jk
            if (key === 'anakKe' || key === 'jumlahSaudara' || key === 'beratBadan' || key === 'tinggiBadan') {
              value = value === '' || value === 0 ? '-' : value
            }
            return <Field key={key} label={label} value={value} />
          })}
        </div>
      </Section>

      <Section title="Alamat & Jarak">
        <div className="space-y-2">
          {ALAMAT_FIELDS.map(({ key, label }) => (
            <Field key={key} label={label} value={(data.alamat as unknown as Record<string, string>)[key]} />
          ))}
          <Field label="Latitude" value={data.koordinatRumah.lat} />
          <Field label="Longitude" value={data.koordinatRumah.lng} />
          <div className="mt-4 p-4 bg-primary/5 rounded-lg text-center">
            <p className="text-sm text-text-muted">Jarak ke {SCHOOL_NAME}</p>
            <p className="text-2xl font-bold text-primary mt-1">
              {data.jarakKeSekolah > 0 ? `${data.jarakKeSekolah.toFixed(2)} km` : 'Belum ditentukan'}
            </p>
          </div>
        </div>
      </Section>

      <Section title="Data Orang Tua">
        <div className="space-y-4">
          <div>
            <h4 className="text-sm font-semibold text-text mb-2">Ayah</h4>
            <OrangTuaFields data={data.orangTua.ayah} />
          </div>
          <div>
            <h4 className="text-sm font-semibold text-text mb-2">Ibu</h4>
            <OrangTuaFields data={data.orangTua.ibu} />
          </div>
          {data.orangTua.wali && (
            <div>
              <h4 className="text-sm font-semibold text-text mb-2">Wali</h4>
              <OrangTuaFields data={data.orangTua.wali} />
            </div>
          )}
        </div>
      </Section>

      <Section title="Upload Berkas">
        <div className="divide-y divide-border">
          {FILE_KEYS.map((key) => (
            <FileRow key={key} fileKey={key} fileData={data.berkas[key]} />
          ))}
        </div>
      </Section>

      <div className="pt-4 space-y-4">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={confirmed}
            onChange={(e) => {
              setConfirmed(e.target.checked)
              if (e.target.checked) setShowError(false)
            }}
            className="mt-0.5 h-4 w-4 rounded border-border text-primary focus:ring-primary/20"
          />
          <span className="text-sm text-text">
            Data yang saya isi sudah benar dan dapat dipertanggungjawabkan
          </span>
        </label>
        {showError && (
          <p className="text-sm text-error">Harap konfirmasi bahwa data yang diisi sudah benar</p>
        )}
        <Button type="submit" variant="primary" size="lg" fullWidth loading={submitting}>
          Daftar Sekarang
        </Button>
      </div>
    </form>
  )
}

function OrangTuaFields({ data }: { data: { nama: string; nik: string; pekerjaan: string; penghasilan: string; noHp: string } }) {
  return (
    <div className="space-y-1.5">
      <Field label="Nama Lengkap" value={data.nama} />
      <Field label="NIK" value={data.nik} />
      <Field label="Pekerjaan" value={data.pekerjaan} />
      <Field label="Penghasilan" value={data.penghasilan} />
      <Field label="Nomor HP" value={data.noHp} />
    </div>
  )
}
