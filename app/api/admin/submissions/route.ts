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
    const projectRows: Array<{id:string;user_id:string;title:string;description:string;repo_url:string|null;demo_url:string|null;hackatime_project_name:string|null;status:string;created_at:string;shipped_at:string|null;updated_at:string}> = projects || []
    const ids = projectRows.map((project) => project.user_id)
    const projectIds = projectRows.map((project) => project.id)
    const [{ data: profiles }, { data: devlogs }, { data: assignments }, { data: reviewers }, { data: events }] = await Promise.all([
      ids.length ? db.from('profiles').select('id,display_name,hack_club_id').in('id', ids) : Promise.resolve({ data: [] }),
      projectIds.length ? db.from('devlogs').select('id,project_id,title,body,created_at').in('project_id', projectIds).order('created_at', { ascending: false }) : Promise.resolve({ data: [] }),
      projectIds.length ? db.from('review_assignments').select('project_id,reviewer_id').in('project_id', projectIds) : Promise.resolve({ data: [] }),
      db.from('profiles').select('id,display_name,hack_club_id').in('role', ['admin','reviewer']).order('display_name'),
      projectIds.length ? db.from('project_events').select('id,project_id,kind,details,created_at').in('project_id', projectIds).order('created_at', { ascending: false }) : Promise.resolve({ data: [] }),
    ])
    const profileRows = (profiles || []) as Array<{id:string;display_name:string;hack_club_id:string}>
    const reviewerRows = (reviewers || []) as Array<{id:string;display_name:string;hack_club_id:string}>
    const devlogRows = (devlogs || []) as Array<{id:string;project_id:string;title:string;body:string;created_at:string}>
    const assignmentRows = (assignments || []) as Array<{project_id:string;reviewer_id:string}>
    const eventRows = (events || []) as Array<{id:string;project_id:string;kind:string;details:Record<string,unknown>;created_at:string}>
    const profileById = new Map(profileRows.map((profile) => [profile.id, profile]))
    const reviewerById = new Map(reviewerRows.map((profile) => [profile.id, profile]))
    const logsByProject = new Map<string, number>()
    const entriesByProject = new Map<string, Array<{id:string;title:string;body:string;created_at:string}>>()
    for (const log of devlogRows) {
      logsByProject.set(log.project_id, (logsByProject.get(log.project_id) || 0) + 1)
      entriesByProject.set(log.project_id, [...(entriesByProject.get(log.project_id) || []), log])
    }
    const eventsByProject = new Map<string, Array<{id:string;kind:string;details:Record<string,unknown>;created_at:string}>>()
    for (const event of eventRows) eventsByProject.set(event.project_id, [...(eventsByProject.get(event.project_id) || []), event])
    const assignedByProject = new Map<string, Array<{id:string;display_name:string;hack_club_id:string}>>()
    for (const assignment of assignmentRows) {
      const reviewer = reviewerById.get(assignment.reviewer_id)
      if (reviewer) assignedByProject.set(assignment.project_id, [...(assignedByProject.get(assignment.project_id) || []), reviewer])
    }
    return Response.json({
      submissions: projectRows.map((project) => ({
        ...project,
        owner: profileById.get(project.user_id) || null,
        devlog_count: logsByProject.get(project.id) || 0,
        devlogs: entriesByProject.get(project.id) || [],
        events: eventsByProject.get(project.id) || [],
        reviewers: assignedByProject.get(project.id) || [],
      })),
      reviewers: reviewerRows,
      can_assign: auth.profile!.role === 'admin',
    })
  } catch {
    return Response.json({ error: 'No se pudo cargar la cola de entregas.' }, { status: 503 })
  }
}
