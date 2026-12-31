import { requireStaff } from '@/lib/server/auth'
import { getSupabaseAdmin } from '@/lib/server/supabase'

type Context = { params: Promise<{ id: string }> }

export async function POST(request: Request, context: Context) {
  const auth = await requireStaff()
  if (auth.response) return auth.response
  const { id } = await context.params
  const body = await request.json() as { verdict?: string; note?: string }
  const verdict = body.verdict
  const note = typeof body.note === 'string' ? body.note.trim() : ''
  if (!['approved','changes_requested','rejected'].includes(verdict || '')) {
    return Response.json({ error: 'Choose a valid review decision.' }, { status: 400 })
  }
  if (note.length < 8 || note.length > 3000) {
    return Response.json({ error: 'Add a note of at least 8 characters so the maker knows why.' }, { status: 400 })
  }
  const { data, error } = await (getSupabaseAdmin() as any).rpc('prompted_review_submission', {
    p_actor_id: auth.profile!.id, p_project_id: id, p_verdict: verdict, p_note: note,
  })
  if (error) {
    const message = error.message.includes('not reviewable') ? 'This submission isn’t waiting for review anymore.' : 'Couldn’t save that decision.'
    return Response.json({ error: message }, { status: 409 })
  }
  return Response.json({ result: data })
}
