import { timingSafeEqual } from 'node:crypto'
import { NextRequest, NextResponse } from 'next/server'
import { createSession } from '@/lib/server/auth'
import { getSupabaseAdmin } from '@/lib/server/supabase'

type HcaIdentity = {
  id?: string
  first_name?: string
  last_name?: string
  name?: string
  email?: string
  primary_email?: string
  ysws_eligible?: boolean
  verification_status?: string
}

export async function GET(request: NextRequest) {
  const { searchParams } = new URL(request.url)
  const code = searchParams.get('code')
  const state = searchParams.get('state')
  const storedState = request.cookies.get('prompted_oauth_state')?.value
  const fail = (reason: string) => NextResponse.redirect(new URL(`/app?error=${reason}`, request.url))

  if (!code || !state || !storedState) return fail('oauth_incomplete')
  const a = Buffer.from(state)
  const b = Buffer.from(storedState)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return fail('oauth_state_mismatch')

  const clientId = process.env.HACKCLUB_CLIENT_ID
  const clientSecret = process.env.HACKCLUB_CLIENT_SECRET
  const redirectUri = process.env.HACKCLUB_REDIRECT_URI || new URL('/auth/hackclub/callback', request.url).toString()
  if (!clientId || !clientSecret) return fail('auth_not_configured')

  try {
    const tokenResponse = await fetch('https://auth.hackclub.com/oauth/token', {
      method: 'POST',
      headers: { 'content-type': 'application/json', accept: 'application/json' },
      body: JSON.stringify({ client_id: clientId, client_secret: clientSecret, redirect_uri: redirectUri, code, grant_type: 'authorization_code' }),
      cache: 'no-store',
    })
    if (!tokenResponse.ok) return fail('oauth_token_failed')
    const token = await tokenResponse.json() as { access_token?: string }
    if (!token.access_token) return fail('oauth_token_missing')

    const identityResponse = await fetch('https://auth.hackclub.com/api/v1/me', {
      headers: { authorization: `Bearer ${token.access_token}`, accept: 'application/json' }, cache: 'no-store',
    })
    if (!identityResponse.ok) return fail('identity_lookup_failed')
    const payload = await identityResponse.json() as { identity?: HcaIdentity }
    const identity = payload.identity
    if (!identity?.id) return fail('identity_missing')

    const displayName = [identity.first_name, identity.last_name].filter(Boolean).join(' ').trim() || identity.name || 'Hack Clubber'
    const adminIds = (process.env.PROMPTED_ADMIN_HCA_IDS || '').split(',').map(value => value.trim()).filter(Boolean)
    const db = getSupabaseAdmin()
    const { data: existing, error: lookupError } = await db.from('profiles').select('id,role').eq('hack_club_id', identity.id).maybeSingle()
    if (lookupError) throw lookupError

    let profileId: string
    if (existing) {
      profileId = existing.id
      const update: Record<string, unknown> = {
        display_name: displayName,
        email: identity.primary_email || identity.primary_email || identity.email || null,
        ysws_eligible: typeof identity.ysws_eligible === 'boolean' ? identity.ysws_eligible : null,
        verification_status: identity.verification_status || null,
        updated_at: new Date().toISOString(),
      }
      if (adminIds.includes(identity.id) && existing.role !== 'admin') update.role = 'admin'
      const { error } = await db.from('profiles').update(update).eq('id', profileId)
      if (error) throw error
    } else {
      const { data, error } = await db.from('profiles').insert({
        hack_club_id: identity.id, display_name: displayName, email: identity.primary_email || identity.email || null,
        role: adminIds.includes(identity.id) ? 'admin' : 'participant',
        ysws_eligible: typeof identity.ysws_eligible === 'boolean' ? identity.ysws_eligible : null,
        verification_status: identity.verification_status || null,
      }).select('id').single()
      if (error || !data) throw error || new Error('No se pudo crear el perfil.')
      profileId = data.id
    }

    await createSession(profileId)
    const response = NextResponse.redirect(new URL('/app', request.url))
    response.cookies.delete('prompted_oauth_state')
    return response
  } catch (error) {
    console.error('[prompted-auth] callback failed', error instanceof Error ? error.message : 'unknown')
    return fail('sign_in_failed')
  }
}
