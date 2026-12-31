import { randomBytes } from 'node:crypto'
import { NextResponse } from 'next/server'

export async function GET(request: Request) {
  const clientId = process.env.HACKCLUB_CLIENT_ID
  const redirectUri = process.env.HACKCLUB_REDIRECT_URI || new URL('/auth/hackclub/callback', request.url).toString()
  if (!clientId || !process.env.HACKCLUB_CLIENT_SECRET || !process.env.AUTH_SECRET) {
    return NextResponse.redirect(new URL('/app?error=auth_not_configured', request.url))
  }

  const state = randomBytes(32).toString('base64url')
  const url = new URL('https://auth.hackclub.com/oauth/authorize')
  url.searchParams.set('client_id', clientId)
  url.searchParams.set('redirect_uri', redirectUri)
  url.searchParams.set('response_type', 'code')
  url.searchParams.set('scope', 'openid profile email verification_status')
  url.searchParams.set('state', state)

  const response = NextResponse.redirect(url)
  response.cookies.set('prompted_oauth_state', state, {
    httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 600,
  })
  return response
}
