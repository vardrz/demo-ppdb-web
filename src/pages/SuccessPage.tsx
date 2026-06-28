import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import confetti from 'canvas-confetti'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useRegistration } from '@/hooks/useRegistration'
import { SCHOOL_NAME } from '@/utils/constants'

function formatDate(iso: string) {
  const d = new Date(iso)
  return d.toLocaleDateString('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

export default function SuccessPage() {
  const { state, dispatch } = useRegistration()
  const navigate = useNavigate()
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (!state.result) {
      navigate('/')
    }
  }, [state.result, navigate])

  useEffect(() => {
    confetti({
      particleCount: 120,
      spread: 80,
      origin: { y: 0.3 },
    })
  }, [])

  const result = state.result
  if (!result) return null

  const handleCopy = async () => {
    await navigator.clipboard.writeText(result.noPendaftaran)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleDaftarLagi = () => {
    dispatch({ type: 'RESET' })
    navigate('/')
  }

  return (
    <div className="max-w-lg mx-auto px-4 py-16 text-center">
      <svg
        className="mx-auto mb-6"
        width="72"
        height="72"
        viewBox="0 0 72 72"
        fill="none"
      >
        <circle cx="36" cy="36" r="36" fill="#16a34a" />
        <path
          d="M22 38l10 10 18-18"
          stroke="white"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <h1 className="text-2xl font-bold text-text mb-6">
        Pendaftaran Berhasil!
      </h1>

      <div className="flex items-center justify-center gap-3 mb-8 select-all">
        <span className="font-mono text-3xl font-bold tracking-wider text-primary">
          {result.noPendaftaran}
        </span>
        <Button variant="outline" size="sm" onClick={handleCopy}>
          {copied ? 'Tersalin!' : 'Salin'}
        </Button>
      </div>

      <Card title="Ringkasan Pendaftaran" className="mb-6 text-left">
        <dl className="space-y-2 text-sm">
          <div className="flex justify-between">
            <dt className="text-gray-500">Nama</dt>
            <dd className="font-medium text-text">{state.data.namaLengkap}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-500">Sekolah</dt>
            <dd className="font-medium text-text">{SCHOOL_NAME}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-500">Jarak</dt>
            <dd className="font-medium text-text">
              {state.data.jarakKeSekolah} km
            </dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-gray-500">Tanggal</dt>
            <dd className="font-medium text-text">
              {formatDate(result.timestamp)}
            </dd>
          </div>
        </dl>
      </Card>

      <p className="text-gray-600 mb-8">
        Simpan nomor pendaftaran ini untuk cek status pendaftaran.
      </p>

      <Button variant="outline" onClick={handleDaftarLagi}>
        Daftar Lagi
      </Button>
    </div>
  )
}
