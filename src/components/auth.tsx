'use client';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {Eye,EyeOff,Mail,Lock,User} from 'lucide-react';
import {Emblem} from './ui';
import {supabaseBrowser} from '@/lib/supabase/client';
const GoldenScene=dynamic(()=>import('./three'),{ssr:false});

export function AuthShell({title,children}:{title:string;children:React.ReactNode}){
  return (<div className="relative flex min-h-screen items-center justify-center overflow-hidden px-4 py-10">
    {/* eslint-disable-next-line @next/next/no-img-element */}
    <img src="/images/intro-poster.jpg" alt="" className="absolute inset-0 h-full w-full object-cover opacity-35"/>
    <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/40 to-black"/>
    <GoldenScene/>
    <div className="relative z-10 w-full max-w-md">
      <div className="mb-6 text-center" style={{animation:'floaty 5s ease-in-out infinite'}}>
        <div className="flex justify-center"><Emblem size={92} spin/></div>
        <h1 className="mt-3 font-cinzel text-4xl font-black tracking-wide gold-text">ANCIENT STUDIOS</h1>
        <p className="mt-1 font-cinzel text-sm tracking-[.25em] text-gold">Every Frame Creates an Emotion.</p>
      </div>
      <div className="glass rounded-2xl p-6 gold-border sm:p-8">
        <h2 className="mb-5 text-center font-cinzel text-xl font-bold">{title}</h2>{children}
      </div>
      <p className="mt-4 text-center text-xs text-mist">Founder — Ohileshwar Rajkumar • Tamil Nadu, India</p>
    </div></div>);
}
function SetupBox({router}:{router:any}){
  return (<div className="mb-4 rounded-xl border border-crimson bg-crimson/25 p-4 text-sm">
    <b>Setup required.</b> Supabase is not connected yet, so real login is disabled (we never fake accounts).
    Add keys in <code>.env.local</code> — see SETUP.md.
    <button className="btn-gold mt-3 w-full" onClick={()=>{
      document.cookie='as_preview=1;path=/;max-age=86400';router.push('/intro');}}>
      Enter Local Preview (UI only)</button></div>);
}
export function LoginForm(){
  const router=useRouter(); const sb=supabaseBrowser();
  const [email,setEmail]=useState('');const [pw,setPw]=useState('');const [show,setShow]=useState(false);
  const [remember,setRemember]=useState(true);const [msg,setMsg]=useState('');const [busy,setBusy]=useState(false);
  const submit=async(e:React.FormEvent)=>{e.preventDefault(); if(!sb)return; setBusy(true);setMsg('');
    const {error}=await sb.auth.signInWithPassword({email,password:pw});
    setBusy(false);
    if(error)setMsg(error.message); else router.push(sessionStorage.getItem('as_intro_seen')?'/':'/intro');};
  const google=async()=>{if(!sb)return;
    await sb.auth.signInWithOAuth({provider:'google',options:{redirectTo:`${location.origin}/intro`}});};
  return (<form onSubmit={submit} className="space-y-4">
    {!sb&&<SetupBox router={router}/>}
    {msg&&<p className="rounded bg-crimson/40 p-3 text-sm">{msg}</p>}
    <label className="relative block"><Mail className="absolute left-3 top-3.5 text-gold" size={18}/>
      <input className="input pl-10" type="email" required placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)}/></label>
    <label className="relative block"><Lock className="absolute left-3 top-3.5 text-gold" size={18}/>
      <input className="input pl-10 pr-11" type={show?'text':'password'} required placeholder="Password" value={pw} onChange={e=>setPw(e.target.value)}/>
      <button type="button" aria-label="Show or hide password" onClick={()=>setShow(!show)} className="absolute right-3 top-3.5 text-gold">{show?<EyeOff size={18}/>:<Eye size={18}/>}</button></label>
    <div className="flex items-center justify-between text-sm">
      <label className="flex items-center gap-2"><input type="checkbox" checked={remember} onChange={e=>setRemember(e.target.checked)} className="accent-yellow-500"/>Remember me</label>
      <Link href="/forgot-password" className="text-gold hover:underline">Forgot password?</Link></div>
    <button className="btn-gold w-full" disabled={!sb||busy}>{busy?'Signing in…':'Sign In'}</button>
    <button type="button" onClick={google} disabled={!sb} className="btn-ghost w-full disabled:opacity-40">Continue with Google</button>
    <p className="text-center text-sm text-mist">New here? <Link href="/register" className="font-bold text-gold">Create Account</Link></p>
  </form>);
}
export function RegisterForm(){
  const router=useRouter(); const sb=supabaseBrowser();
  const [f,setF]=useState({name:'',email:'',pw:'',pw2:'',terms:false});const [msg,setMsg]=useState('');
  const submit=async(e:React.FormEvent)=>{e.preventDefault(); if(!sb)return;
    if(f.pw!==f.pw2)return setMsg('Passwords do not match.');
    if(!f.terms)return setMsg('Please accept Terms & Privacy Policy.');
    const {error}=await sb.auth.signUp({email:f.email,password:f.pw,
      options:{data:{full_name:f.name},emailRedirectTo:`${location.origin}/intro`}});
    setMsg(error?error.message:'Account created — check your email to verify, then sign in.');};
  const set=(k:string)=>(e:any)=>setF({...f,[k]:e.target.type==='checkbox'?e.target.checked:e.target.value});
  return (<form onSubmit={submit} className="space-y-4">
    {!sb&&<SetupBox router={router}/>}
    {msg&&<p className="rounded bg-white/10 p-3 text-sm">{msg}</p>}
    <label className="relative block"><User className="absolute left-3 top-3.5 text-gold" size={18}/>
      <input className="input pl-10" required placeholder="Full name" value={f.name} onChange={set('name')}/></label>
    <input className="input" type="email" required placeholder="Email" value={f.email} onChange={set('email')}/>
    <input className="input" type="password" required minLength={8} placeholder="Password (min 8 chars)" value={f.pw} onChange={set('pw')}/>
    <input className="input" type="password" required placeholder="Confirm password" value={f.pw2} onChange={set('pw2')}/>
    <label className="flex gap-2 text-sm"><input type="checkbox" checked={f.terms} onChange={set('terms')} className="mt-1 accent-yellow-500"/>
      <span>I accept the <Link href="/terms" className="text-gold">Terms</Link> and <Link href="/privacy" className="text-gold">Privacy Policy</Link>.</span></label>
    <button className="btn-gold w-full" disabled={!sb}>Create Account</button>
    <p className="text-center text-sm text-mist">Already a member? <Link href="/login" className="font-bold text-gold">Sign In</Link></p>
  </form>);
}
export function ForgotForm(){
  const sb=supabaseBrowser();const [email,setEmail]=useState('');const [msg,setMsg]=useState('');
  return (<form className="space-y-4" onSubmit={async e=>{e.preventDefault();if(!sb)return setMsg('Setup required: connect Supabase first.');
    const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:`${location.origin}/login`});
    setMsg(error?error.message:'Password reset email sent.');}}>
    {msg&&<p className="rounded bg-white/10 p-3 text-sm">{msg}</p>}
    <input className="input" type="email" required placeholder="Email address" value={email} onChange={e=>setEmail(e.target.value)}/>
    <button className="btn-gold w-full">Send Reset Link</button>
    <p className="text-center text-sm"><Link href="/login" className="text-gold">Back to Sign In</Link></p></form>);
}
