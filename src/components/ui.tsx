'use client';
import Link from 'next/link';
import {useEffect,useState} from 'react';
import {motion} from 'framer-motion';
import {Play,BookOpen,Crown,Lock,Bell,Plus,Check,Shield,Crown as CrownIcon,Gem,User} from 'lucide-react';
import type {ContentItem} from '@/lib/data';
import {isNew} from '@/lib/logic.mjs';

export function Emblem({size=56,spin=false}:{size?:number;spin?:boolean}){
  return (<svg width={size} height={size} viewBox="0 0 100 100" aria-label="Ancient Studios emblem"
    style={spin?{animation:'spinSlow 24s linear infinite'}:undefined}>
    <defs><linearGradient id="gld" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#FFF3C4"/><stop offset=".5" stopColor="#FFD700"/><stop offset="1" stopColor="#8A6D1F"/>
    </linearGradient></defs>
    <circle cx="50" cy="50" r="46" fill="none" stroke="url(#gld)" strokeWidth="3"/>
    <circle cx="50" cy="50" r="38" fill="none" stroke="url(#gld)" strokeWidth="1" strokeDasharray="4 5"/>
    <path d="M50 18 L78 78 L64 78 L50 42 L36 78 L22 78 Z" fill="url(#gld)"/>
    <rect x="38" y="62" width="24" height="5" fill="url(#gld)"/>
    <path d="M50 8 l3 7 -3 5 -3-5z" fill="#FFD700"/>
  </svg>);
}
export function MembershipBadge({tier}:{tier?:string}){
  const map:Record<string,[any,string,string]>={
    Bronze:[Shield,'text-amber-600','BRONZE'],Silver:[CrownIcon,'text-slate-200','SILVER'],
    Gold:[CrownIcon,'text-yellow-400 drop-shadow-[0_0_8px_rgba(255,215,0,.9)]','GOLD PREMIUM'],
    Diamond:[Gem,'text-cyan-200','DIAMOND LIFETIME'],Free:[User,'text-zinc-400','FREE']};
  const [Icon,cls,label]=map[tier||'Free']||map.Free;
  return <span className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider">
    <Icon size={18} className={cls}/><span className={cls}>{label} MEMBER</span></span>;
}
export function useLocalList(key:string){
  const [list,setList]=useState<string[]>([]);
  useEffect(()=>{try{setList(JSON.parse(localStorage.getItem(key)||'[]'));}catch{}},[key]);
  const toggle=(v:string)=>{setList(prev=>{const next=prev.includes(v)?prev.filter(x=>x!==v):[...prev,v];
    localStorage.setItem(key,JSON.stringify(next));return next;});};
  return {list,toggle,has:(v:string)=>list.includes(v)};
}
export function hrefFor(item:ContentItem){
  if(item.type==='comic')return `/comics/${item.slug}`;
  if(item.type==='story')return `/stories/${item.slug}`;
  if(item.type==='series')return `/series/${item.slug}`;
  if(item.type==='game')return `/games`;
  if(item.type==='trailer')return `/watch/${item.slug}`;
  return `/movies/${item.slug}`;
}
export function PosterCard({item}:{item:ContentItem}){
  const {has,toggle}=useLocalList('as_watchlist');
  const saved=has(item.slug);
  return (<motion.div whileHover={{y:-4}} className="poster-card group relative w-[160px] sm:w-[190px] shrink-0 overflow-hidden rounded-xl border border-yellow-900/60 bg-coal">
    <Link href={hrefFor(item)} aria-label={item.title}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={item.poster} alt={item.title} loading="lazy" className="h-[230px] sm:h-[270px] w-full object-cover"/>
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"/>
      <div className="absolute left-2 top-2 flex gap-1">
        {isNew(item.releasedAt)&&<span className="rounded bg-crimson px-2 py-0.5 text-[10px] font-black tracking-widest">NEW</span>}
        {item.access==='premium'
          ?<span className="flex items-center gap-1 rounded bg-black/70 px-2 py-0.5 text-[10px] font-black text-lightgold"><Crown size={11}/>PREMIUM</span>
          :<span className="rounded bg-emerald-900/80 px-2 py-0.5 text-[10px] font-black">FREE</span>}
        {item.status!=='released'&&<span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-black uppercase">{item.status.replace('-',' ')}</span>}
      </div>
      <div className="absolute inset-x-0 bottom-0 p-3">
        <p className="line-clamp-2 text-sm font-bold leading-tight">{item.title}</p>
        <p className="mt-1 text-[11px] text-mist">{item.genre} • {item.language}{item.chapters?` • ${item.chapters} ch`:''}{item.duration?` • ${item.duration}`:''}</p>
        <span className="mt-2 inline-flex items-center gap-1 rounded bg-gold px-2.5 py-1 text-[11px] font-black text-black opacity-0 transition group-hover:opacity-100">
          {item.type==='comic'||item.type==='story'?<><BookOpen size={12}/>Read Now</>:<><Play size={12}/>Watch Now</>}
        </span>
      </div>
    </Link>
    <button onClick={()=>toggle(item.slug)} aria-label="Add to watchlist"
      className="absolute right-2 top-2 rounded-full bg-black/70 p-1.5 text-gold hover:bg-gold hover:text-black">
      {saved?<Check size={15}/>:<Plus size={15}/>}</button>
  </motion.div>);
}
export function Row({title,items,empty}:{title:string;items:ContentItem[];empty?:string}){
  if(!items.length) return empty?(
    <section className="px-4 sm:px-8 py-4"><h2 className="font-cinzel text-lg sm:text-xl font-bold gold-text">{title}</h2>
    <p className="mt-2 text-sm text-mist">{empty}</p></section>):null;
  return (<section className="py-4">
    <h2 className="px-4 sm:px-8 font-cinzel text-lg sm:text-2xl font-bold gold-text">{title}</h2>
    <div className="no-scrollbar mt-3 flex gap-3 overflow-x-auto px-4 sm:px-8 pb-2">
      {items.map(i=><PosterCard key={i.slug} item={i}/>)}
    </div></section>);
}
export function Countdown({target}:{target:string}){
  const [t,setT]=useState(()=>({days:0,hours:0,minutes:0,seconds:0}));
  useEffect(()=>{const f=()=>{let ms=Math.max(0,new Date(target).getTime()-Date.now());
    const d=Math.floor(ms/86400000);ms-=d*86400000;const h=Math.floor(ms/3600000);ms-=h*3600000;
    const m=Math.floor(ms/60000);setT({days:d,hours:h,minutes:m,seconds:Math.floor((ms-m*60000)/1000)});};
    f();const id=setInterval(f,1000);return ()=>clearInterval(id);},[target]);
  return <div className="flex gap-2">{(['days','hours','minutes','seconds'] as const).map(k=>(
    <div key={k} className="glass rounded-lg px-3 py-2 text-center min-w-[62px]">
      <div className="font-cinzel text-2xl font-black text-lightgold">{String(t[k]).padStart(2,'0')}</div>
      <div className="text-[10px] uppercase tracking-widest text-mist">{k}</div></div>))}</div>;
}
export function PremiumLock({title}:{title:string}){
  return (<div className="glass mx-auto my-10 max-w-lg rounded-2xl p-8 text-center gold-border">
    <Lock className="mx-auto text-gold" size={44}/>
    <h2 className="mt-3 font-cinzel text-2xl font-bold gold-text">Premium Content</h2>
    <p className="mt-2 text-sm text-mist">“{title}” is for premium members. Plans start at ₹19/week.</p>
    <Link href="/subscription" className="btn-gold mt-5 inline-block">Subscribe to Unlock</Link></div>);
}
export function RemindButton({slug}:{slug:string}){
  const {has,toggle}=useLocalList('as_reminders');
  return <button onClick={()=>toggle(slug)} className="btn-ghost inline-flex items-center gap-2">
    <Bell size={16}/>{has(slug)?'Reminder Set ✓':'Remind Me'}</button>;
}
export function SectionTitle({children,sub}:{children:React.ReactNode;sub?:string}){
  return <div className="px-4 sm:px-8 pt-8 pb-2"><h1 className="font-cinzel text-3xl sm:text-4xl font-black gold-text">{children}</h1>
    {sub&&<p className="mt-1 text-mist">{sub}</p>}</div>;
}
