import {NextResponse,type NextRequest} from 'next/server';
import {createServerClient} from '@supabase/ssr';
// Login-first: unauthenticated visitors go to /login when Supabase is configured.
// Local preview cookie (clearly labelled in UI) allows browsing before setup.
const PUBLIC=['/login','/register','/forgot-password','/privacy','/terms','/refund','/contact'];
export async function middleware(req:NextRequest){
  const path=req.nextUrl.pathname;
  if(PUBLIC.includes(path)||path.startsWith('/api/')) return NextResponse.next(); // APIs enforce their own auth
  if(req.cookies.get('as_preview')?.value==='1') return NextResponse.next();
  const url=process.env.NEXT_PUBLIC_SUPABASE_URL, key=process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if(!url||!key){ // not configured yet: send to login where setup + preview are explained
    if(path==='/login') return NextResponse.next();
    return NextResponse.redirect(new URL('/login',req.url)); }
  let res=NextResponse.next({request:req});
  const sb=createServerClient(url,key,{cookies:{getAll:()=>req.cookies.getAll(),
    setAll:(list)=>list.forEach(({name,value,options})=>res.cookies.set(name,value,options))}});
  const {data:{user}}=await sb.auth.getUser();
  if(!user) return NextResponse.redirect(new URL('/login',req.url));
  return res;
}
export const config={matcher:['/((?!_next/static|_next/image|favicon.ico|images/|videos/|icon.svg|manifest.webmanifest|sw.js).*)']};
