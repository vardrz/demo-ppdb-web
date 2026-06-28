import type { FC } from 'react'
import { STEPS } from '@/utils/constants'
import type { WizardStep } from '@/types'

interface ProgressBarProps {
  currentStep: WizardStep
}

const circleClass = (status: 'completed' | 'active' | 'future'): string => {
  if (status === 'completed') return 'bg-green-500 text-white'
  if (status === 'active') return 'bg-blue-600 text-white ring-2 ring-blue-300'
  return 'bg-gray-200 text-gray-500'
}

const labelClass = (status: 'completed' | 'active' | 'future'): string => {
  if (status === 'active') return 'font-semibold text-blue-600'
  if (status === 'completed') return 'text-green-600'
  return 'text-gray-400'
}

const stepStatus = (id: WizardStep, current: WizardStep): 'completed' | 'active' | 'future' => {
  if (id < current) return 'completed'
  if (id === current) return 'active'
  return 'future'
}

const CheckIcon: FC = () => (
  <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
  </svg>
)

const DesktopBar: FC<{ current: WizardStep }> = ({ current }) => (
  <div className="hidden sm:flex items-center">
    {STEPS.map((s, i) => {
      const status = stepStatus(s.id, current)
      return (
        <div key={s.id} className="flex items-center flex-1 last:flex-none">
          <div className="flex flex-col items-center">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center text-sm font-semibold transition-colors ${circleClass(status)}`}>
              {status === 'completed' ? <CheckIcon /> : s.id}
            </div>
            <span className={`text-xs mt-1.5 whitespace-nowrap transition-colors ${labelClass(status)}`}>
              {s.label}
            </span>
          </div>
          {i < STEPS.length - 1 && (
            <div className={`flex-1 h-0.5 mx-3 rounded transition-colors ${s.id < current ? 'bg-green-500' : 'bg-gray-200'}`} />
          )}
        </div>
      )
    })}
  </div>
)

const MobileBar: FC<{ current: WizardStep }> = ({ current }) => (
  <div className="sm:hidden space-y-2">
    {STEPS.map((s) => {
      const status = stepStatus(s.id, current)
      return (
        <div key={s.id} className="flex items-center gap-3">
          <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold flex-shrink-0 transition-colors ${circleClass(status)}`}>
            {status === 'completed' ? (
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
              </svg>
            ) : s.id}
          </div>
          <span className={`text-sm transition-colors ${labelClass(status)}`}>{s.label}</span>
        </div>
      )
    })}
  </div>
)

const ProgressBar: FC<ProgressBarProps> = ({ currentStep }) => (
  <div className="mb-8">
    <DesktopBar current={currentStep} />
    <MobileBar current={currentStep} />
  </div>
)

export { ProgressBar }
