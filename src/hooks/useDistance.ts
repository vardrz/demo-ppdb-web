import { useMemo } from 'react'

function toRad(deg: number): number {
  return (deg * Math.PI) / 180
}

export function haversine(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number
): number {
  const R = 6371
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2
  return Math.round(R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a)) * 100) / 100
}

export function useDistance(
  lat: number,
  lng: number,
  schoolLat: number,
  schoolLng: number
): number {
  return useMemo(() => {
    if (!lat || !lng || !schoolLat || !schoolLng) return 0
    return haversine(lat, lng, schoolLat, schoolLng)
  }, [lat, lng, schoolLat, schoolLng])
}
