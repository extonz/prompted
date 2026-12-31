import { requireProfile } from '@/lib/server/auth'
import { getSupabaseAdmin } from '@/lib/server/supabase'

type Context = { params: Promise<{ id: string }> }

export async function POST(_request: Request, context: Context) {
  const auth = await requireProfile()
  if (auth.response) return auth.response
  const { id } = await context.params
  const { data, error } = await (getSupabaseAdmin() as any).rpc('prompted_ship_project', {
    p_owner_id: auth.profile!.id, p_project_id: id,
  })
  if (error) {
    if (error.message.includes('repository required')) return Response.json({ error: 'Add your repository link before shipping this project.' }, { status: 400 })
    if (error.message.includes('not project owner')) return Response.json({ error: 'You can only ship your own projects.' }, { status: 404 })
    return Response.json({ error: 'This project can’t be shipped right now.' }, { status: 409 })
  }
  return Response.json({ result: data })
}
