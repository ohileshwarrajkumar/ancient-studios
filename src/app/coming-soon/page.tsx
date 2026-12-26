'use client';
import {CONTENT} from '@/lib/data';
import {Countdown,RemindButton,SectionTitle} from '@/components/ui';
export default function Page(){
 const items=CONTENT.filter(c=>c.releaseDate&&c.status!=='released');
 return (<div><SectionTitle sub="Countdowns, teasers, production status & Remind Me">Coming Soon</SectionTitle>
  <div className="grid gap-6 px-4 py-6 sm:px-8 md:grid-cols-2 xl:grid-cols-3">
   {items.map(i=><article key={i.slug} className="glass gold-border overflow-hidden rounded-2xl">
     {/* eslint-disable-next-line @next/next/no-img-element */}
     <img src={i.poster} alt={i.title} className="h-64 w-full object-cover"/>
     <div className="p-5"><span className="rounded bg-crimson px-2 py-1 text-[11px] font-black uppercase">{i.status.replace('-',' ')}</span>
      <h2 className="mt-3 font-cinzel text-xl font-bold gold-text">{i.title}</h2>
      <p className="mt-1 text-sm text-mist">{i.description}</p>
      <p className="mt-2 text-sm">Release: <b className="text-lightgold">{new Date(i.releaseDate!).toLocaleDateString('en-IN',{dateStyle:'long'})}</b></p>
      <div className="mt-4"><Countdown target={i.releaseDate!}/></div>
      <div className="mt-4 flex gap-2"><RemindButton slug={i.slug}/>
       <a href="/watch/ancient-studios-trailer" className="btn-ghost">Watch Teaser</a></div>
     </div></article>)}
  </div>
  <p className="px-4 pb-8 text-xs text-mist sm:px-8">Scheduled releases publish automatically via the server cron job (/api/cron/publish-scheduled). Unreleased full content is never exposed publicly.</p></div>);
}
