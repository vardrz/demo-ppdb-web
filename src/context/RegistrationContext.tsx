import { createContext, useReducer, type ReactNode, type FC } from 'react'
import type { RegistrationState, RegistrationAction, CalonSiswa } from '@/types'
import { initialState } from '@/types'

function registrationReducer(
  state: RegistrationState,
  action: RegistrationAction
): RegistrationState {
  switch (action.type) {
    case 'SET_STEP':
      return { ...state, currentStep: action.payload }

    case 'UPDATE_DATA_DIRI':
      return { ...state, data: { ...state.data, ...action.payload } }

    case 'UPDATE_ALAMAT':
      return {
        ...state,
        data: { ...state.data, alamat: { ...state.data.alamat, ...action.payload } },
      }

    case 'SET_COORDINATE':
      return {
        ...state,
        data: { ...state.data, koordinatRumah: action.payload },
      }

    case 'SET_JARAK':
      return {
        ...state,
        data: { ...state.data, jarakKeSekolah: action.payload },
      }

    case 'UPDATE_ORANG_TUA':
      return {
        ...state,
        data: { ...state.data, orangTua: { ...state.data.orangTua, ...action.payload } },
      }

    case 'UPDATE_BERKAS': {
      const { key, value } = action.payload
      return {
        ...state,
        data: {
          ...state.data,
          berkas: { ...state.data.berkas, [key]: value },
        },
      }
    }

    case 'SET_SUBMITTING':
      return { ...state, submitting: action.payload }

    case 'SET_RESULT':
      return { ...state, result: action.payload, submitting: false }

    case 'RESET':
      return { ...initialState }

    default:
      return state
  }
}

interface RegistrationContextValue {
  state: RegistrationState
  dispatch: React.Dispatch<RegistrationAction>
}

export const RegistrationContext = createContext<RegistrationContextValue | null>(null)

export const RegistrationProvider: FC<{ children: ReactNode }> = ({ children }) => {
  const [state, dispatch] = useReducer(registrationReducer, initialState)
  return (
    <RegistrationContext.Provider value={{ state, dispatch }}>
      {children}
    </RegistrationContext.Provider>
  )
}
