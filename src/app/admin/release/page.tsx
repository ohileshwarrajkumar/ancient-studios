'use client';
import {useState} from 'react';
import {SectionTitle} from '@/components/ui';
const STEPS=['Content Type','Information','Upload','Access','Quiz (optional)','Release Settings','Preview & Confirm'];
export default function Page(){
 const [step,setStep]=useState(0);const [msg,setMsg]=useState('');
 const [f,setF]=useState<any>({type:'comic',access:'free',release:'draft',title:'',description:'',
   genre:'',language:'Tamil',creator:'Ohileshwar Rajkumar',releaseDate:'',quiz:''});
 const set=(k:string)=>(e:any)=>setF({...f,[k]:e.target.value});
 const publish=async()=>{const r=await fetch('/api/admin/publish',{method:'POST',
   headers:{'Content-Type':'application/json'},body:JSON.stringify(f)});
   const d=await r.json();setMsg(r.ok?`✅ ${d.message}`:`⚠️ ${d.message||'Failed'}`);};
 return (<div><SectionTitle sub="Publish without editing source code">Admin Release Wizard</SectionTitle>
  <div className="mx-auto max-w-3xl px-4 py-6">
   <ol className="flex flex-wrap gap-2">{STEPS.map((s,i)=>
     <li key={s} className={`rounded-full px-3 py-1.5 text-xs font-bold ${i===step?'bg-gold text-black':'glass text-mist'}`}>
       {i+1}. {s}</li>)}</ol>
   <div className="glass gold-border mt-6 rounded-3xl p-6">
    {step===0&&<div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
      {['movie','series','comic','story','trailer','game'].map(t=>
       <button key={t} onClick={()=>setF({...f,type:t})}
        className={`rounded-xl border p-4 font-cinzel font-bold capitalize ${f.type===t?'border-lightgold bg-gold/20':'border-zinc-700'}`}>{t}</button>)}</div>}
    {step===1&&<div className="space-y-3">
      <input className="input" placeholder="Title *" value={f.title} onChange={set('title')}/>
      <textarea className="input" placeholder="Description" value={f.description} onChange={set('description')}/>
      <div className="grid gap-3 sm:grid-cols-3">
        <input className="input" placeholder="Genre" value={f.genre} onChange={set('genre')}/>
        <input className="input" placeholder="Language" value={f.language} onChange={set('language')}/>
        <input className="input" placeholder="Creator" value={f.creator} onChange={set('creator')}/></div>
      <label className="block text-sm text-mist">Poster / thumbnail
        <input type="file" accept="image/*" className="input mt-1"/></label>
      <label className="block text-sm text-mist">Background artwork / video
        <input type="file" accept="image/*,video/*" className="input mt-1"/></label></div>}
    {step===2&&<div className="space-y-3 text-sm text-mist">
      <p>Upload goes to <b className="text-lightgold">private Supabase Storage</b> (premium) or public bucket (free posters/trailers).</p>
      <label className="block">Video / PDF / chapter images / 3D model
        <input type="file" multiple className="input mt-1"/></label>
      <textarea className="input" placeholder="…or paste story text / HLS URL" onChange={set('mediaUrl')}/></div>}
    {step===3&&<div className="flex gap-3">{['free','premium','preview'].map(a=>
      <button key={a} onClick={()=>setF({...f,access:a})}
       className={`flex-1 rounded-xl border p-4 font-bold capitalize ${f.access===a?'border-lightgold bg-gold/20':'border-zinc-700'}`}>
       {a==='preview'?'Free Preview':a}</button>)}</div>}
    {step===4&&<textarea className="input" rows={5} value={f.quiz} onChange={set('quiz')}
      placeholder={'Optional quiz — one per line:\nQuestion | Option A | Option B | Option C | Option D | Correct (1-4) | Explanation'}/>}
    {step===5&&<div className="space-y-3">
      <div className="flex gap-3">{[['now','Publish Now'],['schedule','Schedule Release'],['draft','Save Draft']].map(([v,l])=>
        <button key={v} onClick={()=>setF({...f,release:v})}
         className={`flex-1 rounded-xl border p-3 font-bold ${f.release===v?'border-lightgold bg-gold/20':'border-zinc-700'}`}>{l}</button>)}</div>
      {f.release==='schedule'&&<input type="datetime-local" className="input" value={f.releaseDate} onChange={set('releaseDate')}/>}</div>}
    {step===6&&<div className="text-sm"><h3 className="font-cinzel text-xl font-bold gold-text">{f.title||'(No title)'}</h3>
      <p className="mt-2 text-mist">{f.type} • {f.genre} • {f.language} • {f.access} • {f.release}
      {f.releaseDate?` • ${f.releaseDate}`:''}</p><p className="mt-2">{f.description}</p>
      {msg&&<p className="mt-4 rounded-xl bg-white/10 p-3">{msg}</p>}</div>}
    <div className="mt-6 flex justify-between">
      <button className="btn-ghost" disabled={step===0} onClick={()=>setStep(step-1)}>← Back</button>
      {step<6?<button className="btn-gold" onClick={()=>setStep(step+1)}>Next →</button>
        :<button className="btn-gold" onClick={publish}>Confirm & {f.release==='now'?'Publish':f.release==='schedule'?'Schedule':'Save Draft'}</button>}
    </div>
   </div>
   <p className="mt-3 text-xs text-mist">After publish: dashboards update via Supabase Realtime and eligible users get notifications.</p>
  </div></div>);
}
