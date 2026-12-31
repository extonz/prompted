import { requireStaff } from '@/lib/server/auth'
import { getSupabaseAdmin } from '@/lib/server/supabase'

export async function GET(request: Request) {
  const auth = await requireStaff()
  if (auth.response) return auth.response
  try {
    const { searchParams } = new URL(request.url)
    const status = searchParams.get('status')
    const db = getSupabaseAdmin()
    let query = db.from('projects').select('id,user_id,title,description,repo_url,demo_url,hackatime_project_name,status,created_at,shipped_at,updated_at').order('shipped_at', { ascending: true, nullsFirst: false })
    if (status && ['draft','submitted','in_review','changes_requested','approved','rejected'].includes(status)) query = query.eq('status', status)
    const { data: projects, error } = await query
    if (error) throw error
    const ids = (projects || []).map(project => project.user_id)
    const projectIds = (projects || []).map(project => project.id)
    const [{ data: profiles }, { data: devlogs }, { data: assignments }, { data: reviewers }] = await Promise.all([
      ids.length ? db.from('profiles').select('id,display_name,hack_club_id').in('id', ids) : Promise.resolve({ data: [] }),
      projectIds.length ? db.from('devlogs').select('project_id').in('project_id', projectIds) : Promise.resolve({ data: [] }),
      projectIds.length ? db.from('review_assignments').select('project_id,reviewer_id').in('project_id', projectIds) : Promise.resolve({ data: [] }),
      db.from('profiles').select('id,display_name,hack_club_id').in('role', ['admin','reviewer']).order('display_name'),
    ])
    const profileById = new Map((profiles || []).map(profile => [profile.id, profile]))
    const reviewerById = new Map((reviewers || []).map(profile => [profile.id, profile]))
    const logsByProject = new Map<string, number>()
    for (const log of devlogs || []) logsByProject.set(log.project_id, (logsByProject.get(log.project_id) || 0) + 1)
    const assignedByProject = new Map<string, Array<{id:string;display_name:string;hack_club_id:string}>>()
    for (const assignment of assignments || []) {
      const reviewer = reviewerById.get(assignment.reviewer_id)
      if (reviewer) assignedByProject.set(assignment.project_id, [...(assignedByProject.get(assignment.project_id) || []), reviewer])
    }
    return Response.json({
      submissions: (projects || []).map(project => ({
        ...project,
        owner: profileById.get(project.user_id) || null,
        devlog_count: logsByProject.get(project.id) || 0,
        reviewers: assignedByProject.get(project.id) || [],
      })),
      reviewers: reviewers || [],
    })
  } catch {
    return Response.json({ error: 'No se pudo cargar la cola de entregas.' }, { status: 503 })
  }
}
