import Link from 'next/link';
import {UNIVERSES,CONTENT,CHARACTERS} from '@/lib/data';
import {Row,SectionTitle} from '@/components/ui';
export default function Page(){
 return (<div><SectionTitle sub="Original cinematic universes by Ohileshwar Rajkumar">Cinematic Universe</SectionTitle>
  {UNIVERSES.map(u=><section key={u.slug} className="py-4">
    <div className="px-4 sm:px-8"><Link href={`/universe/${u.slug}`}>
      <h2 className="font-cinzel text-2xl font-black gold-text hover:underline">{u.name}</h2></Link>
      <p className="text-mist">{u.desc}</p></div>
    <Row title="" items={CONTENT.filter(c=>c.universe===u.name.split(' —')[0])}/>
  </section>)}
  <p className="px-4 text-sm text-mist sm:px-8">{CHARACTERS.length} characters across both universes. Initial projects are drafts until admin confirms release status.</p></div>);
}
