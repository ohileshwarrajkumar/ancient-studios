import {notFound} from 'next/navigation';
import Link from 'next/link';
import {bySlug,CONTENT} from '@/lib/data';
import Player from '@/components/player';
import {PremiumLock,Row,SectionTitle} from '@/components/ui';
export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const item=bySlug(slug); if(!item) notFound();
  const src=item.videoUrl||item.trailerUrl||null;
  return (<div><SectionTitle sub={`${item.genre} • ${item.language}`}>{item.title}</SectionTitle>
    <div className="px-4 sm:px-8">
      {item.access==='premium'&&!item.videoUrl
        ?<><PremiumLock title={item.title}/>
          <p className="text-center text-sm text-mist">Trailer below is free. Full movie streams via private HLS after membership verification.</p>
          <div className="mx-auto mt-6 max-w-4xl"><Player src="/videos/ancient-studios-intro.mp4" poster={item.poster} title={item.title+' trailer'}/></div></>
        :src?<div className="mx-auto max-w-5xl"><Player src={src} poster={item.poster} title={item.title}/></div>
        :<p className="glass rounded-xl p-6 text-mist">Video not uploaded yet. Admin: upload to private Supabase Storage and set the HLS/MP4 path in /admin.</p>}
      {item.seasons?.map(s=><div key={s.season} className="mt-8"><h2 className="font-cinzel text-xl font-bold gold-text">Season {s.season}</h2>
        {s.episodes.map(e=><div key={e.n} className="glass mt-3 flex gap-4 rounded-xl p-3">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={e.thumb} alt="" className="h-20 w-32 rounded object-cover"/>
          <div><b>{e.title}</b><p className="text-sm text-mist">{e.desc}</p>
          <Link href={`/watch/${slug}`} className="text-sm font-bold text-gold">▶ Play / Next Episode</Link></div></div>)}</div>)}
    </div>
    <Row title="Related" items={CONTENT.filter(c=>c.slug!==slug&&c.universe===item.universe)}/></div>);
}
