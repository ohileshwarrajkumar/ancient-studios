import {notFound} from 'next/navigation';
import {UNIVERSES,CONTENT,CHARACTERS} from '@/lib/data';
import {Row,SectionTitle} from '@/components/ui';
export default async function Page({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params; const u=UNIVERSES.find(x=>x.slug===slug); if(!u)notFound();
 const key=u.name.split(' —')[0];
 const items=CONTENT.filter(c=>c.universe===key);
 const chars=CHARACTERS.filter(c=>c.universe===key);
 return (<div><SectionTitle sub={u.desc}>{u.name}</SectionTitle>
  <section className="px-4 py-6 sm:px-8"><h2 className="font-cinzel text-xl font-bold gold-text">Universe Timeline</h2>
   <ol className="mt-4 space-y-3 border-l-2 border-gold/50 pl-6">
    {items.map(i=><li key={i.slug} className="relative"><span className="absolute -left-[31px] top-1 h-3 w-3 rounded-full bg-lightgold"/>
      <b>{i.title}</b> <span className="text-sm text-mist">— {i.type} • {i.status} • {i.access}</span></li>)}
   </ol></section>
  <Row title="Movies & Comics" items={items}/>
  <section className="px-4 py-6 sm:px-8"><h2 className="font-cinzel text-xl font-bold gold-text">Characters & Connections</h2>
   <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{chars.map(c=>
    <article key={c.slug} className="glass rounded-xl p-4"><b className="font-cinzel text-lightgold">{c.name}</b>
     <p className="text-sm text-gold">{c.role}</p><p className="mt-1 text-sm text-mist">{c.desc}</p></article>)}</div></section>
 </div>);
}
