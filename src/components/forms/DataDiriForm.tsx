import { useState, useCallback, type FormEvent, type FC } from 'react'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { useRegistration } from '@/hooks/useRegistration'
import { saveDraft } from '@/utils/storage'
import { AGAMA_OPTIONS, GOLONGAN_DARAH_OPTIONS } from '@/utils/constants'
import { step1Schema } from '@/utils/validation'

const NUMBER_FIELDS = new Set(['anakKe', 'jumlahSaudara', 'beratBadan', 'tinggiBadan'])

interface SelectFieldProps {
  label: string
  value: string | number
  options: { value: string; label: string }[]
  onChange: (value: string) => void
  onBlur: () => void
  error?: string
}

const SelectField: FC<SelectFieldProps> = ({ label, value, options, onChange, onBlur, error }) => (
  <div>
    <div className="relative">
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        className={`w-full rounded-lg border bg-white px-3 pb-2 pt-5 text-text outline-none transition-colors appearance-none cursor-pointer ${error ? 'border-error focus:ring-2 focus:ring-error/20' : 'border-border focus:border-primary focus:ring-2 focus:ring-primary/20'}`}
      >
        <option value="" disabled></option>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      <label
        className={`absolute left-3 top-1 text-xs pointer-events-none transition-colors ${error ? 'text-error' : 'text-text-muted'}`}
      >
        {label}
      </label>
    </div>
    {error && <p className="mt-1 text-sm text-error">{error}</p>}
  </div>
)

export function DataDiriForm() {
  const { state, dispatch } = useRegistration()
  const [errors, setErrors] = useState<Partial<Record<string, string>>>({})
  const [draftSaved, setDraftSaved] = useState(false)

  const handleChange = useCallback(
    (field: string, raw: string) => {
      const value = NUMBER_FIELDS.has(field) ? (raw === '' ? '' : parseInt(raw, 10)) : raw
      dispatch({ type: 'UPDATE_DATA_DIRI', payload: { [field]: value } })
    },
    [dispatch],
  )

  const handleBlur = useCallback(
    (field: string) => {
      const result = step1Schema.safeParse(state.data)
      if (!result.success) {
        const issues = 'issues' in result.error ? result.error.issues : (result.error as any).errors ?? []
        const found = issues.find((issue: any) => issue.path[0] === field)
        setErrors((prev) => ({ ...prev, [field]: found?.message ?? null }))
      } else {
        setErrors((prev) => ({ ...prev, [field]: undefined }))
      }
    },
    [state.data],
  )

  const handleSubmit = useCallback(
    (e: FormEvent) => {
      e.preventDefault()
      const result = step1Schema.safeParse(state.data)
      if (!result.success) {
        const fieldErrors: Record<string, string> = {}
        const issues = 'issues' in result.error ? result.error.issues : (result.error as any).errors ?? []
        for (const issue of issues) {
          const path = issue.path[0] as string
          if (!fieldErrors[path]) {
            fieldErrors[path] = issue.message
          }
        }
        setErrors(fieldErrors)
        return
      }
      dispatch({ type: 'SET_STEP', payload: 2 })
    },
    [state.data, dispatch],
  )

  const handleSaveDraft = useCallback(async () => {
    await saveDraft(state.data)
    setDraftSaved(true)
    setTimeout(() => setDraftSaved(false), 2000)
  }, [state.data])

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Input
            label="Nama Lengkap"
            name="namaLengkap"
            value={state.data.namaLengkap}
            onChange={(e) => handleChange('namaLengkap', e.target.value)}
            onBlur={() => handleBlur('namaLengkap')}
            error={errors.namaLengkap}
          />
        </div>

        <Input
          label="NIK"
          name="nik"
          maxLength={16}
          value={state.data.nik}
          onChange={(e) => handleChange('nik', e.target.value)}
          onBlur={() => handleBlur('nik')}
          error={errors.nik}
        />

        <Input
          label="Tempat Lahir"
          name="tempatLahir"
          value={state.data.tempatLahir}
          onChange={(e) => handleChange('tempatLahir', e.target.value)}
          onBlur={() => handleBlur('tempatLahir')}
          error={errors.tempatLahir}
        />

        <Input
          label="Tanggal Lahir"
          name="tanggalLahir"
          type="date"
          value={state.data.tanggalLahir}
          onChange={(e) => handleChange('tanggalLahir', e.target.value)}
          onBlur={() => handleBlur('tanggalLahir')}
          error={errors.tanggalLahir}
        />

        <div>
          <p className="text-xs text-text-muted mb-1.5">Jenis Kelamin</p>
          <div className="flex rounded-lg border overflow-hidden">
            {(['L', 'P'] as const).map((jk, i) => (
              <button
                key={jk}
                type="button"
                className={`flex-1 py-2 px-4 text-sm transition-colors ${i === 0 ? 'border-r' : ''} ${
                  state.data.jenisKelamin === jk
                    ? 'bg-primary text-white'
                    : 'bg-white text-text hover:bg-gray-50'
                }`}
                onClick={() =>
                  handleChange('jenisKelamin', state.data.jenisKelamin === jk ? '' : jk)
                }
              >
                {jk === 'L' ? 'Laki-laki' : 'Perempuan'}
              </button>
            ))}
          </div>
          {errors.jenisKelamin && (
            <p className="mt-1 text-sm text-error">{errors.jenisKelamin}</p>
          )}
        </div>

        <SelectField
          label="Agama"
          value={state.data.agama}
          options={AGAMA_OPTIONS.map((v) => ({ value: v, label: v }))}
          onChange={(v) => handleChange('agama', v)}
          onBlur={() => handleBlur('agama')}
          error={errors.agama}
        />

        <Input
          label="Anak Ke"
          name="anakKe"
          type="number"
          value={state.data.anakKe}
          onChange={(e) => handleChange('anakKe', e.target.value)}
          onBlur={() => handleBlur('anakKe')}
          error={errors.anakKe}
        />

        <Input
          label="Jumlah Saudara"
          name="jumlahSaudara"
          type="number"
          value={state.data.jumlahSaudara}
          onChange={(e) => handleChange('jumlahSaudara', e.target.value)}
          onBlur={() => handleBlur('jumlahSaudara')}
          error={errors.jumlahSaudara}
        />

        <Input
          label="Bahasa Sehari-hari"
          name="bahasaSehariHari"
          value={state.data.bahasaSehariHari}
          onChange={(e) => handleChange('bahasaSehariHari', e.target.value)}
          onBlur={() => handleBlur('bahasaSehariHari')}
          error={errors.bahasaSehariHari}
        />

        <Input
          label="Berat Badan"
          name="beratBadan"
          type="number"
          value={state.data.beratBadan}
          onChange={(e) => handleChange('beratBadan', e.target.value)}
          onBlur={() => handleBlur('beratBadan')}
          error={errors.beratBadan}
          helperText="kg"
        />

        <Input
          label="Tinggi Badan"
          name="tinggiBadan"
          type="number"
          value={state.data.tinggiBadan}
          onChange={(e) => handleChange('tinggiBadan', e.target.value)}
          onBlur={() => handleBlur('tinggiBadan')}
          error={errors.tinggiBadan}
          helperText="cm"
        />

        <div className="md:col-span-2">
          <SelectField
            label="Golongan Darah"
            value={state.data.golonganDarah}
            options={GOLONGAN_DARAH_OPTIONS.map((v) => ({ value: v, label: v }))}
            onChange={(v) => handleChange('golonganDarah', v)}
            onBlur={() => handleBlur('golonganDarah')}
            error={errors.golonganDarah}
          />
        </div>
      </div>

      <div className="flex items-center justify-between pt-2">
        <Button type="button" variant="ghost" onClick={handleSaveDraft}>
          {draftSaved ? '✓ Tersimpan' : 'Simpan Draft'}
        </Button>
        <Button type="submit">Lanjut</Button>
      </div>
    </form>
  )
}
