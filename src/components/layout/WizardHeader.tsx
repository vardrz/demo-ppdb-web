import type { FC } from 'react'
import { SCHOOL_NAME } from '@/utils/constants'

const WizardHeader: FC = () => (
  <div className="text-center mb-8">
    <div className="text-4xl font-extrabold bg-gradient-to-r from-blue-600 to-blue-400 bg-clip-text text-transparent tracking-tight">
      PPDB
    </div>
    <h1 className="text-2xl font-bold text-gray-900 mt-1">{SCHOOL_NAME}</h1>
    <p className="text-gray-500 mt-1">Penerimaan Peserta Didik Baru</p>
  </div>
)

export { WizardHeader }
