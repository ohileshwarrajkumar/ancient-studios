import {notFound} from 'next/navigation';
import Link from 'next/link';
import {bySlug,READER_PAGES} from '@/lib/data';
import Reader from '@/components/reader';
import Quiz from '@/components/quiz';
import {PremiumLock,SectionTitle} from '@/components/ui';
import {supabaseServer} from '@/lib/supabase/server';
export default async function Page({params}:{params:Promise<{slug:string}>}){
  const {slug}=await params; const item=bySlug(slug); if(!item) notFound();
  // Server-side premium enforcement when Supabase is configured.
  // Preview mode: free comic readable; premium comic shows the lock (never the full PDF).
  let allowed=item.access==='free';
  const sb=await supabaseServer();
  if(sb&&!allowed){const {data:{user}}=await sb.auth.getUser();
    if(user){const {data:sub}=await sb.from('subscriptions').select('plan_id,status,expires_at')
      .eq('user_id',user.id).eq('status','active').maybeSingle();
      allowed=!!sub&&(sub.plan_id==='lifetime'||!sub.expires_at||new Date(sub.expires_at)>new Date());}}
  return (<div><SectionTitle sub="3D Comic Reader">{item.title}</SectionTitle>
    <div className="px-4 sm:px-8">
      {allowed?<Reader pages={READER_PAGES[slug]||[item.poster]} title={item.title}/>
        :<><PremiumLock title={item.title}/>
          <p className="mx-auto max-w-lg text-center text-sm text-mist">Free preview cover only.
          Full premium pages/PDF are served from private storage with short-lived signed URLs after membership verification.</p></>}
      <p className="mt-4"><Link href={`/comics/${slug}`} className="text-gold">← Back to comic details & chapters</Link></p>
    </div>
    <Quiz comicSlug={slug}/></div>);
}
