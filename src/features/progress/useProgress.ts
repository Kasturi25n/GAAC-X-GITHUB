import { useSyncExternalStore } from 'react'
import { progressStore } from './progressStore'

export function useProgress() {
  return useSyncExternalStore(progressStore.subscribe, progressStore.get, progressStore.get)
}
