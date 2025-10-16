'use client'

import { ThemeMode } from '@/types'
import React, { useState, useEffect } from 'react'
import { ThemeContext } from './ThemeContext'

interface ThemeProviderProps {
  children: React.ReactNode
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ children }) => {
  const [mode, setMode] = useState<ThemeMode>('system')
  // Always start with 'light' to ensure server/client consistency
  const [actualMode, setActualMode] = useState<'light' | 'dark'>('light')

  // Load theme preference from localStorage on mount (client-side only)
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedMode = localStorage.getItem('theme-mode') as ThemeMode
      if (savedMode && ['light', 'dark', 'system'].includes(savedMode)) {
        setMode(savedMode)

        // Set actual mode based on saved preference
        if (savedMode === 'system') {
          const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
          setActualMode(mediaQuery.matches ? 'dark' : 'light')
        } else {
          setActualMode(savedMode)
        }
      } else {
        // If no saved preference, use system preference
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
        setActualMode(mediaQuery.matches ? 'dark' : 'light')
      }
    }
  }, [])

  // Listen to system theme changes
  useEffect(() => {
    if (typeof window !== 'undefined' && mode === 'system') {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')

      const handleSystemThemeChange = () => {
        setActualMode(mediaQuery.matches ? 'dark' : 'light')
      }

      // Add listener for system theme changes
      mediaQuery.addEventListener('change', handleSystemThemeChange)

      return () => {
        mediaQuery.removeEventListener('change', handleSystemThemeChange)
      }
    }
  }, [mode])

  // Save to localStorage when mode changes
  const handleSetMode = (newMode: ThemeMode) => {
    setMode(newMode)

    if (typeof window !== 'undefined') {
      localStorage.setItem('theme-mode', newMode)

      if (newMode === 'system') {
        const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)')
        setActualMode(mediaQuery.matches ? 'dark' : 'light')
      } else {
        setActualMode(newMode)
      }
    }
  }

  return (
    <ThemeContext.Provider
      value={{
        mode,
        setMode: handleSetMode,
        actualMode,
      }}
    >
      {children}
    </ThemeContext.Provider>
  )
}
