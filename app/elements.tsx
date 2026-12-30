'use client'

import { useEffect } from 'react'

export function HackClubElements() {
  useEffect(() => {
    void import('@hackclub/theme')
  }, [])

  return null
}