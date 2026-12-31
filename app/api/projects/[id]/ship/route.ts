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
    if (error.message.includes('repository required')) return Response.json({ error: 'Añade el enlace a tu repositorio antes de enviar el proyecto.' }, { status: 400 })
    if (error.message.includes('not project owner')) return Response.json({ error: 'No puedes enviar un proyecto que no es tuyo.' }, { status: 404 })
    return Response.json({ error: 'Este proyecto no se puede enviar ahora mismo.' }, { status: 409 })
  }
  return Response.json({ result: data })
}
