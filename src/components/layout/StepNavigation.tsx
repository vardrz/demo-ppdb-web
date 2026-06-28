import type { FC } from 'react'
import { STEPS } from '@/utils/constants'
import type { WizardStep } from '@/types'
import { Button } from '@/components/ui/Button'

interface StepNavigationProps {
  currentStep: WizardStep
  onNext: () => void
  onPrev: () => void
  canNext: boolean
  loading?: boolean
}

const StepNavigation: FC<StepNavigationProps> = ({ currentStep, onNext, onPrev, canNext, loading = false }) => {
  const label = STEPS.find((s) => s.id === currentStep)?.label ?? ''

  return (
    <div className="flex items-center justify-between mt-8 pt-6 border-t border-gray-200">
      <div className="w-28">
        {currentStep > 1 && (
          <Button variant="ghost" onClick={onPrev}>
            ← Kembali
          </Button>
        )}
      </div>

      <p className="text-sm text-gray-500 text-center">
        Langkah {currentStep} dari 5: {label}
      </p>

      <div className="w-28 flex justify-end">
        <Button variant="primary" onClick={onNext} disabled={!canNext} loading={loading}>
          {currentStep === 5 ? 'Daftar' : 'Lanjut →'}
        </Button>
      </div>
    </div>
  )
}

export { StepNavigation }
