'use client';
import {useEffect,useState} from 'react';
import {Bell} from 'lucide-react';
import {SectionTitle} from '@/components/ui';
import {supabaseBrowser} from '@/lib/supabase/client';
export default function Page(){
 const [items,setItems]=useState<any[]>([]);const [note,setNote]=useState('');
 useEffect(()=>{const sb=supabaseBrowser();
   if(!sb){setNote('Preview mode: notifications activate with Supabase login (new releases, expiry reminders, payment confirmations).');return;}
   (async()=>{const {data:{user}}=await sb.auth.getUser();if(!user)return;
     const {data}=await sb.from('notifications').select('*').eq('user_id',user.id)
       .order('created_at',{ascending:false}).limit(50);setItems(data||[]);
     const ch=sb.channel('notif').on('postgres_changes',{event:'INSERT',schema:'public',table:'notifications',
       filter:`user_id=eq.${user.id}`},(p:any)=>setItems(v=>[p.new,...v])).subscribe();
     return ()=>{sb.removeChannel(ch);};})();},[]);
 return (<div><SectionTitle sub="Releases, trailers, games, subscription & studio announcements">Notifications</SectionTitle>
  <div className="mx-auto max-w-2xl space-y-3 px-4 py-6">
   {note&&<p className="glass rounded-xl p-4 text-sm text-mist">{note}</p>}
   {items.map(n=><article key={n.id} className={`glass flex gap-3 rounded-xl p-4 ${n.is_read?'opacity-60':''}`}>
     <Bell className="shrink-0 text-gold"/><div><b>{n.title}</b><p className="text-sm text-mist">{n.body}</p>
     <p className="text-xs text-zinc-500">{new Date(n.created_at).toLocaleString('en-IN')}</p></div></article>)}
   {!items.length&&!note&&<p className="text-mist">No notifications yet.</p>}
  </div></div>);
}
