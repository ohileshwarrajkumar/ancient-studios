'use client';
import Link from 'next/link';
import {usePathname,useRouter} from 'next/navigation';
import {useEffect,useState} from 'react';
import {Home,Search,Clapperboard,Tv,BookOpen,BookMarked,PlaySquare,Globe,Users,Gamepad2,CalendarDays,Clock,
 Bookmark,Download,Crown,Bell,User,Settings,LogOut,Menu,X} from 'lucide-react';
import {Emblem,MembershipBadge} from './ui';
import {supabaseBrowser} from '@/lib/supabase/client';

const NAV=[
 ['Home','/',Home],['Search','/search',Search],['Movies','/movies',Clapperboard],['Web Series','/series',Tv],
 ['Stories','/stories',BookOpen],['Comics','/comics',BookMarked],['Trailers','/trailers',PlaySquare],
 ['Cinematic Universe','/universe',Globe],['Characters','/characters',Users],['Games and Quiz','/games',Gamepad2],
 ['This Week Releases','/this-week',CalendarDays],['Coming Soon','/coming-soon',Clock],
 ['My Watchlist','/watchlist',Bookmark],['Downloads','/downloads',Download],['Subscription','/subscription',Crown],
 ['Notifications','/notifications',Bell],['Profile','/profile',User],['Settings','/settings',Settings],
] as const;
const MOBILE=[NAV[0],NAV[1],NAV[5],NAV[9],NAV[16]];

export function useSession(){
  const [state,setState]=useState<{mode:'loading'|'preview'|'auth'|'none';name:string;email:string;tier:string}>
    ({mode:'loading',name:'Guest',email:'',tier:'Free'});
  useEffect(()=>{(async()=>{
    const preview=document.cookie.includes('as_preview=1');
    const sb=supabaseBrowser();
    if(sb){const {data:{user}}=await sb.auth.getUser();
      if(user){const {data:sub}=await sb.from('subscriptions').select('plan_id,status,expires_at')
          .eq('user_id',user.id).eq('status','active').order('created_at',{ascending:false}).limit(1).maybeSingle();
        const tier=sub?({weekly:'Bronze',monthly:'Silver',yearly:'Gold',lifetime:'Diamond'} as any)[sub.plan_id]||'Free':'Free';
        setState({mode:'auth',name:user.user_metadata?.full_name||user.email||'Member',email:user.email||'',tier});return;}}
    setState(preview?{mode:'preview',name:'Preview Guest',email:'preview@local',tier:'Free'}
                     :{mode:'none',name:'Guest',email:'',tier:'Free'});
  })();},[]);
  return state;
}

export default function Shell({children}:{children:React.ReactNode}){
  const path=usePathname(); const router=useRouter(); const session=useSession();
  const [open,setOpen]=useState(false); const [lang,setLang]=useState<'en'|'ta'>('en');
  useEffect(()=>{setLang((localStorage.getItem('as_lang') as any)||'en');},[]);
  const bare=['/login','/register','/forgot-password','/intro'].includes(path);
  const logout=async()=>{const sb=supabaseBrowser(); if(sb)await sb.auth.signOut();
    document.cookie='as_preview=;path=/;max-age=0';sessionStorage.removeItem('as_intro_seen');router.push('/login');};
  if(bare) return <>{children}</>;
  return (<div className="min-h-screen bg-ink">
    {/* Desktop sidebar — expands on hover */}
    <aside className="group fixed inset-y-0 left-0 z-40 hidden w-[76px] flex-col overflow-hidden border-r border-yellow-900/50 bg-black/90 backdrop-blur transition-all duration-300 hover:w-64 lg:flex">
      <Link href="/" className="flex items-center gap-3 px-4 py-5"><Emblem size={42}/>
        <span className="whitespace-nowrap opacity-0 transition group-hover:opacity-100">
          <span className="block font-cinzel font-black gold-text">ANCIENT</span>
          <span className="block font-cinzel text-xs tracking-[.35em] text-gold">STUDIOS</span></span></Link>
      <nav className="flex-1 space-y-1 overflow-y-auto px-2 pb-4 no-scrollbar">
        {NAV.map(([label,href,Icon])=>(
          <Link key={href} href={href} className={`flex items-center gap-4 rounded-lg px-3 py-2.5 text-sm font-medium transition
            ${path===href?'bg-gold/20 text-lightgold':'text-zinc-300 hover:bg-white/5 hover:text-white'}`}>
            <Icon size={20} className="shrink-0"/><span className="whitespace-nowrap opacity-0 transition group-hover:opacity-100">{label}</span></Link>))}
        <button onClick={logout} className="flex w-full items-center gap-4 rounded-lg px-3 py-2.5 text-sm text-zinc-300 hover:bg-crimson/40">
          <LogOut size={20} className="shrink-0"/><span className="whitespace-nowrap opacity-0 transition group-hover:opacity-100">Logout</span></button>
      </nav>
    </aside>
    <div className="lg:pl-[76px]">
      <header className="glass sticky top-0 z-30 flex items-center gap-3 px-4 py-3 sm:px-8">
        <button className="lg:hidden" onClick={()=>setOpen(!open)} aria-label="Menu">{open?<X/>:<Menu/>}</button>
        <Link href="/" className="flex items-center gap-2 lg:hidden"><Emblem size={34}/>
          <span className="font-cinzel font-black gold-text">ANCIENT STUDIOS</span></Link>
        <p className="hidden font-cinzel text-sm tracking-widest text-gold lg:block">EVERY FRAME CREATES AN EMOTION</p>
        <div className="ml-auto flex items-center gap-3">
          <button onClick={()=>{const n=lang==='en'?'ta':'en';setLang(n);localStorage.setItem('as_lang',n);}}
            className="btn-ghost !px-3 !py-1.5 text-xs" aria-label="Language">{lang==='en'?'தமிழ்':'EN'}</button>
          <Link href="/search" aria-label="Search"><Search size={20}/></Link>
          <Link href="/notifications" aria-label="Notifications" className="relative"><Bell size={20}/></Link>
          <Link href="/subscription" className="hidden sm:block"><MembershipBadge tier={session.tier}/></Link>
          <Link href="/profile" className="flex items-center gap-2">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/okash.jpg" alt="Profile" className="h-9 w-9 rounded-full border border-gold object-cover"/>
            <span className="hidden text-left md:block"><span className="block text-sm font-bold leading-none">{session.name}</span>
            <span className="text-[11px] text-mist">{session.mode==='preview'?'Local Preview':session.tier+' Member'}</span></span></Link>
        </div>
      </header>
      {session.mode==='preview'&&<div className="bg-crimson/80 px-4 py-2 text-center text-xs font-semibold sm:px-8">
        LOCAL PREVIEW MODE — Supabase not connected yet. UI browsing only; real login, payment &amp; premium unlock need setup (SETUP.md).</div>}
      {open&&<nav className="glass fixed inset-x-0 top-[60px] z-40 grid grid-cols-2 gap-1 p-3 lg:hidden">
        {NAV.map(([label,href,Icon])=><Link key={href} href={href} onClick={()=>setOpen(false)}
          className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm hover:bg-white/5"><Icon size={17}/>{label}</Link>)}
        <button onClick={logout} className="flex items-center gap-2 rounded-lg px-3 py-2 text-left text-sm"><LogOut size={17}/>Logout</button></nav>}
      <main className="pb-24 lg:pb-10">{children}</main>
      <footer className="border-t border-yellow-900/40 px-4 py-8 text-center text-xs text-mist sm:px-8">
        <Emblem size={40}/><p className="mt-2 font-cinzel tracking-widest text-gold">ANCIENT STUDIOS</p>
        <p>Every Frame Creates an Emotion. • Founder: Ohileshwar Rajkumar</p>
        <p className="mt-3 space-x-4"><Link href="/privacy" className="hover:text-gold">Privacy Policy</Link>
        <Link href="/terms" className="hover:text-gold">Terms</Link><Link href="/refund" className="hover:text-gold">Refund Policy</Link>
        <Link href="/contact" className="hover:text-gold">Contact</Link><Link href="/admin" className="hover:text-gold">Admin</Link></p>
      </footer>
    </div>
    {/* Mobile bottom nav */}
    <nav className="glass fixed inset-x-0 bottom-0 z-40 grid grid-cols-5 lg:hidden">
      {MOBILE.map(([label,href,Icon])=><Link key={href} href={href}
        className={`flex flex-col items-center gap-0.5 py-2.5 text-[10px] font-semibold ${path===href?'text-lightgold':'text-zinc-300'}`}>
        <Icon size={20}/>{label}</Link>)}
    </nav>
  </div>);
}
