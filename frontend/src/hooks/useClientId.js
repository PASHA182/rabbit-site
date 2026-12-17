import { useState } from 'react'

const STORAGE_KEY = 'rabbit-site-client-id'

function makeId() {
  if (globalThis.crypto?.randomUUID) return globalThis.crypto.randomUUID()
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (char) => {
    const value = Math.floor(Math.random() * 16)
    const digit = char === 'x' ? value : (value & 0x3) | 0x8
    return digit.toString(16)
  })
}

function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(value ?? '')
}

export default function useClientId() {
  const [clientId] = useState(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY)
      if (isUuid(stored)) return stored
      const fresh = makeId()
      localStorage.setItem(STORAGE_KEY, fresh)
      return fresh
    } catch {
      // Приватный режим или запрет хранилища — работаем без сохранения.
      return makeId()
    }
  })
  return clientId
}
