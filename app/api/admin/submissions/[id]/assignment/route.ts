import { requireStaff } from '@/lib/server/auth'
import { getSupabaseAdmin } from '@/lib/server/supabase'

type Context = { params: Promise<{ id: string }> }

export async function PUT(request: Request, context: Context) {
  const auth = await requireStaff()
  if (auth.response) return auth.response
  const { id } = await context.params
  const body = await request.json() as { reviewer_id?: string | null }
  if (body.reviewer_id !== null && typeof body.reviewer_id !== 'string') {
    return Response.json({ error: 'Choose someone from the team.' }, { status: 400 })
  }
  const { error } = await (getSupabaseAdmin() as any).rpc('prompted_assign_reviewer', {
    p_actor_id: auth.profile!.id, p_project_id: id, p_reviewer_id: body.reviewer_id || null,
  })
  if (error) return Response.json({ error: 'Couldn’t update the reviewer assignment.' }, { status: 409 })
  return Response.json({ ok: true })
}
