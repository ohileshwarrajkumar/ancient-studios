'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {STORY_CHAPTERS} from '@/lib/data';
export default function StoryReader({slug}:{slug:string}){
  const chapters=STORY_CHAPTERS[slug]||[];
  const [ch,setCh]=useState(0);const [lang,setLang]=useState<'en'|'ta'>('en');
  const [size,setSize]=useState(18);const [mode,setMode]=useState<'dark'|'sepia'>('dark');
  const [marked,setMarked]=useState(false);
  useEffect(()=>{const p=Number(localStorage.getItem('as_story_'+slug)||0);if(p<chapters.length)setCh(p);},[slug,chapters.length]);
  if(!chapters.length)return <p className="px-4 text-mist sm:px-8">Chapters will appear here when published.</p>;
  const c=chapters[ch];
  return (<section id="read" className="mx-auto max-w-3xl px-4 py-8">
    <div className="mb-4 flex flex-wrap gap-2">
      <select value={ch} onChange={e=>{setCh(+e.target.value);localStorage.setItem('as_story_'+slug,e.target.value);}}
        className="rounded-lg bg-coal p-2.5" aria-label="Chapter">
        {chapters.map((x,i)=><option key={x.n} value={i}>{x.title}{x.access==='premium'?' 🔒':''}</option>)}</select>
      <button className="btn-ghost !py-2" onClick={()=>setLang(lang==='en'?'ta':'en')}>{lang==='en'?'தமிழில் படி':'Read in English'}</button>
      <button className="btn-ghost !py-2" onClick={()=>setSize(Math.min(26,size+2))}>A+</button>
      <button className="btn-ghost !py-2" onClick={()=>setSize(Math.max(14,size-2))}>A−</button>
      <button className="btn-ghost !py-2" onClick={()=>setMode(mode==='dark'?'sepia':'dark')}>{mode==='dark'?'Sepia':'Dark'} Mode</button>
      <button className="btn-ghost !py-2" onClick={()=>setMarked(!marked)}>{marked?'🔖 Bookmarked':'Bookmark'}</button>
    </div>
    <div className={`rounded-2xl p-6 leading-loose sm:p-10 ${mode==='dark'?'glass':'bg-[#f3e5c3] text-[#3b2d16]'}`}
      style={{fontSize:size}}>
      <h2 className="font-cinzel text-2xl font-bold">{c.title}</h2>
      {c.access==='premium'
        ?<div className="mt-4"><p>🔒 Premium chapter.</p>
          <Link href="/subscription" className="btn-gold mt-4 inline-block">Subscribe to Unlock</Link></div>
        :<p className={`mt-4 ${lang==='ta'?'font-tamil':''}`}>{lang==='ta'?c.ta:c.en}</p>}
      <p className="mt-6 text-sm opacity-70">Progress: chapter {ch+1}/{chapters.length} • Continue reading is automatic</p>
    </div></section>);
}
