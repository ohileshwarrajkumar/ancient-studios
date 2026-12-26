'use client';
import dynamic from 'next/dynamic';
import {useEffect,useRef,useState} from 'react';
import {useRouter} from 'next/navigation';
import gsap from 'gsap';
import {Emblem} from '@/components/ui';
const GoldenScene=dynamic(()=>import('@/components/three'),{ssr:false});
export default function Intro(){
  const router=useRouter();const [sound,setSound]=useState(false);const vid=useRef<HTMLVideoElement>(null);
  const enter=()=>{sessionStorage.setItem('as_intro_seen','1');router.push('/');};
  useEffect(()=>{const tl=gsap.timeline();
    tl.fromTo('.intro-fade',{opacity:0,y:30},{opacity:1,y:0,duration:1.2,stagger:.5,ease:'power3.out'});
    const id=setTimeout(enter,32000); return ()=>clearTimeout(id);},[]);
  return (<div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-black text-center">
    <video ref={vid} src="/videos/ancient-studios-intro.mp4" poster="/images/intro-poster.jpg" autoPlay muted={!sound} playsInline onEnded={enter}
      className="absolute inset-0 h-full w-full object-cover opacity-50"/>
    <GoldenScene/>
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_30%,#000_85%)]"/>
    <div className="relative z-10 px-4">
      <p className="intro-fade font-cinzel text-sm tracking-[.5em] text-gold">ANCIENT STUDIOS PRESENTS</p>
      <div className="intro-fade mt-6 flex justify-center"><Emblem size={130} spin/></div>
      <h1 className="intro-fade mt-6 font-cinzel text-5xl font-black gold-text sm:text-7xl">ANCIENT STUDIOS</h1>
      <p className="intro-fade mt-3 font-cinzel tracking-[.3em] text-lightgold">Every Frame Creates an Emotion.</p>
      <p className="intro-fade mt-8 animate-pulse text-sm text-mist">Loading the Kingdom…</p>
      <div className="intro-fade mt-6 flex flex-wrap justify-center gap-3">
        <button className="btn-gold" onClick={enter}>Enter Studio</button>
        <button className="btn-ghost" onClick={()=>setSound(!sound)}>{sound?'Mute':'Enable Sound'}</button>
        <button className="btn-ghost" onClick={enter}>Skip Intro</button>
      </div></div></div>);
}
