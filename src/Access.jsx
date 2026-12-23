import React,{useState,useEffect,useRef} from 'react'
import {mount} from './identity.mjs'
export function Login({client,login}){
 const el=useRef(null)
 useEffect(()=>mount(client,el.current,login),[])
 return <div ref={el} className="flex justify-center"/>
}
const input='p-2 rounded-lg border border-slate-300 bg-white text-sm'
function Account({user={},save,self}){
 return <form className="flex gap-2 flex-wrap py-2 border-b border-slate-100" onSubmit={e=>{
   e.preventDefault()
   save({kind:'user',...Object.fromEntries(new FormData(e.currentTarget))})
 }}>
 <input aria-label="Name" placeholder="Full name" name="name" className={input} required readOnly={self} defaultValue={user.name}/>
 <input aria-label="MRANTI email" placeholder="Email @mranti.my" type="email" name="email" className={input+' flex-1'} required readOnly={!!user.email} defaultValue={user.email}/>
 <select aria-label="Role" disabled={self} className={input} name="role" defaultValue={user.role||'Management'}>{['Management','Owner','Admin'].map(x=><option key={x}>{x}</option>)}</select>
 <select aria-label="Status" disabled={self} className={input} name="status" defaultValue={user.status||'Active'}><option>Active</option><option>Inactive</option></select>
 <button className="primary" disabled={self}>{self?'You':user.email?'Save':'Add user'}</button>
 </form>
}
export function Access({data,save}){
 const [id,setId]=useState(String(data.missions[0]?.id||''))
 return <div className="space-y-5">
 <section className="paper p-6"><div className="eyebrow">Administration</div><h1 className="text-2xl font-bold mb-4">User management</h1>
 <Account save={save}/>
 {data.users.map(u=><Account key={u.email} user={u} self={u.email===data.email} save={save}/>)}</section>
 <section className="paper p-6 space-y-3"><h2 className="font-bold text-xl">Mission leads</h2>
 {data.missions.length?<><select aria-label="Mission" className={input+' max-w-full'} value={id} onChange={e=>setId(e.target.value)}>{data.missions.map(m=><option key={m.id} value={m.id}>{m.code} · {m.name}</option>)}</select>
 <form key={id} className="space-y-3" onSubmit={e=>{e.preventDefault();save({kind:'owners',id,emails:new FormData(e.currentTarget).getAll('emails')})}}>
 <p>Select all active Owners who can edit this mission and its pods. Saving replaces the current list.</p>
 {data.users.filter(u=>u.role==='Owner'&&u.status==='Active').map(u=><label className="block" key={u.email}><input type="checkbox" name="emails" value={u.email} defaultChecked={data.links.some(l=>l.id===id&&l.email===u.email)}/> {u.name} · {u.email}</label>)}
 <button className="primary">Save mission leads</button></form></>:<p>Create a mission first.</p>}</section>
 <section className="paper p-6 overflow-auto"><h2 className="font-bold text-xl">Recent activity · UTC</h2>
 {!data.logs.length&&<p>No changes recorded yet.</p>}
 <table className="text-left text-sm"><thead><tr>{['Time','Account','Action','Type','Record','Mission','Details'].map(h=><th className="p-2" key={h}>{h}</th>)}</tr></thead><tbody>{data.logs.map(r=><tr className="border-t" key={r[7]}>{r.slice(0,7).map((v,i)=><td className="p-2" key={i}>{v}</td>)}</tr>)}</tbody></table></section></div>
}
export function EditMission({mission,save}){
 return <details className="paper p-4 mb-4"><summary className="cursor-pointer font-bold text-blue-700">Edit mission details</summary>
 <form className="grid sm:grid-cols-2 gap-3 py-4" onSubmit={e=>{
  e.preventDefault()
  const fields=Object.fromEntries(new FormData(e.currentTarget))
  fields.budget=Number(fields.budget)
  save({...mission,...fields})
 }}>
 {Object.entries({name:'Mission name',description:'Description',missionOwner:'Lead organisation',missionDriver:'Mission driver',budget:'Budget (RM)',headlineMetric:'Headline metric',baselineValue:'Baseline',targetValue:'Target'}).map(([k,label])=><label key={k}>{label}<input className={input+' block w-full'} type={k==='budget'?'number':'text'} min={k==='budget'?0:undefined} step="any" required={k==='name'} name={k} defaultValue={mission[k]}/></label>)}
 <button className="primary">Save mission</button></form></details>
}
