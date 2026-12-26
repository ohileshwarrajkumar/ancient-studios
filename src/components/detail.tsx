'use client';
import Link from 'next/link';
import {Play,BookOpen,Crown,Share2} from 'lucide-react';
import type {ContentItem} from '@/lib/data';
import {CONTENT} from '@/lib/data';
import {Row,RemindButton,useLocalList} from './ui';
export default function Detail({item,children}:{item:ContentItem;children?:React.ReactNode}){
  const {has,toggle}=useLocalList('as_watchlist');
  const related=CONTENT.filter(c=>c.slug!==item.slug&&c.universe&&c.universe===item.universe);
  return (<div>
    <section className="relative overflow-hidden">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.backdrop} alt="" className="absolute inset-0 h-full w-full object-cover opacity-45"/>
      <div className="absolute inset-0 bg-gradient-to-t from-ink via-black/50 to-transparent"/>
      <div className="relative z-10 grid gap-6 px-4 pb-10 pt-16 sm:px-8 md:grid-cols-[240px,1fr]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={item.poster} alt={item.title} className="poster-card w-52 rounded-xl border border-gold/50"/>
        <div className="self-end">
          <p className="font-cinzel text-xs tracking-[.35em] text-gold">{item.universe||'ANCIENT STUDIOS'} {item.issue?`• ${item.issue}`:''}</p>
          <h1 className="mt-2 font-cinzel text-3xl font-black gold-text sm:text-5xl">{item.title}</h1>
          <p className="mt-3 text-sm text-zinc-200">{item.year||''} {item.language} • {item.genre}
            {item.duration?` • ${item.duration}`:''}{item.chapters?` • ${item.chapters} chapters`:''}
            {item.age?` • ${item.age}`:''} • <b className="text-lightgold">{item.access.toUpperCase()}</b>
            {' '}• Status: {item.status}</p>
          <p className="mt-3 max-w-2xl text-zinc-200">{item.description}</p>
          {item.director&&<p className="mt-2 text-sm"><b className="text-gold">Director:</b> {item.director}</p>}
          {item.creator&&<p className="mt-2 text-sm"><b className="text-gold">Creator:</b> {item.creator}</p>}
          {item.cast&&<p className="text-sm"><b className="text-gold">Cast / Characters:</b> {item.cast.join(', ')}</p>}
          {item.characters&&<p className="text-sm"><b className="text-gold">Characters:</b> {item.characters.join(', ')}</p>}
          {item.releasedAt&&<p className="text-sm text-mist">Released: {new Date(item.releasedAt).toLocaleDateString('en-IN')}</p>}
          <div className="mt-5 flex flex-wrap gap-3">
            {item.status==='released'&&(item.type==='comic'
              ?<Link href={`/comics/${item.slug}/read`} className="btn-gold inline-flex items-center gap-2"><BookOpen size={17}/>Read Now</Link>
              :item.type==='story'
              ?<Link href={`/stories/${item.slug}#read`} className="btn-gold inline-flex items-center gap-2"><BookOpen size={17}/>Read Now</Link>
              :<Link href={`/watch/${item.slug}`} className="btn-gold inline-flex items-center gap-2"><Play size={17}/>Watch Now</Link>)}
            <Link href="/watch/ancient-studios-trailer" className="btn-ghost">Watch Trailer</Link>
            <button className="btn-ghost" onClick={()=>toggle(item.slug)}>{has(item.slug)?'✓ Saved':'Save to Library / Watchlist'}</button>
            {item.access==='premium'&&<Link href="/subscription" className="btn-ghost inline-flex items-center gap-2"><Crown size={16}/>Subscribe to Unlock</Link>}
            <RemindButton slug={item.slug}/>
            <button className="btn-ghost" onClick={()=>navigator.share?.({title:item.title,url:location.href}).catch(()=>{})}>
              <Share2 size={15} className="mr-1 inline"/>Share</button>
          </div>
        </div></div></section>
    {children}
    {related.length>0&&<Row title="Related" items={related}/>}
  </div>);
}
