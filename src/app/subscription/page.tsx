'use client';
import Link from 'next/link';
import {motion} from 'framer-motion';
import {Check,Shield,Crown,Gem,User} from 'lucide-react';
import {PLANS} from '@/lib/logic.mjs';
import {SectionTitle} from '@/components/ui';
const ICONS:any={free:User,weekly:Shield,monthly:Crown,yearly:Crown,lifetime:Gem};
const COLORS:any={free:'border-zinc-600',weekly:'border-amber-700',monthly:'border-slate-300',
 yearly:'border-lightgold shadow-gold',lifetime:'border-cyan-300'};
export default function Page(){
 return (<div><SectionTitle sub="One-time purchase • manual renewal • no auto-debit without your consent">Subscription</SectionTitle>
  <div className="grid gap-5 px-4 py-6 sm:px-8 md:grid-cols-2 xl:grid-cols-5">
   {PLANS.map((p,i)=>{const Icon=ICONS[p.id];return (
    <motion.article key={p.id} initial={{opacity:0,y:30,rotateY:-8}} whileInView={{opacity:1,y:0,rotateY:0}}
      viewport={{once:true}} transition={{delay:i*.08}} whileHover={{y:-8,rotateY:4}}
      className={`glass rounded-3xl border-2 p-6 text-center ${COLORS[p.id]}`} style={{transformStyle:'preserve-3d'}}>
      <Icon className="mx-auto text-lightgold" size={44} style={p.id==='lifetime'?{animation:'spinSlow 6s linear infinite'}:undefined}/>
      <h2 className="mt-3 font-cinzel text-lg font-black gold-text">{p.name}</h2>
      <p className="mt-2 font-cinzel text-4xl font-black">₹{p.priceInr.toLocaleString('en-IN')}</p>
      <p className="text-sm text-mist">{p.id==='free'?'Forever free':p.id==='lifetime'?'One-time • No expiry':
        p.id==='weekly'?'Validity: 7 days':p.id==='monthly'?'Validity: 1 calendar month':'Validity: 1 calendar year'}</p>
      <p className="mt-1 text-xs text-gold">{p.badge}</p>
      <ul className="mt-4 space-y-2 text-left text-sm">{p.benefits.map(b=>
        <li key={b} className="flex gap-2"><Check size={16} className="mt-0.5 shrink-0 text-gold"/>{b}</li>)}</ul>
      {p.id==='free'
        ?<Link href="/comics" className="btn-ghost mt-6 block">Enjoy Free Content</Link>
        :<Link href={`/checkout?plan=${p.id}`} className="btn-gold mt-6 block">Subscribe — ₹{p.priceInr}</Link>}
    </motion.article>);})}
  </div>
  <p className="px-4 pb-8 text-center text-sm text-mist sm:px-8">Secure payment via Razorpay — UPI, Google Pay, PhonePe, cards, net banking & wallets (as enabled).
  Early renewal keeps your remaining days. Lifetime can be bought only once.</p></div>);
}
