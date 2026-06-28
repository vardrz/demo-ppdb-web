import localforage from 'localforage'
import type { CalonSiswa, RegistrationResult } from '@/types'

const draftStore = localforage.createInstance({ name: 'ppdb_draft' })
const resultStore = localforage.createInstance({ name: 'ppdb_results' })

export async function saveDraft(data: CalonSiswa): Promise<void> {
  await draftStore.setItem('current_draft', data)
}

export async function loadDraft(): Promise<CalonSiswa | null> {
  return draftStore.getItem('current_draft')
}

export async function clearDraft(): Promise<void> {
  await draftStore.removeItem('current_draft')
}

export async function saveResult(result: RegistrationResult): Promise<void> {
  await resultStore.setItem(result.noPendaftaran, result)
}

export async function getResult(noPendaftaran: string): Promise<RegistrationResult | null> {
  return resultStore.getItem(noPendaftaran)
}

export async function getAllResults(): Promise<RegistrationResult[]> {
  const keys = await resultStore.keys()
  const results: RegistrationResult[] = []
  for (const key of keys) {
    const result = await resultStore.getItem<RegistrationResult>(key)
    if (result) results.push(result)
  }
  return results.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime())
}

export async function clearAllResults(): Promise<void> {
  await resultStore.clear()
}
