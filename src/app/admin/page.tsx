import Link from 'next/link';
import {SectionTitle} from '@/components/ui';
import {supabaseAdmin,requireAdmin} from '@/lib/supabase/server';
export const dynamic='force-dynamic';
async function stats(){
 const admin=supabaseAdmin(); if(!admin) return null;
 const count=async(t:string,f?:(q:any)=>any)=>{let q=admin.from(t).select('*',{count:'exact',head:true});
   if(f)q=f(q);const {count}=await q;return count??0;};
 const {data:pays}=await admin.from('payments').select('amount_paise,status,created_at');
 const revenue=(pays||[]).filter(p=>p.status==='captured').reduce((s,p)=>s+p.amount_paise,0)/100;
 return {
  users:await count('profiles'),
  activeSubs:await count('subscriptions',q=>q.eq('status','active')),
  weekly:await count('subscriptions',q=>q.eq('plan_id','weekly').eq('status','active')),
  monthly:await count('subscriptions',q=>q.eq('plan_id','monthly').eq('status','active')),
  yearly:await count('subscriptions',q=>q.eq('plan_id','yearly').eq('status','active')),
  lifetime:await count('subscriptions',q=>q.eq('plan_id','lifetime').eq('status','active')),
  revenue, failed:(pays||[]).filter(p=>p.status==='failed').length,
  content:await count('content'), quiz:await count('quiz_attempts'),
  upcoming:await count('content',q=>q.in('status',['scheduled','coming-soon','in-production']))};
}
export default async function Page(){
 const {user,error}=await requireAdmin();
 if(error==='setup_required') return (<div><SectionTitle sub="Protected route">Admin Dashboard</SectionTitle>
   <div className="glass mx-auto max-w-2xl rounded-2xl p-6 text-mist">
   <b className="text-lightgold">Setup required.</b> Connect Supabase + set ADMIN_EMAILS, then sign in as admin.
   Analytics below activate from real database rows — no fake numbers.
   <div className="mt-4"><Link href="/admin/release" className="btn-gold">Preview Release Wizard</Link></div></div></div>);
 if(!user) return (<div><SectionTitle>Admin Dashboard</SectionTitle>
   <p className="px-4 text-mist sm:px-8">⛔ Unauthorized. Admin access requires an admin role + strong authentication (enable MFA in Supabase Auth).</p></div>);
 const s=await stats();
 const cards=s?[['Total Users',s.users],['Active Subscribers',s.activeSubs],['Weekly (Bronze)',s.weekly],
  ['Monthly (Silver)',s.monthly],['Yearly (Gold)',s.yearly],['Lifetime (Diamond)',s.lifetime],
  ['Total Revenue',`₹${s.revenue.toLocaleString('en-IN')}`],['Failed Payments',s.failed],
  ['Content Items',s.content],['Quiz Attempts',s.quiz],['Upcoming Releases',s.upcoming]]:[];
 return (<div><SectionTitle sub={`Signed in as ${user.email}`}>Admin Dashboard</SectionTitle>
  <div className="grid gap-4 px-4 py-6 sm:grid-cols-3 sm:px-8 lg:grid-cols-4">
   {cards.map(([k,v])=><div key={String(k)} className="glass gold-border rounded-2xl p-5">
     <p className="text-xs uppercase tracking-widest text-mist">{k}</p>
     <p className="mt-1 font-cinzel text-3xl font-black gold-text">{v}</p></div>)}
  </div>
  <div className="grid gap-4 px-4 pb-8 sm:px-8 md:grid-cols-3">
   {[['Content Management','Movies, series, episodes, trailers, comic PDFs/pages, stories, posters, banners, characters, quizzes, games. Publish / schedule / draft / archive.','/admin/release'],
     ['Subscription Management','Edit plan prices & benefits, view subscribers, expiry, transactions, refunds, coupons.','/subscription'],
     ['User Management','View users, suspend/restore, roles, activity. Sensitive actions go to admin_audit_logs.','/admin/release']]
    .map(([t,d,h])=><article key={t} className="glass rounded-2xl p-5">
      <h3 className="font-cinzel font-bold text-gold">{t}</h3><p className="mt-2 text-sm text-mist">{d}</p>
      <Link href={h} className="btn-ghost mt-4 inline-block !py-2">Open</Link></article>)}
  </div></div>);
}
