import { useState, useEffect, useRef } from 'react'
import { useMapEvents, useMap as useLeafletMap } from 'react-leaflet'
import { SCHOOL_COORDINATE } from '@/utils/constants'
import type { Coordinate } from '@/types'

export function useMapController(
  initialCoord: Coordinate,
  onChange: (coord: Coordinate) => void
) {
  const [markerPosition, setMarkerPosition] = useState<Coordinate>(initialCoord)
  const map = useLeafletMap()
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  useEffect(() => {
    const hasValid = initialCoord.lat !== 0 || initialCoord.lng !== 0
    map.setView(
      hasValid
        ? [initialCoord.lat, initialCoord.lng]
        : [SCHOOL_COORDINATE.lat, SCHOOL_COORDINATE.lng],
      13
    )
  }, [])

  useMapEvents({
    click(e) {
      const coord = { lat: e.latlng.lat, lng: e.latlng.lng }
      setMarkerPosition(coord)
      onChangeRef.current(coord)
    },
  })

  return { markerPosition, setMarkerPosition }
}
