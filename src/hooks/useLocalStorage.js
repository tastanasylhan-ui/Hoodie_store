import { useCallback, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key)
      return saved ? JSON.parse(saved) : initialValue
    } catch {
      return initialValue
    }
  })

  const updateValue = useCallback((nextValue) => {
    setValue((prev) => {
      const resolvedValue = typeof nextValue === 'function' ? nextValue(prev) : nextValue
      localStorage.setItem(key, JSON.stringify(resolvedValue))
      return resolvedValue
    })
  }, [key])

  return [value, updateValue]
}
