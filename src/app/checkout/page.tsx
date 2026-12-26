'use client';
import {Suspense,useState} from 'react';
import Link from 'next/link';
import {useSearchParams} from 'next/navigation';
import {ShieldCheck} from 'lucide-react';
import {planById} from '@/lib/logic.mjs';
import {SectionTitle} from '@/components/ui';
declare global{interface Window{Razorpay:any}}
function Checkout(){
 const params=useSearchParams();const plan=planById(params.get('plan')||'yearly')||planById('yearly')!;
 const [msg,setMsg]=useState('');const [busy,setBusy]=useState(false);
 const pay=async()=>{setBusy(true);setMsg('');
   try{
     // 1) Server creates the order using the DB price — client never sends an amount.
     const r=await fetch('/api/checkout/create-order',{method:'POST',
       headers:{'Content-Type':'application/json'},body:JSON.stringify({planId:plan.id})});
     const data=await r.json();
     if(!r.ok){setMsg(data.message||'Payment setup required.');setBusy(false);return;}
     // 2) Razorpay Standard Checkout
     await new Promise<void>((resolve,reject)=>{const s=document.createElement('script');
       s.src='https://checkout.razorpay.com/v1/checkout.js';s.onload=()=>resolve();s.onerror=()=>reject();document.body.appendChild(s);});
     const rzp=new window.Razorpay({key:data.keyId,amount:data.amount,currency:'INR',
       name:'ANCIENT STUDIOS',description:plan.name,order_id:data.orderId,
       prefill:{email:data.email},
       handler:async(resp:any)=>{ // 3) Server verifies signature + payment before activating
         const v=await fetch('/api/checkout/verify',{method:'POST',headers:{'Content-Type':'application/json'},
           body:JSON.stringify(resp)});const vd=await v.json();
         setMsg(v.ok?'🎉 Payment verified! Membership activated — check your profile badge.':(vd.message||'Verification failed.'));
         setBusy(false);},
       modal:{ondismiss:()=>{setMsg('Payment cancelled. You can retry anytime.');setBusy(false);}}});
     rzp.on('payment.failed',(e:any)=>{setMsg('Payment failed: '+(e.error?.description||'please retry'));setBusy(false);});
     rzp.open();
   }catch{setMsg('Could not start payment. Check connection and retry.');setBusy(false);}};
 return (<div><SectionTitle sub="Razorpay Secure Checkout">Checkout</SectionTitle>
  <div className="glass gold-border mx-auto max-w-lg rounded-3xl p-6 sm:p-8">
   <h2 className="font-cinzel text-2xl font-black gold-text">{plan.name}</h2>
   <dl className="mt-5 space-y-2 text-sm">
    <div className="flex justify-between"><dt>Plan price</dt><dd>₹{plan.priceInr.toLocaleString('en-IN')}</dd></div>
    <div className="flex justify-between text-mist"><dt>Taxes & fees</dt><dd>As applicable at checkout</dd></div>
    <div className="flex justify-between border-t border-gold/30 pt-2 text-lg font-black">
      <dt>Final payable</dt><dd className="text-lightgold">₹{plan.priceInr.toLocaleString('en-IN')}</dd></div>
    <div className="flex justify-between"><dt>Validity</dt><dd>{plan.id==='lifetime'?'No expiry':plan.id==='weekly'?'7 days':plan.id==='monthly'?'1 calendar month':'1 calendar year'}</dd></div>
   </dl>
   <p className="mt-4 text-xs leading-relaxed text-mist">By paying you accept the <Link href="/terms" className="text-gold">Terms</Link> and
    <Link href="/refund" className="text-gold"> Refund Policy</Link>. One-time purchase, manual renewal — no auto-debit.
    We never store card numbers, CVV or UPI PIN. Test Mode is used until live keys + webhook are verified.</p>
   {msg&&<p className="mt-4 rounded-xl bg-white/10 p-3 text-sm">{msg}</p>}
   <button className="btn-gold mt-6 flex w-full items-center justify-center gap-2" onClick={pay} disabled={busy}>
     <ShieldCheck size={18}/>{busy?'Processing…':`Secure Pay ₹${plan.priceInr}`}</button>
   <Link href="/subscription" className="mt-3 block text-center text-sm text-gold">← Change plan</Link>
  </div></div>);
}
export default function Page(){return <Suspense><Checkout/></Suspense>;}
