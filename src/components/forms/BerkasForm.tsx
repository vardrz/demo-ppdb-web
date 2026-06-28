import { useState, useRef, useCallback, type DragEvent } from 'react'
import { useRegistration } from '@/hooks/useRegistration'
import { Card } from '@/components/ui/Card'
import { MAX_FILE_SIZE, ACCEPTED_FILE_TYPES, BERKAS_LABELS } from '@/utils/constants'
import { initialFileData } from '@/types'
import type { FileData } from '@/types'

const REQUIRED_KEYS = new Set(['kk', 'aktaKelahiran', 'ijazah', 'foto'])

function readFileAsDataURL(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(new Error('Gagal membaca file'))
    reader.readAsDataURL(file)
  })
}

function formatSize(bytes: number): string {
  if (bytes === 0) return ''
  if (bytes < 1024) return `${bytes} B`
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
}

function validateFile(file: File): Pick<FileData, 'valid' | 'error'> {
  if (!ACCEPTED_FILE_TYPES.includes(file.type)) {
    return { valid: false, error: 'Hanya file JPG, PNG, atau PDF' }
  }
  if (file.size > MAX_FILE_SIZE) {
    return { valid: false, error: 'Maksimal 2MB' }
  }
  return { valid: true, error: undefined }
}

function isImage(type: string) {
  return type.startsWith('image/')
}

function PdfIcon() {
  return (
    <svg className="w-10 h-10 text-error" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20 2H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8.5 7.5c0 .83-.67 1.5-1.5 1.5H9v2H7.5V7H10c.83 0 1.5.67 1.5 1.5v1zm5 2c0 .83-.67 1.5-1.5 1.5h-2.5V7H15c.83 0 1.5.67 1.5 1.5v3zm4-3H19v1h1.5V11H19v2h-1.5V7h3v1.5zM9 9.5h1v-1H9v1zM4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm10 5.5h1v-3h-1v3z" />
    </svg>
  )
}

const FILE_KEYS = ['kk', 'aktaKelahiran', 'ijazah', 'foto', 'skhun', 'kps', 'kip'] as const
type FileKey = (typeof FILE_KEYS)[number]

function DropZone({
  fieldKey,
  fileData,
  onDrop,
  onRemove,
}: {
  fieldKey: FileKey
  fileData: FileData | null
  onDrop: (key: FileKey, file: File) => void
  onRemove: (key: FileKey) => void
}) {
  const [dragging, setDragging] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const label = BERKAS_LABELS[fieldKey]
  const hasFile = fileData && fileData.file !== null

  const handleDragOver = useCallback((e: DragEvent) => {
    e.preventDefault()
    setDragging(true)
  }, [])

  const handleDragLeave = useCallback(() => {
    setDragging(false)
  }, [])

  const handleDrop = useCallback(
    (e: DragEvent) => {
      e.preventDefault()
      setDragging(false)
      const file = e.dataTransfer.files[0]
      if (file) onDrop(fieldKey, file)
    },
    [fieldKey, onDrop],
  )

  const handleClick = useCallback(() => {
    if (hasFile) return
    inputRef.current?.click()
  }, [hasFile])

  const handleFileChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0]
      if (file) {
        onDrop(fieldKey, file)
        e.target.value = ''
      }
    },
    [fieldKey, onDrop],
  )

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      className={`relative rounded-lg border-2 border-dashed p-4 transition-colors cursor-pointer ${
        dragging ? 'border-primary bg-primary/5' : 'border-border hover:border-primary/50 hover:bg-gray-50'
      } ${hasFile ? 'cursor-default' : ''}`}
    >
      <input
        ref={inputRef}
        type="file"
        accept={ACCEPTED_FILE_TYPES.join(',')}
        className="hidden"
        onChange={handleFileChange}
      />

      {hasFile ? (
        <div className="flex items-center gap-3">
          <div className="w-14 h-14 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100 flex items-center justify-center">
            {fileData!.file!.type === 'application/pdf' ? (
              <PdfIcon />
            ) : fileData!.preview ? (
              <img
                src={fileData!.preview}
                alt={fileData!.name}
                className="w-full h-full object-cover"
              />
            ) : (
              <PdfIcon />
            )}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-text truncate">{fileData!.name}</p>
            <p className="text-xs text-text-muted">{formatSize(fileData!.size)}</p>
            {fileData!.error && <p className="text-xs text-error mt-0.5">{fileData!.error}</p>}
          </div>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onRemove(fieldKey)
            }}
            className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-200 hover:bg-gray-300 flex items-center justify-center transition-colors"
            aria-label={`Hapus ${label}`}
          >
            <svg className="w-3.5 h-3.5 text-text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
      ) : (
        <div className="text-center py-4">
          <svg className="w-10 h-10 text-text-muted mx-auto mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" />
          </svg>
          <p className="text-sm text-text-muted">
            Seret file ke sini atau <span className="text-primary font-medium">klik untuk browse</span>
          </p>
          <p className="text-xs text-text-muted mt-1">JPG, PNG, atau PDF. Maks 2MB</p>
        </div>
      )}

      {!hasFile && fileData?.error && (
        <p className="mt-2 text-sm text-error text-center">{fileData.error}</p>
      )}
    </div>
  )
}

export function BerkasForm() {
  const { state, dispatch } = useRegistration()
  const berkas = state.data.berkas

  const handleDrop = useCallback(
    async (key: FileKey, file: File) => {
      const validation = validateFile(file)
      const preview = isImage(file.type) ? await readFileAsDataURL(file) : null
      dispatch({
        type: 'UPDATE_BERKAS',
        payload: {
          key,
          value: {
            file,
            preview,
            name: file.name,
            size: file.size,
            ...validation,
          },
        },
      })
    },
    [dispatch],
  )

  const handleRemove = useCallback(
    (key: FileKey) => {
      dispatch({
        type: 'UPDATE_BERKAS',
        payload: { key, value: { ...initialFileData } },
      })
    },
    [dispatch],
  )

  return (
    <Card title="Upload Berkas">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {FILE_KEYS.map((key) => {
          const fd = berkas[key]
          const label = BERKAS_LABELS[key]
          const isRequired = REQUIRED_KEYS.has(key)
          return (
            <div key={key}>
              <p className="text-sm font-medium text-text mb-1.5">
                {label}
                {isRequired && <span className="text-error ml-0.5">*</span>}
              </p>
              <DropZone
                fieldKey={key}
                fileData={fd}
                onDrop={handleDrop}
                onRemove={handleRemove}
              />
            </div>
          )
        })}
      </div>
    </Card>
  )
}
