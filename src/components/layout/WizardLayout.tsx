import type { FC, ReactNode } from 'react'
import type { WizardStep } from '@/types'
import { WizardHeader } from './WizardHeader'
import { ProgressBar } from './ProgressBar'
import { StepNavigation } from './StepNavigation'

interface WizardLayoutProps {
  children: ReactNode
  currentStep: WizardStep
  onNext: () => void
  onPrev: () => void
  canNext: boolean
  submitting?: boolean
}

const WizardLayout: FC<WizardLayoutProps> = ({
  children,
  currentStep,
  onNext,
  onPrev,
  canNext,
  submitting = false,
}) => (
  <div className="max-w-2xl mx-auto px-4 py-8">
    <WizardHeader />
    <ProgressBar currentStep={currentStep} />
    <main key={currentStep} className="animate-[fadeIn_0.3s_ease-in-out]">
      {children}
    </main>
    <StepNavigation
      currentStep={currentStep}
      onNext={onNext}
      onPrev={onPrev}
      canNext={canNext}
      loading={submitting}
    />
  </div>
)

export { WizardLayout }
