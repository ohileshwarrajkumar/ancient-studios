'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {SectionTitle,MembershipBadge} from '@/components/ui';
import {useSession} from '@/components/shell';
import {supabaseBrowser} from '@/lib/supabase/client';
export default function Page(){
 const s=useSession();const [xp,setXp]=useState(0);const [sub,setSub]=useState<any>(null);
 const [payments,setPayments]=useState<any[]>([]);
 useEffect(()=>{setXp(Number(localStorage.getItem('as_xp')||0));
   const sb=supabaseBrowser();if(!sb)return;
   (async()=>{const {data:{user}}=await sb.auth.getUser();if(!user)return;
     const {data}=await sb.from('subscriptions').select('*').eq('user_id',user.id)
       .order('created_at',{ascending:false}).limit(1).maybeSingle();setSub(data);
     const {data:pays}=await sb.from('payments').select('*').eq('user_id',user.id)
       .order('created_at',{ascending:false});setPayments(pays||[]);})();},[]);
 const days=sub?.expires_at?Math.max(0,Math.ceil((new Date(sub.expires_at).getTime()-Date.now())/86400000)):null;
 return (<div><SectionTitle>Profile</SectionTitle>
  <div className="grid gap-5 px-4 py-6 sm:px-8 lg:grid-cols-2">
   <section className="glass gold-border rounded-3xl p-6 text-center">
     {/* eslint-disable-next-line @next/next/no-img-element */}
     <img src="/images/okash.jpg" alt="Profile" className="mx-auto h-28 w-28 rounded-full border-2 border-gold object-cover"/>
     <h2 className="mt-3 font-cinzel text-2xl font-black uppercase">{s.name}</h2>
     <p className="text-sm text-mist">{s.email}</p>
     <div className="mt-2"><MembershipBadge tier={s.tier}/></div>
     <dl className="mx-auto mt-5 max-w-sm space-y-1.5 text-left text-sm">
       <div className="flex justify-between"><dt>Status</dt><dd className="font-bold text-lightgold">{sub?sub.status:'Free / Preview'}</dd></div>
       <div className="flex justify-between"><dt>Plan</dt><dd>{sub?sub.plan_id:'Free'}</dd></div>
       <div className="flex justify-between"><dt>Valid Until</dt><dd>{sub?(sub.expires_at?new Date(sub.expires_at).toLocaleDateString('en-IN'):'No Expiry'):'—'}</dd></div>
       <div className="flex justify-between"><dt>Days Remaining</dt><dd>{days??'—'}</dd></div>
       <div className="flex justify-between"><dt>Total XP</dt><dd className="font-bold text-gold">{xp}</dd></div>
     </dl>
     <div className="mt-5 flex flex-wrap justify-center gap-2">
       <Link href="/subscription" className="btn-gold !py-2">{sub?'Renew / Upgrade':'Subscribe'}</Link>
       <Link href="/watchlist" className="btn-ghost !py-2">Watchlist</Link>
       <Link href="/settings" className="btn-ghost !py-2">Settings</Link></div>
   </section>
   <section className="glass rounded-3xl p-6">
     <h3 className="font-cinzel text-xl font-bold gold-text">Payment History & Receipts</h3>
     {payments.length?payments.map(p=><div key={p.id} className="mt-3 flex justify-between border-b border-zinc-800 pb-2 text-sm">
       <span>{new Date(p.created_at).toLocaleDateString('en-IN')} • {p.status}</span>
       <b>₹{(p.amount_paise/100).toLocaleString('en-IN')}</b></div>)
      :<p className="mt-3 text-sm text-mist">No payments yet. Receipts appear here after a verified Razorpay payment.</p>}
     <h3 className="mt-8 font-cinzel text-xl font-bold gold-text">My Kingdom</h3>
     <ul className="mt-3 space-y-2 text-sm">
       <li>📚 Reading history & continue reading — on the home dashboard</li>
       <li>🎬 Watching history — resume is automatic in the player</li>
       <li>🏆 Quiz scores, achievements & streak — <Link href="/games" className="text-gold">Games page</Link></li>
       <li>⭐ Favourite characters — <Link href="/characters" className="text-gold">Characters page</Link></li>
     </ul>
   </section>
  </div></div>);
}
