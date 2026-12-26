import {createServerClient} from '@supabase/ssr';
import {createClient} from '@supabase/supabase-js';
import {cookies} from 'next/headers';
import {supabaseConfigured} from '@/lib/env';
export async function supabaseServer(){
  if(!supabaseConfigured()) return null;
  const store=await cookies();
  return createServerClient(process.env.NEXT_PUBLIC_SUPABASE_URL!,process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,{
    cookies:{getAll:()=>store.getAll(),setAll:(list)=>{try{list.forEach(({name,value,options})=>store.set(name,value,options));}catch{}}}});
}
/** Service-role client — SERVER ONLY. Bypasses RLS; use after verifying the caller. */
export function supabaseAdmin(){
  if(!process.env.NEXT_PUBLIC_SUPABASE_URL||!process.env.SUPABASE_SERVICE_ROLE_KEY) return null;
  return createClient(process.env.NEXT_PUBLIC_SUPABASE_URL,process.env.SUPABASE_SERVICE_ROLE_KEY,{auth:{persistSession:false}});
}
export async function requireUser(){
  const sb=await supabaseServer(); if(!sb) return {user:null,error:'setup_required' as const};
  const {data:{user}}=await sb.auth.getUser();
  return {user,error:user?null:'unauthorized' as const};
}
export async function requireAdmin(){
  const {user,error}=await requireUser(); if(!user) return {user:null,error};
  const admins=(process.env.ADMIN_EMAILS||'').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean);
  const sb=await supabaseServer();
  const {data}=await sb!.from('user_roles').select('role').eq('user_id',user.id).eq('role','admin').maybeSingle();
  const ok=!!data||admins.includes((user.email||'').toLowerCase());
  return {user:ok?user:null,error:ok?null:'forbidden' as const};
}
