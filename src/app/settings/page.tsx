'use client';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {SectionTitle} from '@/components/ui';
import {supabaseBrowser} from '@/lib/supabase/client';
export default function Page(){
 const router=useRouter();const [msg,setMsg]=useState('');const [pw,setPw]=useState('');
 const sb=supabaseBrowser();
 return (<div><SectionTitle>Settings</SectionTitle>
  <div className="mx-auto max-w-xl space-y-5 px-4 py-6">
   {msg&&<p className="glass rounded-xl p-3 text-sm">{msg}</p>}
   <section className="glass rounded-2xl p-5"><h3 className="font-cinzel font-bold text-gold">Change Password</h3>
     <input className="input mt-3" type="password" placeholder="New password" value={pw} onChange={e=>setPw(e.target.value)}/>
     <button className="btn-gold mt-3" onClick={async()=>{if(!sb)return setMsg('Setup required: connect Supabase.');
       const {error}=await sb.auth.updateUser({password:pw});setMsg(error?error.message:'Password updated.');}}>Update Password</button></section>
   <section className="glass rounded-2xl p-5"><h3 className="font-cinzel font-bold text-gold">Notification Preferences</h3>
     {['New releases','Membership expiry reminders','Studio announcements'].map(n=>
       <label key={n} className="mt-2 flex items-center gap-2 text-sm">
         <input type="checkbox" defaultChecked className="accent-yellow-500"/>{n}</label>)}</section>
   <section className="glass rounded-2xl p-5"><h3 className="font-cinzel font-bold text-gold">Sessions</h3>
     <button className="btn-ghost mt-3" onClick={async()=>{if(sb)await sb.auth.signOut({scope:'others'});
       setMsg('Other sessions signed out.');}}>Sign Out Other Devices</button></section>
   <section className="rounded-2xl border border-crimson bg-crimson/20 p-5">
     <h3 className="font-cinzel font-bold text-red-300">Delete Account</h3>
     <p className="mt-1 text-sm text-mist">Permanent. Contact the studio to confirm identity before deletion.</p>
     <button className="btn-ghost mt-3" onClick={()=>setMsg('For safety, account deletion is confirmed by the studio — see Contact page.')}>Request Deletion</button></section>
   <button className="btn-gold w-full" onClick={async()=>{if(sb)await sb.auth.signOut();
     document.cookie='as_preview=;path=/;max-age=0';router.push('/login');}}>Logout</button>
  </div></div>);
}
