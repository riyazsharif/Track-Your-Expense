import { useState } from 'react'
import { useLocalStorage } from './useLocalStorage'

export function useFilter(dataList, callback) {
  const [query, setQuery] = useLocalStorage('query', '')

  const filteredData = (dataList || []).filter((data) => {
    const value = callback(data)
    return value && value.toLowerCase().includes(query || '')
  })

  return [filteredData, setQuery]
}
