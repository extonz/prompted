import { requireProfile } from '@/lib/server/auth'
import { getSupabaseAdmin } from '@/lib/server/supabase'

type Context = { params: Promise<{ id: string }> }

export async function GET(_request: Request, context: Context) {
  const auth = await requireProfile()
  if (auth.response) return auth.response
  const { id } = await context.params
  const db = getSupabaseAdmin()
  const { data: project } = await db.from('projects').select('id').eq('id', id).eq('user_id', auth.profile!.id).maybeSingle()
  if (!project) return Response.json({ error: 'We couldn’t find that project.' }, { status: 404 })
  const { data, error } = await db.from('devlogs').select('id,title,body,created_at').eq('project_id', id).order('created_at', { ascending: false })
  if (error) return Response.json({ error: 'Couldn’t load the build updates.' }, { status: 503 })
  return Response.json({ devlogs: data || [] })
}

export async function POST(request: Request, context: Context) {
  const auth = await requireProfile()
  if (auth.response) return auth.response
  const { id } = await context.params
  const body = await request.json() as Record<string, unknown>
  const title = typeof body.title === 'string' ? body.title.trim() : ''
  const content = typeof body.body === 'string' ? body.body.trim() : ''
  if (title.length < 3 || title.length > 120 || content.length < 10 || content.length > 4000) {
    return Response.json({ error: 'Give your update a title and a description between 10 and 4,000 characters.' }, { status: 400 })
  }
  const db = getSupabaseAdmin()
  const { data: project } = await db.from('projects').select('id,status').eq('id', id).eq('user_id', auth.profile!.id).maybeSingle()
  if (!project) return Response.json({ error: 'We couldn’t find that project.' }, { status: 404 })
  if (!['draft','changes_requested'].includes(project.status)) return Response.json({ error: 'Updates are locked while a project is under review or has a final decision.' }, { status: 409 })
  const { data, error } = await db.from('devlogs').insert({ project_id: id, user_id: auth.profile!.id, title, body: content }).select('id,title,body,created_at').single()
  if (error) return Response.json({ error: 'Couldn’t save that update.' }, { status: 503 })
  return Response.json({ devlog: data }, { status: 201 })
}
