import { getCurrentProfile } from '@/lib/server/auth'

export async function GET() {
  try {
    const profile = await getCurrentProfile()
    if (!profile) return Response.json({ user: null })
    return Response.json({ user: profile })
  } catch {
    return Response.json({ error: 'Prompted can’t reach its database right now.' }, { status: 503 })
  }
}
