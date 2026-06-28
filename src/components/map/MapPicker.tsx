import { MapContainer, TileLayer, Marker } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { SCHOOL_COORDINATE } from '@/utils/constants'
import { useMapController } from '@/hooks/useMap'
import type { Coordinate } from '@/types'

delete (L.Icon.Default.prototype as any)._getIconUrl
L.Icon.Default.mergeOptions({
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
})

interface MapPickerProps {
  value: Coordinate
  onChange: (coord: Coordinate) => void
  height?: string
}

function MapClickHandler({
  value,
  onChange,
}: {
  value: Coordinate
  onChange: (coord: Coordinate) => void
}) {
  const { markerPosition } = useMapController(value, onChange)

  if (markerPosition.lat === 0 && markerPosition.lng === 0) return null

  return <Marker position={[markerPosition.lat, markerPosition.lng]} />
}

function MapPicker({ value, onChange, height: heightProp }: MapPickerProps) {
  const hasValidCoord = value.lat !== 0 && value.lng !== 0
  const center: [number, number] = hasValidCoord
    ? [value.lat, value.lng]
    : [SCHOOL_COORDINATE.lat, SCHOOL_COORDINATE.lng]

  return (
    <div
      className={`w-full rounded-lg overflow-hidden ${!heightProp ? 'h-[300px] md:h-[400px]' : ''}`}
      style={heightProp ? { height: heightProp } : undefined}
    >
      <MapContainer
        center={center}
        zoom={13}
        className="w-full h-full"
        scrollWheelZoom={true}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler value={value} onChange={onChange} />
      </MapContainer>
    </div>
  )
}

export { MapPicker }
