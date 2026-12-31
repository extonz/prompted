import { getCurrentProfile } from '@/lib/server/auth'

export async function GET() {
  try {
    const profile = await getCurrentProfile()
    if (!profile) return Response.json({ user: null })
    return Response.json({ user: profile })
  } catch {
    return Response.json({ error: 'La plataforma todavía no está conectada a la base de datos.' }, { status: 503 })
  }
}
