'use client';
import {useState} from 'react';
import dynamic from 'next/dynamic';
import {CHARACTERS} from '@/lib/data';
import {SectionTitle,useLocalList} from '@/components/ui';
const GoldenScene=dynamic(()=>import('@/components/three'),{ssr:false});
export default function Page(){
 const [sel,setSel]=useState(CHARACTERS[0]);const {has,toggle}=useLocalList('as_fav_chars');
 return (<div><SectionTitle sub="Interactive 3D character gallery">Characters</SectionTitle>
  <section className="relative mx-4 overflow-hidden rounded-3xl border border-gold/40 sm:mx-8">
    <GoldenScene className="absolute inset-0 opacity-70"/>
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={sel.img} alt={sel.name} className="h-[52vh] w-full object-cover opacity-80"/>
    <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent"/>
    <div className="absolute bottom-0 p-6"><p className="text-xs tracking-[.35em] text-gold">{sel.universe}</p>
     <h2 className="font-cinzel text-4xl font-black gold-text">{sel.name}</h2>
     <p className="font-semibold text-lightgold">{sel.role}</p><p className="mt-1 max-w-xl text-zinc-200">{sel.desc}</p>
     <button className="btn-ghost mt-3" onClick={()=>toggle(sel.slug)}>{has(sel.slug)?'★ Favourite':'☆ Add to Favourites'}</button></div>
  </section>
  <div className="no-scrollbar flex gap-3 overflow-x-auto px-4 py-6 sm:px-8">
   {CHARACTERS.map(c=><button key={c.slug} onClick={()=>setSel(c)}
     className={`poster-card relative w-[140px] shrink-0 overflow-hidden rounded-xl border ${sel.slug===c.slug?'border-lightgold':'border-yellow-900/60'}`}>
     {/* eslint-disable-next-line @next/next/no-img-element */}
     <img src={c.img} alt={c.name} loading="lazy" className="h-[180px] w-full object-cover"/>
     <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black p-2 pt-8 text-left font-cinzel text-sm font-bold text-lightgold">{c.name}</span>
   </button>)}</div></div>);
}
