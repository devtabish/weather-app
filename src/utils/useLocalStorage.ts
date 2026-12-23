import { useEffect, useState } from 'react'

export function useLocalStorage<T>(
  key: string,
  initialValue: T,
  isValid?: (v: unknown) => v is T,
) {
  const [value, setValue] = useState<T>(() => {
    try {
      const saved = localStorage.getItem(key)
      if (!saved) return initialValue
      const parsed: unknown = JSON.parse(saved)
      if (isValid && !isValid(parsed)) return initialValue
      return parsed as T
    } catch {
      return initialValue
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
    } catch {
      // storage full ya blocked ho to app chalti rahe
    }
  }, [key, value])

  return [value, setValue] as const
}
