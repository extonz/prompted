'use client'

import { useEffect } from 'react'

const RSVP_URL = 'https://hackclub.rsvp/prompted'

export function EmailSignup() {
  useEffect(() => {
    const element = document.querySelector('hc-email-signup')
    if (!element) return

    const handleSubmit = (event: Event) => {
      const customEvent = event as CustomEvent<{ email: string }>
      const email = customEvent.detail?.email?.trim()
      if (!email) return

      event.preventDefault()
      const destination = new URL(RSVP_URL)
      destination.searchParams.set('email', email)
      window.location.assign(destination.toString())
    }

    element.addEventListener('hc-submit', handleSubmit)
    return () => element.removeEventListener('hc-submit', handleSubmit)
  }, [])

  return (
    <div className="signup-wrap" id="join">
      <hc-email-signup
        button-label="Get started"
        label="Your email address"
        placeholder="you@example.com"
        invalid-message="Enter a valid email address to continue."
      />
      <p className="signup-note">
        No model-building experience needed. Your next experiment starts here.
      </p>
    </div>
  )
}