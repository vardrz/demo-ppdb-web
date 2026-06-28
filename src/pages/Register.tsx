import { useCallback } from 'react'
import { useRegistration } from '@/hooks/useRegistration'
import { WizardLayout } from '@/components/layout/WizardLayout'
import { DataDiriForm } from '@/components/forms/DataDiriForm'
import AlamatForm from '@/components/forms/AlamatForm'
import { OrangTuaForm } from '@/components/forms/OrangTuaForm'
import { BerkasForm } from '@/components/forms/BerkasForm'
import { ReviewForm } from '@/components/forms/ReviewForm'
import { step1Schema, alamatSchema, coordinateSchema, orangTuaItemSchema } from '@/utils/validation'

function Register() {
  const { state, dispatch } = useRegistration()

  const onNext = useCallback(() => {
    if (state.currentStep < 5) {
      dispatch({ type: 'SET_STEP', payload: (state.currentStep + 1) as 2 | 3 | 4 | 5 })
    }
  }, [state.currentStep, dispatch])

  const onPrev = useCallback(() => {
    if (state.currentStep > 1) {
      dispatch({ type: 'SET_STEP', payload: (state.currentStep - 1) as 1 | 2 | 3 | 4 })
    }
  }, [state.currentStep, dispatch])

  const canNext = (() => {
    switch (state.currentStep) {
      case 1:
        return step1Schema.safeParse(state.data).success
      case 2:
        return (
          alamatSchema.safeParse(state.data.alamat).success &&
          coordinateSchema.safeParse(state.data.koordinatRumah).success
        )
      case 3:
        return (
          orangTuaItemSchema.safeParse(state.data.orangTua.ayah).success &&
          orangTuaItemSchema.safeParse(state.data.orangTua.ibu).success
        )
      case 4: {
        const { kk, aktaKelahiran, ijazah, foto } = state.data.berkas
        return kk.file !== null && aktaKelahiran.file !== null && ijazah.file !== null && foto.file !== null
      }
      case 5:
        return true
    }
  })()

  const renderStep = () => {
    switch (state.currentStep) {
      case 1:
        return <DataDiriForm />
      case 2:
        return <AlamatForm />
      case 3:
        return <OrangTuaForm />
      case 4:
        return <BerkasForm />
      case 5:
        return <ReviewForm />
    }
  }

  return (
    <WizardLayout
      currentStep={state.currentStep}
      onNext={onNext}
      onPrev={onPrev}
      canNext={canNext}
      submitting={state.submitting}
    >
      {renderStep()}
    </WizardLayout>
  )
}

export default Register
