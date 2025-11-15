import { useEffect, useState } from 'react'

export function useLocalStorage(key, initialData) {
  const [data, setData] = useState(initialData)

  useEffect(() => {
    try {
      const storedData = localStorage.getItem(key)
      if (storedData !== null) {
        const existingData = JSON.parse(storedData)
        if (existingData !== null) {
          setData(existingData)
          return
        }
      }
      localStorage.setItem(key, JSON.stringify(initialData))
    } catch (error) {
      console.error(`Error loading data from localStorage for key "${key}":`, error)
      localStorage.setItem(key, JSON.stringify(initialData))
    }
  }, [key])

  const updateLocalStorage = (newData) => {
    if (typeof newData === 'function') {
      const updatedData = newData(data)
      localStorage.setItem(key, JSON.stringify(updatedData))
      setData(updatedData)
    } else {
      localStorage.setItem(key, JSON.stringify(newData))
      setData(newData)
    }
  }

  return [data, updateLocalStorage]
}
