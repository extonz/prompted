import { jwtVerify, SignJWT } from 'jose'
import { cookies } from 'next/headers'
import { getSupabaseAdmin } from './supabase'

const COOKIE = 'prompted_session'
const SESSION_SECONDS = 60 * 60 * 24 * 7

function secret() {
  const value = process.env.AUTH_SECRET
  if (!value || value.length < 32) throw new Error('AUTH_SECRET debe tener al menos 32 caracteres.')
  return new TextEncoder().encode(value)
}

export type PromptedProfile = {
  id: string
  hack_club_id: string
  display_name: string
  email: string | null
  role: 'participant' | 'reviewer' | 'admin'
  ysws_eligible: boolean | null
  verification_status: string | null
}

export async function createSession(profileId: string) {
  const token = await new SignJWT({})
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(profileId)
    .setIssuer('prompted')
    .setAudience('prompted-web')
    .setIssuedAt()
    .setExpirationTime(`${SESSION_SECONDS}s`)
    .sign(secret())
  const jar = await cookies()
  jar.set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
    maxAge: SESSION_SECONDS,
  })
}

export async function clearSession() {
  const jar = await cookies()
  jar.set(COOKIE, '', { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'lax', path: '/', maxAge: 0 })
}

export async function getCurrentProfile(): Promise<PromptedProfile | null> {
  const jar = await cookies()
  const token = jar.get(COOKIE)?.value
  if (!token) return null
  try {
    const { payload } = await jwtVerify(token, secret(), { issuer: 'prompted', audience: 'prompted-web' })
    if (!payload.sub) return null
    const { data, error } = await getSupabaseAdmin()
      .from('profiles')
      .select('id,hack_club_id,display_name,email,role,ysws_eligible,verification_status')
      .eq('id', payload.sub)
      .maybeSingle()
    if (error || !data) return null
    return data as PromptedProfile
  } catch {
    return null
  }
}

export async function requireProfile() {
  const profile = await getCurrentProfile()
  if (!profile) return { profile: null, response: Response.json({ error: 'Inicia sesión con Hack Club para continuar.' }, { status: 401 }) }
  return { profile, response: null }
}

export async function requireStaff() {
  const result = await requireProfile()
  if (result.response) return result
  if (!result.profile || !['admin', 'reviewer'].includes(result.profile.role)) {
    return { profile: null, response: Response.json({ error: 'Esta zona es solo para el equipo de Prompted.' }, { status: 403 }) }
  }
  return result
}
