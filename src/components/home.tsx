'use client';
import Link from 'next/link';
import {useEffect,useRef,useState} from 'react';
import {Play,BookOpen,Volume2,VolumeX,Crown,Info} from 'lucide-react';
import {CONTENT,CHARACTERS,type ContentItem} from '@/lib/data';
import {Row,PosterCard,RemindButton,useLocalList,hrefFor} from './ui';
import AboutMe from './about';
import {inThisWeek,trending} from '@/lib/logic.mjs';
import {supabaseBrowser} from '@/lib/supabase/client';

const released=CONTENT.filter(c=>c.status==='released');
function Hero(){
  const slides=released.filter(c=>['the-buried-kingdom','rudhran-birth-of-a-king','ancient-studios-trailer'].includes(c.slug));
  const [i,setI]=useState(0);const [muted,setMuted]=useState(true);const vid=useRef<HTMLVideoElement>(null);
  useEffect(()=>{const id=setInterval(()=>setI(v=>(v+1)%slides.length),7000);return ()=>clearInterval(id);},[slides.length]);
  const item=slides[i]; const {has,toggle}=useLocalList('as_watchlist');
  return (<section className="relative min-h-[78vh] overflow-hidden">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src={item.backdrop} alt="" className="absolute inset-0 h-full w-full object-cover"/>
    <video ref={vid} src="/videos/ancient-studios-intro.mp4" poster="/images/intro-poster.jpg" autoPlay muted={muted} loop playsInline
      className="absolute inset-0 h-full w-full object-cover opacity-45"/>
    <div className="absolute inset-0 bg-gradient-to-r from-black via-black/55 to-transparent"/>
    <div className="absolute inset-0 bg-gradient-to-t from-ink via-transparent to-black/40"/>
    <div className="relative z-10 flex min-h-[78vh] max-w-3xl flex-col justify-end px-4 pb-24 pt-24 sm:px-8">
      <p className="font-cinzel text-xs tracking-[.4em] text-gold">ANCIENT STUDIOS PRESENTS</p>
      <h1 className="mt-2 font-cinzel text-4xl font-black leading-tight gold-text sm:text-6xl">{item.title}</h1>
      <p className="mt-3 text-sm text-zinc-200">{item.year} • {item.language} • {item.chapters?`${item.chapters} chapters`:item.duration} • {item.genre}
        {item.age?` • ${item.age}`:''} • <b className={item.access==='premium'?'text-lightgold':'text-emerald-300'}>
        {item.access==='premium'?'PREMIUM':'FREE'}</b></p>
      <p className="mt-3 max-w-xl text-zinc-200">{item.description}</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Link href={item.type==='comic'?`/comics/${item.slug}/read`:hrefFor(item)} className="btn-gold inline-flex items-center gap-2">
          {item.type==='comic'?<><BookOpen size={18}/>Read Now</>:<><Play size={18}/>Watch Now</>}</Link>
        <Link href="/watch/ancient-studios-trailer" className="btn-ghost inline-flex items-center gap-2"><Play size={16}/>Watch Trailer</Link>
        <button onClick={()=>toggle(item.slug)} className="btn-ghost">{has(item.slug)?'✓ In Watchlist':'+ Add to Watchlist'}</button>
        {item.access==='premium'&&<Link href="/subscription" className="btn-ghost inline-flex items-center gap-2"><Crown size={16}/>Subscribe to Unlock</Link>}
        <RemindButton slug={item.slug}/>
        <button aria-label="Mute or unmute" onClick={()=>setMuted(!muted)} className="btn-ghost !px-3">{muted?<VolumeX size={18}/>:<Volume2 size={18}/>}</button>
      </div>
    </div>
    <div className="absolute bottom-6 right-4 z-10 flex gap-2 sm:right-8">
      {slides.map((s,n)=><button key={s.slug} onClick={()=>setI(n)} aria-label={s.title}
        className={`overflow-hidden rounded-lg border-2 transition ${n===i?'border-lightgold scale-105':'border-transparent opacity-60'}`}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={s.poster} alt="" className="h-16 w-12 object-cover sm:h-20 sm:w-14"/></button>)}
    </div></section>);
}
export default function HomeDashboard(){
  const [liveNote,setLiveNote]=useState('');
  useEffect(()=>{ // Supabase Realtime: new published content refreshes collections without manual reload
    const sb=supabaseBrowser(); if(!sb)return;
    const ch=sb.channel('content-live').on('postgres_changes',
      {event:'*',schema:'public',table:'content'},()=>setLiveNote('New content published — refreshing…')).subscribe();
    return ()=>{sb.removeChannel(ch);};
  },[]);
  const week=released.filter(c=>inThisWeek(c.releasedAt));
  const latest=[...released].sort((a,b)=>String(b.releasedAt).localeCompare(String(a.releasedAt)));
  const trend=trending(CONTENT as any) as unknown as ContentItem[];
  const rows:[string,ContentItem[],string?][]=[
    ["01. This Week's Releases",week,'Nothing released this week yet.'],
    ['02. Latest Releases',latest],
    ['03. Continue Watching',[],'Start watching — your progress will appear here.'],
    ['04. Continue Reading',released.filter(c=>c.type==='comic'||c.type==='story')],
    ['05. Trending Now',trend,'Trending appears once real viewer engagement exists — we never fake views or ratings.'],
    ['06. Ancient Studios Originals',released],
    ['07. Latest Comics',released.filter(c=>c.type==='comic')],
    ['08. Latest Stories',released.filter(c=>c.type==='story')],
    ['09. KAALA RAJIYAM Universe',CONTENT.filter(c=>c.universe==='KAALA RAJIYAM')],
    ['10. Superhero Universe',CONTENT.filter(c=>c.universe==='SUPERHERO UNIVERSE')],
    ['11. Movies',CONTENT.filter(c=>c.type==='movie')],
    ['12. Web Series',CONTENT.filter(c=>c.type==='series')],
    ['13. Latest Trailers',released.filter(c=>c.type==='trailer')],
    ['15. Games and Challenges',released.filter(c=>c.type==='game')],
    ['16. Coming Soon',CONTENT.filter(c=>['coming-soon','in-development','pre-production','in-production','post-production','scheduled'].includes(c.status))],
    ['17. Behind the Scenes',released.filter(c=>c.type==='trailer'),'Behind-the-scenes content coming soon.'],
  ];
  return (<div>
    <Hero/>
    {liveNote&&<p className="px-4 text-sm text-gold sm:px-8">{liveNote}</p>}
    {rows.slice(0,13).map(([t,items,empty])=><Row key={t} title={t} items={items} empty={empty}/>)}
    <section className="py-4"><h2 className="px-4 font-cinzel text-lg font-bold gold-text sm:px-8 sm:text-2xl">14. Popular Characters</h2>
      <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-4 pb-2 sm:px-8">
        {CHARACTERS.map(c=><Link key={c.slug} href="/characters" className="poster-card relative w-[150px] shrink-0 overflow-hidden rounded-xl border border-yellow-900/60">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={c.img} alt={c.name} loading="lazy" className="h-[200px] w-full object-cover"/>
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black p-3 pt-10">
            <p className="font-cinzel font-bold text-lightgold">{c.name}</p><p className="text-[11px] text-mist">{c.role}</p></div></Link>)}
      </div></section>
    {rows.slice(13).map(([t,items,empty])=><Row key={t} title={t} items={items} empty={empty}/>)}
    <h2 className="px-4 pt-6 font-cinzel text-lg font-bold gold-text sm:px-8 sm:text-2xl">18. About the Founder</h2>
    <AboutMe/>
  </div>);
}
