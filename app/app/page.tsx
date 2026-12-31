'use client'

import { useEffect, useMemo, useState } from 'react'
import type { FormEvent } from 'react'
import './workspace.css'

type Project = { id:string; title:string; description:string; repo_url:string|null; demo_url:string|null; status:string; created_at:string }
type Log = { id:string; title:string; body:string; created_at:string }
type Feedback = { id:string; verdict:string; note:string; created_at:string }
type User = { display_name:string; role:string }
const labels:Record<string,string>={draft:'En marcha',submitted:'Enviada',in_review:'En revisión',changes_requested:'Necesita cambios',approved:'Aprobada',rejected:'No aprobada'}

export default function WorkspacePage(){
 const [user,setUser]=useState<User|null>(null),[projects,setProjects]=useState<Project[]>([]),[selectedId,setSelectedId]=useState<string|null>(null),[logs,setLogs]=useState<Log[]>([])
 const [feedback,setFeedback]=useState<Feedback[]>([])
 const [loading,setLoading]=useState(true),[error,setError]=useState(''),[notice,setNotice]=useState(''),[creating,setCreating]=useState(false),[writing,setWriting]=useState(false)
 const [form,setForm]=useState({title:'',description:'',repo_url:'',demo_url:''}),[log,setLog]=useState({title:'',body:''})
 const selected=useMemo(()=>projects.find(p=>p.id===selectedId)||null,[projects,selectedId])
 async function load(){
  setLoading(true);setError('')
  try{
   const me=await fetch('/api/me',{cache:'no-store'}).then(r=>r.json())
   if(!me.user){setUser(null);setProjects([]);return}
   setUser(me.user)
   const result=await fetch('/api/projects',{cache:'no-store'}).then(async r=>{const d=await r.json();if(!r.ok)throw Error(d.error);return d})
   setProjects(result.projects||[])
  }catch(e){setError(e instanceof Error?e.message:'No se pudo cargar tu espacio.')}
  finally{setLoading(false)}
 }
 useEffect(()=>{void load()},[])
 useEffect(()=>{if(!selectedId){setLogs([]);setFeedback([]);return}Promise.all([fetch('/api/projects/'+selectedId+'/devlogs',{cache:'no-store'}),fetch('/api/projects/'+selectedId+'/feedback',{cache:'no-store'})]).then(async([logsResponse,feedbackResponse])=>{const logsData=await logsResponse.json(),feedbackData=await feedbackResponse.json();if(!logsResponse.ok)throw Error(logsData.error);if(!feedbackResponse.ok)throw Error(feedbackData.error);setLogs(logsData.devlogs||[]);setFeedback(feedbackData.feedback||[])}).catch(e=>setError(e instanceof Error?e.message:'No se pudieron cargar los detalles.'))},[selectedId])
 async function createProject(e:FormEvent<HTMLFormElement>){
  e.preventDefault();setError('')
  const r=await fetch('/api/projects',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(form)}),d=await r.json()
  if(!r.ok){setError(d.error||'No se pudo guardar.');return}
  setProjects(p=>[d.project,...p]);setSelectedId(d.project.id);setCreating(false);setForm({title:'',description:'',repo_url:'',demo_url:''});setNotice('Proyecto guardado.')
 }
 async function shipProject(){
  if(!selected)return
  setError('')
  const r=await fetch('/api/projects/'+selected.id+'/ship',{method:'POST'}),d=await r.json()
  if(!r.ok){setError(d.error||'No se pudo enviar el proyecto.');return}
  setProjects(current=>current.map(project=>project.id===selected.id?{...project,status:'submitted'}:project))
  setNotice('Proyecto enviado. Ya está en la cola del equipo.')
 }
 async function createLog(e:FormEvent<HTMLFormElement>){
  e.preventDefault();if(!selected)return
  const r=await fetch('/api/projects/'+selected.id+'/devlogs',{method:'POST',headers:{'content-type':'application/json'},body:JSON.stringify(log)}),d=await r.json()
  if(!r.ok){setError(d.error||'No se pudo guardar el avance.');return}
  setLogs(p=>[d.devlog,...p]);setWriting(false);setLog({title:'',body:''});setNotice('Avance publicado.')
 }
 return <main className="workspace">
  <hc-nav sticky logo-href="/"><a slot="logo" className="workspace-wordmark" href="/app">Prompted<span>.</span></a><a href="/learn">Cómo funciona</a>{user&&['admin','reviewer'].includes(user.role)?<a href="/admin">Revisiones</a>:null}{user?<form action="/auth/signout" method="post"><button className="nav-signout">Salir</button></form>:<a href="/">Inicio</a>}</hc-nav>
  <div className="workspace-frame">
   <aside className="workspace-sidebar"><div className="sidebar-kicker">TU ESPACIO</div><div className="member-card"><div className="member-avatar">{user?.display_name?.[0]?.toUpperCase()||'P'}</div><div><strong>{user?.display_name||'Participante'}</strong><span>Prompted maker</span></div></div><div className="sidebar-kicker">PROYECTOS</div><button className={!selected?'side-link active':'side-link'} onClick={()=>setSelectedId(null)}>Todos los proyectos <span className="side-count">{projects.length}</span></button>{projects.map(p=><button key={p.id} className={selectedId===p.id?'side-link active':'side-link'} onClick={()=>setSelectedId(p.id)}>{p.title}</button>)}<div className="sidebar-bottom"><span className="preview-label"><span/> Datos de tu cuenta</span><p>Los proyectos y avances se guardan en la base de datos.</p></div></aside>
   <section className="workspace-content">
    {error?<div className="notice notice-error">{error}<button onClick={()=>setError('')}>×</button></div>:null}{notice?<div className="notice">{notice}<button onClick={()=>setNotice('')}>×</button></div>:null}
    {loading?<div className="loading-panel">Cargando tu espacio…</div>:!user?<div className="auth-panel"><p className="eyebrow">HACK CLUB YSWS</p><h1>Tu próximo proyecto empieza aquí.</h1><p>Entra con tu cuenta de Hack Club para crear proyectos, compartir avances y enviar tu trabajo a revisión.</p><a className="button button-primary" href="/auth/hackclub">Entrar con Hack Club →</a><p className="auth-footnote">Si el acceso no está disponible, el equipo todavía tiene que configurar las credenciales de Hack Club Auth y Supabase.</p></div>:selected?
     <><button className="back-button" onClick={()=>setSelectedId(null)}>← Todos los proyectos</button><div className="project-heading"><div><p className="eyebrow">TU PROYECTO</p><h1>{selected.title}</h1><p>{selected.description||'Todavía no has añadido una descripción.'}</p></div><span className={`status-pill status-${selected.status}`}>{labels[selected.status]||selected.status}</span></div><div className="project-links">{selected.repo_url?<div><span>Repositorio</span><a href={selected.repo_url} target="_blank" rel="noreferrer">Abrir GitHub ↗</a></div>:null}{selected.demo_url?<div><span>Demo</span><a href={selected.demo_url} target="_blank" rel="noreferrer">Abrir demo ↗</a></div>:null}<div><span>Tiempo de trabajo</span><strong>Hackatime aún no conectado</strong></div></div>{['draft','changes_requested'].includes(selected.status)?<div className="ship-panel"><div><p className="eyebrow">¿LISTO PARA COMPARTIR?</p><h2>¿Lo enviamos a revisión?</h2><p>El equipo revisará tu repositorio y los avances que has publicado. Necesitas añadir el enlace al repositorio.</p></div><button className="button button-primary" onClick={shipProject}>Enviar a revisión →</button></div>:null}{feedback.length?<section className="feedback-panel"><p className="eyebrow">MENSAJES DEL EQUIPO</p><h2>Sobre tu entrega</h2>{feedback.map(item=><article className="feedback-entry" key={item.id}><span>{labels[item.verdict]||item.verdict} · {new Date(item.created_at).toLocaleDateString("es-ES")}</span><p>{item.note}</p></article>)}</section>:null}<div className="section-heading"><div><p className="eyebrow">PROCESO</p><h2>Avances</h2></div>{["draft","changes_requested"].includes(selected.status)?<button className="button button-secondary" onClick={()=>setWriting(true)}>Añadir avance +</button>:null}</div><div className="devlog-list">{logs.length?logs.map(item=><article className="devlog-card" key={item.id}><span className="devlog-date">{new Date(item.created_at).toLocaleDateString('es-ES')}</span><h3>{item.title}</h3><p>{item.body}</p></article>):<div className="small-empty"><strong>Aún no hay avances.</strong><p>Cuenta qué has probado, qué ha cambiado o qué has aprendido.</p></div>}</div>{writing?<form className="inline-form" onSubmit={createLog}><h3>Nuevo avance</h3><label>Título<input required minLength={3} maxLength={120} value={log.title} onChange={e=>setLog({...log,title:e.target.value})}/></label><label>Qué ha pasado<textarea required minLength={10} maxLength={4000} rows={4} value={log.body} onChange={e=>setLog({...log,body:e.target.value})}/></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={()=>setWriting(false)}>Cancelar</button><button className="button button-primary">Publicar avance →</button></div></form>:null}</>:
     <><div className="page-topline"><div><p className="eyebrow">HOLA, {user.display_name.toUpperCase()}</p><h1>¿Qué estás construyendo?</h1><p>Tu sitio para llevar el proyecto desde la primera prueba hasta el envío.</p></div><button className="button button-primary create-top" onClick={()=>setCreating(true)}>Crear proyecto +</button></div><div className="overview-stats"><div><span>Proyectos</span><strong>{projects.length}</strong></div><div><span>En marcha</span><strong>{projects.filter(p=>['draft','changes_requested'].includes(p.status)).length}</strong></div><div><span>Enviados</span><strong>{projects.filter(p=>p.status!=='draft').length}</strong></div></div>{projects.length?<div className="project-list">{projects.map(p=><button className="project-row" key={p.id} onClick={()=>setSelectedId(p.id)}><span className="project-avatar">{p.title[0]?.toUpperCase()}</span><span className="project-row-copy"><strong>{p.title}</strong><span>{p.description||'Sin descripción todavía'}</span></span><span className={`status-pill status-${p.status}`}>{labels[p.status]||p.status}</span><span className="row-arrow">→</span></button>)}</div>:<div className="empty-panel"><div className="empty-art"><div className="art-window"><i/><i/><i/><b>prompted / project</b><em>+</em></div><span className="art-spark">✳</span><span className="art-star">✦</span></div><p className="eyebrow">AQUÍ EMPIEZA</p><h2>Hey! Parece que no estás cocinando nada...</h2><p>Abre un proyecto, prueba una idea y ve enseñando lo que vas descubriendo. No hace falta tenerlo todo resuelto desde el principio.</p><button className="button button-primary" onClick={()=>setCreating(true)}>Crear mi primer proyecto →</button></div>}</>}
   </section>
  </div>
  {creating?<div className="modal-backdrop" onMouseDown={e=>{if(e.target===e.currentTarget)setCreating(false)}}><section className="modal-card" role="dialog" aria-modal="true"><button className="modal-close" onClick={()=>setCreating(false)}>×</button><p className="eyebrow">NUEVA IDEA</p><h2>Vamos a darle forma.</h2><p className="modal-intro">Puedes completar los detalles más adelante. Lo importante es empezar.</p><form className="project-form" onSubmit={createProject}><label>Nombre del proyecto<input required minLength={2} maxLength={100} value={form.title} onChange={e=>setForm({...form,title:e.target.value})} placeholder="Un nombre que se entienda"/></label><label>¿Qué quieres construir?<textarea rows={4} maxLength={3000} value={form.description} onChange={e=>setForm({...form,description:e.target.value})} placeholder="Cuéntanos la idea en unas líneas."/></label><label>Repositorio de GitHub<input required type="url" value={form.repo_url} onChange={e=>setForm({...form,repo_url:e.target.value})} placeholder="https://github.com/..."/></label><label>Demo (opcional)<input type="url" value={form.demo_url} onChange={e=>setForm({...form,demo_url:e.target.value})} placeholder="https://..."/></label><div className="modal-actions"><button type="button" className="button button-secondary" onClick={()=>setCreating(false)}>Ahora no</button><button className="button button-primary">Guardar proyecto →</button></div></form></section></div>:null}
  <hc-footer logo-href="/"><a slot="logo" className="workspace-wordmark" href="/app">Prompted<span>.</span></a><span slot="about">Un espacio para construir, probar y aprender.</span><span slot="legal">Made with Hack Club.</span></hc-footer>
 </main>
}
