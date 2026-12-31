import { requireProfile } from '@/lib/server/auth'
import { getSupabaseAdmin } from '@/lib/server/supabase'

type Context = { params: Promise<{ id: string }> }

export async function GET(_request: Request, context: Context) {
  const auth = await requireProfile()
  if (auth.response) return auth.response
  const { id } = await context.params
  const db = getSupabaseAdmin()
  const { data: project, error } = await db.from('projects').select('*').eq('id', id).eq('user_id', auth.profile!.id).maybeSingle()
  if (error) return Response.json({ error: 'No se pudo cargar el proyecto.' }, { status: 503 })
  if (!project) return Response.json({ error: 'No encontramos ese proyecto.' }, { status: 404 })
  const { data: devlogs } = await db.from('devlogs').select('id,title,body,created_at').eq('project_id', id).order('created_at', { ascending: false })
  return Response.json({ project, devlogs: devlogs || [] })
}

export async function PATCH(request: Request, context: Context) {
  const auth = await requireProfile()
  if (auth.response) return auth.response
  const { id } = await context.params
  const body = await request.json() as Record<string, unknown>
  const allowed: Record<string, unknown> = {}
  for (const [input, column] of [['title','title'],['description','description'],['repo_url','repo_url'],['demo_url','demo_url']] as const) {
    if (typeof body[input] === 'string') allowed[column] = (body[input] as string).trim() || null
  }
  if (typeof allowed.title === 'string' && (allowed.title.length < 2 || allowed.title.length > 100)) return Response.json({ error: 'El nombre debe tener entre 2 y 100 caracteres.' }, { status: 400 })
  const { data, error } = await getSupabaseAdmin().from('projects').update(allowed).eq('id', id).eq('user_id', auth.profile!.id).eq('status', 'draft').select('*').maybeSingle()
  if (error) return Response.json({ error: 'No se pudo guardar el proyecto.' }, { status: 503 })
  if (!data) return Response.json({ error: 'Solo puedes editar proyectos que todavía no has enviado.' }, { status: 409 })
  return Response.json({ project: data })
}
