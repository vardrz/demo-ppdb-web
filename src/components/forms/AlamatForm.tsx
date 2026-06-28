import { useEffect, type ChangeEvent } from 'react'
import { useRegistration } from '@/hooks/useRegistration'
import { useDistance } from '@/hooks/useDistance'
import { MapPicker } from '@/components/map/MapPicker'
import { Card } from '@/components/ui/Card'
import { Input } from '@/components/ui/Input'
import { SCHOOL_COORDINATE } from '@/utils/constants'

function Textarea({
  label,
  value,
  onChange,
}: {
  label: string
  value: string
  onChange: (e: ChangeEvent<HTMLTextAreaElement>) => void
}) {
  return (
    <div className="relative">
      <textarea
        value={value}
        onChange={onChange}
        placeholder=" "
        className="peer w-full rounded-lg border border-border bg-white px-3 pb-2 pt-5 text-text outline-none transition-colors resize-none min-h-[80px] focus:border-primary focus:ring-2 focus:ring-primary/20"
      />
      <label className="absolute left-3 top-1 text-xs text-text-muted transition-all duration-200 pointer-events-none peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-1 peer-focus:text-xs peer-focus:text-primary">
        {label}
      </label>
    </div>
  )
}

function AlamatForm() {
  const { state, dispatch } = useRegistration()
  const { alamat, koordinatRumah } = state.data
  const distance = useDistance(
    koordinatRumah.lat,
    koordinatRumah.lng,
    SCHOOL_COORDINATE.lat,
    SCHOOL_COORDINATE.lng
  )

  useEffect(() => {
    if (distance > 0) {
      dispatch({ type: 'SET_JARAK', payload: distance })
    }
  }, [distance, dispatch])

  const updateAlamat =
    (field: string) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      dispatch({ type: 'UPDATE_ALAMAT', payload: { [field]: e.target.value } })
    }

  const handleCoordinateChange = (coord: { lat: number; lng: number }) => {
    dispatch({ type: 'SET_COORDINATE', payload: coord })
  }

  const hasValidCoord =
    koordinatRumah.lat !== 0 && koordinatRumah.lng !== 0

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="md:col-span-2">
          <Textarea label="Jalan" value={alamat.jalan} onChange={updateAlamat('jalan')} />
        </div>
        <Input label="RT" value={alamat.rt} onChange={updateAlamat('rt')} />
        <Input label="RW" value={alamat.rw} onChange={updateAlamat('rw')} />
        <Input label="Kelurahan" value={alamat.kelurahan} onChange={updateAlamat('kelurahan')} />
        <Input label="Kecamatan" value={alamat.kecamatan} onChange={updateAlamat('kecamatan')} />
        <Input label="Kota/Kabupaten" value={alamat.kota} onChange={updateAlamat('kota')} />
        <Input label="Provinsi" value={alamat.provinsi} onChange={updateAlamat('provinsi')} />
        <Input label="Kode Pos" type="number" value={alamat.kodePos} onChange={updateAlamat('kodePos')} />
      </div>

      <Card>
        <h3 className="text-lg font-semibold text-text mb-4">Pilih Lokasi di Peta</h3>
        <p className="text-sm text-text-muted mb-3">
          Klik pada peta untuk menandai lokasi rumah
        </p>
        <MapPicker value={koordinatRumah} onChange={handleCoordinateChange} />
        {hasValidCoord && (
          <div className="mt-4 p-3 bg-primary/5 rounded-lg">
            <p className="text-sm font-medium text-primary">
              Jarak ke sekolah: {distance.toFixed(2)} km
            </p>
          </div>
        )}
      </Card>
    </div>
  )
}

export default AlamatForm
