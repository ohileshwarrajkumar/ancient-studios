'use client';
import {motion} from 'framer-motion';
import {Emblem} from './ui';
export default function AboutMe(){
  const skills=['Python','HTML','CSS','JavaScript','Flask','AI filmmaking','Video editing','Cinematography','UI/UX design','Web development'];
  const projects=['Delivery.ai — Delivery Time Prediction','Smart City Management System','Train Reservation System','Library Management System','KAALA RAJIYAM — Original Cinematic Universe'];
  return (<section className="relative overflow-hidden px-4 py-16 sm:px-8">
    <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(118,13,22,.35),transparent_60%)]"/>
    <motion.div initial={{opacity:0,y:40}} whileInView={{opacity:1,y:0}} viewport={{once:true}} transition={{duration:.8}}
      className="glass gold-border relative mx-auto max-w-5xl rounded-3xl p-6 sm:p-12">
      <p className="text-center font-cinzel text-sm tracking-[.4em] text-gold">ABOUT ME</p>
      <div className="mt-8 grid items-center gap-10 md:grid-cols-[280px,1fr]">
        <div className="relative mx-auto">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/okash.jpg" alt="Ohileshwar R" className="h-72 w-64 rounded-2xl border border-gold object-cover shadow-gold"/>
          <div className="absolute -bottom-5 -right-5"><Emblem size={64}/></div>
        </div>
        <div>
          <h2 className="font-cinzel text-4xl font-black gold-text">OHILESHWAR R</h2>
          <p className="mt-2 font-semibold text-lightgold">Aspiring Filmmaker | AI Film Director | Video Creator | UI/UX Developer</p>
          <p className="text-sm text-mist">Tamil Nadu, India</p>
          <p className="mt-4 leading-relaxed text-zinc-200">I&apos;m Ohileshwar Rajkumar, an aspiring filmmaker, creative storyteller, and technology
            enthusiast. I love transforming creative ideas into cinematic experiences using filmmaking, AI tools, video editing, and visual storytelling.</p>
          <p className="mt-3 leading-relaxed text-zinc-200">My passion is creating unique stories, developing characters, designing cinematic scenes,
            and experimenting with AI-powered filmmaking.</p>
        </div>
      </div>
      <div className="mt-10 grid gap-8 md:grid-cols-3">
        <div><h3 className="font-cinzel font-bold text-gold">EDUCATION</h3>
          <p className="mt-2 text-sm"><b>B.Tech — Information Technology</b><br/>M. Kumarasamy College of Engineering, Karur</p></div>
        <div><h3 className="font-cinzel font-bold text-gold">SKILLS</h3>
          <div className="mt-2 flex flex-wrap gap-1.5">{skills.map(s=>
            <span key={s} className="rounded-full border border-gold/40 px-2.5 py-1 text-xs">{s}</span>)}</div></div>
        <div><h3 className="font-cinzel font-bold text-gold">PROJECTS</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">{projects.map(p=><li key={p}>{p}</li>)}</ul></div>
      </div>
      <div className="mt-10 text-center">
        <h3 className="font-cinzel font-bold text-gold">MY AMBITION</h3>
        <p className="mx-auto mt-2 max-w-2xl text-zinc-200">To become a filmmaker who tells unforgettable stories and uses
          technology to bring extraordinary cinematic visions to life.</p>
        <p className="signature mt-8 font-cinzel text-3xl font-black sm:text-4xl">Ohileshwar Rajkumar</p>
        <p className="mt-6 text-xs tracking-[.35em] text-mist">WRITTEN AND DIRECTED BY</p>
        <p className="font-cinzel text-2xl font-black gold-text">OHILESHWAR RAJKUMAR</p>
        <p className="mt-3 font-cinzel tracking-widest text-gold">ANCIENT STUDIOS</p>
        <p className="text-sm text-mist">ZARON STUDIOS | INSTASHOT STUDIOS</p>
        <p className="mt-2 font-cinzel text-lightgold">Every Frame Creates an Emotion.</p>
      </div>
    </motion.div></section>);
}
