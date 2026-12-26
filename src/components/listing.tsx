'use client';
import {useMemo,useState} from 'react';
import type {ContentItem} from '@/lib/data';
import {PosterCard,SectionTitle} from './ui';
export default function Listing({title,sub,items}:{title:string;sub?:string;items:ContentItem[]}){
  const [q,setQ]=useState('');const [access,setAccess]=useState('all');const [lang,setLang]=useState('all');
  const langs=[...new Set(items.map(i=>i.language))];
  const shown=useMemo(()=>items.filter(i=>
    (access==='all'||i.access===access)&&(lang==='all'||i.language===lang)&&
    (i.title+i.genre+(i.universe||'')).toLowerCase().includes(q.toLowerCase())),[items,q,access,lang]);
  return (<div><SectionTitle sub={sub}>{title}</SectionTitle>
    <div className="flex flex-wrap gap-2 px-4 py-4 sm:px-8">
      <input className="input max-w-xs" placeholder="Search title / genre…" value={q} onChange={e=>setQ(e.target.value)}/>
      <select className="rounded-lg bg-coal p-3" value={access} onChange={e=>setAccess(e.target.value)} aria-label="Access filter">
        <option value="all">Free + Premium</option><option value="free">Free</option><option value="premium">Premium</option></select>
      <select className="rounded-lg bg-coal p-3" value={lang} onChange={e=>setLang(e.target.value)} aria-label="Language filter">
        <option value="all">All Languages</option>{langs.map(l=><option key={l}>{l}</option>)}</select>
    </div>
    {shown.length?<div className="flex flex-wrap gap-4 px-4 sm:px-8">{shown.map(i=><PosterCard key={i.slug} item={i}/>)}</div>
      :<p className="px-4 text-mist sm:px-8">No content here yet. Admin can publish from /admin — it will appear automatically.</p>}
  </div>);
}
