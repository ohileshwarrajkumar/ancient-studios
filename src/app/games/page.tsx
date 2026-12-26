'use client';
import {useEffect,useState} from 'react';
import Link from 'next/link';
import {CHARACTERS} from '@/lib/data';
import {SectionTitle} from '@/components/ui';
import Quiz from '@/components/quiz';
const GAMES=['Story Quiz','Guess the Character','Find the Hidden Object','Character Memory Matching',
 'Arrange Story Scenes','Comic Cover Puzzle','True or False','Timed Trivia'];
export default function Page(){
 const [xp,setXp]=useState(0);const [guess,setGuess]=useState('');const [msg,setMsg]=useState('');
 const [target]=useState(()=>CHARACTERS[Math.floor(Math.random()*6)]);
 useEffect(()=>setXp(Number(localStorage.getItem('as_xp')||0)),[]);
 return (<div><SectionTitle sub="XP, badges, streaks & leaderboards">Games and Quiz</SectionTitle>
  <div className="grid gap-4 px-4 sm:px-8 md:grid-cols-3">
   <div className="glass gold-border rounded-2xl p-5 text-center"><p className="text-sm text-mist">Total XP (this device in preview)</p>
    <p className="font-cinzel text-4xl font-black gold-text">{xp}</p>
    <p className="text-xs text-mist">Server XP + weekly/monthly leaderboards activate with Supabase login.</p></div>
   <div className="glass rounded-2xl p-5"><h3 className="font-cinzel font-bold text-gold">Weekly Leaderboard</h3>
    <p className="mt-2 text-sm text-mist">No scores yet — real leaderboard fills from quiz attempts. We never invent players.</p></div>
   <div className="glass rounded-2xl p-5"><h3 className="font-cinzel font-bold text-gold">Achievements</h3>
    <p className="mt-2 text-sm text-mist">🏆 Legendary Reader (100%) • 🛡️ Kingdom Guardian (80%) • ⭐ Rising Hero (60%)</p></div>
  </div>
  <div className="flex flex-wrap gap-2 px-4 py-6 sm:px-8">{GAMES.map(g=>
    <span key={g} className="rounded-full border border-gold/40 px-3 py-1.5 text-sm">{g}</span>)}</div>
  <section className="glass mx-auto max-w-3xl rounded-2xl p-6">
    <h2 className="font-cinzel text-xl font-bold gold-text">Guess the Character</h2>
    <p className="mt-2 text-sm text-mist">Clue: {target.role} — {target.desc}</p>
    <div className="mt-3 flex gap-2"><input className="input" placeholder="Character name…" value={guess} onChange={e=>setGuess(e.target.value)}/>
    <button className="btn-gold shrink-0" onClick={()=>setMsg(guess.trim().toLowerCase()===target.name.toLowerCase()
      ?'🎉 Correct! +10 XP (preview)':'Not quite — try again!')}>Guess</button></div>
    {msg&&<p className="mt-3 text-sm text-lightgold">{msg}</p>}
    <p className="mt-3 text-xs text-mist">More games are created by admin per comic/chapter. <Link href="/comics/the-buried-kingdom" className="text-gold">Play the Book 1 quiz →</Link></p>
  </section>
  <Quiz comicSlug="the-buried-kingdom"/></div>);
}
