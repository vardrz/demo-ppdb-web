import { useState, useCallback } from 'react'
import { useRegistration } from '@/hooks/useRegistration'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { Button } from '@/components/ui/Button'
import { PENGHASILAN_OPTIONS } from '@/utils/constants'
import { orangTuaItemSchema, validateField } from '@/utils/validation'
import { initialOrangTuaItem } from '@/types'
import type { OrangTuaItem, OrangTua } from '@/types'

interface SelectProps {
  label: string
  value: string
  options: readonly { value: string; label: string }[]
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void
  onBlur: () => void
  error?: string
}

function Select({ label, value, options, onChange, onBlur, error }: SelectProps) {
  return (
    <div>
      <div className="relative">
        <select
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          className={`peer w-full rounded-lg border bg-white px-3 pb-2 pt-5 text-text outline-none appearance-none ${error ? 'border-error focus:ring-2 focus:ring-error/20' : 'border-border focus:border-primary focus:ring-2 focus:ring-primary/20'} disabled:cursor-not-allowed disabled:bg-gray-50 disabled:text-text-muted`}
        >
          <option value="" disabled></option>
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <label
          className={`absolute left-3 top-1 text-xs pointer-events-none ${error ? 'text-error' : 'text-text-muted'}`}
        >
          {label}
        </label>
      </div>
      {error && <p className="mt-1 text-sm text-error">{error}</p>}
    </div>
  )
}

const FIELDS: { key: keyof OrangTuaItem; label: string; type?: 'text' | 'tel' }[] = [
  { key: 'nama', label: 'Nama Lengkap' },
  { key: 'nik', label: 'NIK' },
  { key: 'pekerjaan', label: 'Pekerjaan' },
  { key: 'penghasilan', label: 'Penghasilan per Bulan' },
  { key: 'noHp', label: 'Nomor HP', type: 'tel' },
]

export function OrangTuaForm() {
  const { state, dispatch } = useRegistration()
  const {  wali } = state.data.orangTua
  const [touched, setTouched] = useState<Set<string>>(new Set())
  const [showWali, setShowWali] = useState(() => wali !== null)

  const markTouched = useCallback((id: string) => {
    setTouched((prev) => new Set(prev).add(id))
  }, [])

  function getError(parentType: string, field: keyof OrangTuaItem): string | undefined {
    const touchId = `${parentType}.${field}`
    if (!touched.has(touchId)) return undefined
    const parent = parentType === 'wali' ? wali : state.data.orangTua[parentType as 'ayah' | 'ibu']
    if (!parent) return undefined
    const value = parent[field]
    if (value === '') return undefined
    return validateField(orangTuaItemSchema.shape[field], value) ?? undefined
  }

  function updateField(parentType: 'ayah' | 'ibu', field: keyof OrangTuaItem, value: string) {
    dispatch({
      type: 'UPDATE_ORANG_TUA',
      payload: { [parentType]: { ...state.data.orangTua[parentType], [field]: value } } as Partial<OrangTua>,
    })
  }

  function updateWaliField(field: keyof OrangTuaItem, value: string) {
    if (!wali) return
    dispatch({
      type: 'UPDATE_ORANG_TUA',
      payload: { wali: { ...wali, [field]: value } },
    })
  }

  function addWali() {
    dispatch({
      type: 'UPDATE_ORANG_TUA',
      payload: { wali: { ...initialOrangTuaItem } },
    })
    setShowWali(true)
  }

  function removeWali() {
    dispatch({
      type: 'UPDATE_ORANG_TUA',
      payload: { wali: null },
    })
    setShowWali(false)
  }

  function handleChange(parentType: 'ayah' | 'ibu' | 'wali', field: keyof OrangTuaItem, rawValue: string) {
    let value = rawValue
    if (field === 'nik') value = rawValue.replace(/\D/g, '').slice(0, 16)
    if (parentType === 'wali') updateWaliField(field, value)
    else updateField(parentType, field, value)
  }

  function renderFields(parentType: 'ayah' | 'ibu' | 'wali') {
    const getValue = (field: keyof OrangTuaItem): string => {
      if (parentType === 'wali') return wali?.[field] ?? ''
      return state.data.orangTua[parentType][field]
    }

    return (
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FIELDS.map(({ key, label, type }) => {
          if (key === 'penghasilan') {
            return (
              <Select
                key={key}
                label={label}
                value={getValue(key)}
                options={PENGHASILAN_OPTIONS}
                onChange={(e) => handleChange(parentType, key, e.target.value)}
                onBlur={() => markTouched(`${parentType}.${key}`)}
                error={getError(parentType, key)}
              />
            )
          }
          return (
            <Input
              key={key}
              label={label}
              type={type ?? 'text'}
              value={getValue(key)}
              maxLength={key === 'nik' ? 16 : undefined}
              onChange={(e) => handleChange(parentType, key, e.target.value)}
              onBlur={() => markTouched(`${parentType}.${key}`)}
              error={getError(parentType, key)}
            />
          )
        })}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Card title="Data Ayah">
        {renderFields('ayah')}
      </Card>

      <Card title="Data Ibu">
        {renderFields('ibu')}
      </Card>

      {showWali && wali ? (
        <Card title="Data Wali">
          {renderFields('wali')}
          <Button variant="outline" size="sm" onClick={removeWali} className="mt-4">
            Hapus Wali
          </Button>
        </Card>
      ) : (
        <Button variant="outline" onClick={addWali} fullWidth>
          + Tambah Wali
        </Button>
      )}
    </div>
  )
}
