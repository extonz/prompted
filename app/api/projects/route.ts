import { requireProfile } from '@/lib/server/auth'
import { getSupabaseAdmin } from '@/lib/server/supabase'

export async function GET() {
  const auth = await requireProfile()
  if (auth.response) return auth.response
  try {
    const { data, error } = await getSupabaseAdmin().from('projects')
      .select('id,title,description,repo_url,demo_url,hackatime_project_name,status,created_at,updated_at,shipped_at')
      .eq('user_id', auth.profile!.id).order('updated_at', { ascending: false })
    if (error) throw error
    return Response.json({ projects: data || [] })
  } catch {
    return Response.json({ error: 'Couldn’t load your projects.' }, { status: 503 })
  }
}

export async function POST(request: Request) {
  const auth = await requireProfile()
  if (auth.response) return auth.response
  try {
    const body = await request.json() as Record<string, unknown>
    const title = typeof body.title === 'string' ? body.title.trim() : ''
    const description = typeof body.description === 'string' ? body.description.trim() : ''
    const repoUrl = typeof body.repo_url === 'string' ? body.repo_url.trim() : ''
    const demoUrl = typeof body.demo_url === 'string' ? body.demo_url.trim() : ''
    if (title.length < 2 || title.length > 100) return Response.json({ error: 'Project names need to be between 2 and 100 characters.' }, { status: 400 })
    if (description.length > 3000) return Response.json({ error: 'Keep the description under 3,000 characters.' }, { status: 400 })
    for (const value of [repoUrl, demoUrl].filter(Boolean)) {
      try { const url = new URL(value); if (!['http:', 'https:'].includes(url.protocol)) throw new Error() }
      catch { return Response.json({ error: 'Links need to be valid http:// or https:// URLs.' }, { status: 400 }) }
    }
    const { data, error } = await getSupabaseAdmin().from('projects').insert({
      user_id: auth.profile!.id, title, description, repo_url: repoUrl || null, demo_url: demoUrl || null,
    }).select('id,title,description,repo_url,demo_url,status,created_at').single()
    if (error) throw error
    return Response.json({ project: data }, { status: 201 })
  } catch {
    return Response.json({ error: 'Couldn’t create that project. Give it another try.' }, { status: 503 })
  }
}
