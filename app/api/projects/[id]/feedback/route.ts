import { requireProfile } from '@/lib/server/auth'
import { getSupabaseAdmin } from '@/lib/server/supabase'

type Context = { params: Promise<{ id: string }> }

export async function GET(_request: Request, context: Context) {
  const auth = await requireProfile()
  if (auth.response) return auth.response
  const { id } = await context.params
  const db = getSupabaseAdmin()
  const { data: project } = await db.from('projects').select('id').eq('id', id).eq('user_id', auth.profile!.id).maybeSingle()
  if (!project) return Response.json({ error: 'No encontramos ese proyecto.' }, { status: 404 })
  const { data, error } = await db.from('review_decisions').select('id,verdict,note,created_at')
    .eq('project_id', id).order('created_at', { ascending: false })
  if (error) return Response.json({ error: 'No se pudo cargar el comentario del equipo.' }, { status: 503 })
  return Response.json({ feedback: data || [] })
}
