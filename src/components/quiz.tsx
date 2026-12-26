'use client';
import {useEffect,useState} from 'react';
import {Trophy,Share2,RotateCcw,Timer} from 'lucide-react';
/** Quiz under every comic. Answers validated on server (/api/quiz/[id]); XP saved server-side when logged in. */
export default function Quiz({comicSlug}:{comicSlug:string}){
  const [quiz,setQuiz]=useState<any>(null);const [answers,setAnswers]=useState<number[]>([]);
  const [result,setResult]=useState<any>(null);const [secs,setSecs]=useState(0);const [timed,setTimed]=useState(false);
  useEffect(()=>{fetch(`/api/quiz/${comicSlug}`).then(r=>r.ok?r.json():null).then(setQuiz).catch(()=>{});},[comicSlug]);
  useEffect(()=>{if(!timed||result)return;const id=setInterval(()=>setSecs(s=>s+1),1000);return ()=>clearInterval(id);},[timed,result]);
  if(!quiz) return (<section className="glass mx-auto my-10 max-w-3xl rounded-2xl p-6 text-center">
    <h2 className="font-cinzel text-xl font-bold gold-text">TEST YOUR KNOWLEDGE</h2>
    <p className="mt-2 text-sm text-mist">Quiz for this comic is being prepared by the admin.</p></section>);
  const submit=async()=>{const r=await fetch(`/api/quiz/${comicSlug}`,{method:'POST',
    headers:{'Content-Type':'application/json'},body:JSON.stringify({answers})});
    const data=await r.json();setResult(data);
    if(data.xp){const xp=Number(localStorage.getItem('as_xp')||0)+data.xp;localStorage.setItem('as_xp',String(xp));}};
  return (<section className="glass gold-border mx-auto my-10 max-w-3xl rounded-2xl p-6 sm:p-8">
    <h2 className="text-center font-cinzel text-2xl font-black gold-text">TEST YOUR KNOWLEDGE</h2>
    <p className="mt-1 text-center text-sm text-mist">{quiz.title} • {quiz.questions.length} questions • 100% Legendary Reader • 80% Kingdom Guardian • 60% Rising Hero</p>
    <div className="mt-3 flex justify-center gap-3">
      <button className="btn-ghost !py-1.5 text-xs" onClick={()=>setTimed(!timed)}><Timer size={14} className="mr-1 inline"/>{timed?`Timed: ${secs}s`:'Enable Timer'}</button>
    </div>
    {!result?<div className="mt-6 space-y-6">{quiz.questions.map((q:any,i:number)=>(
      <fieldset key={i}><legend className="font-semibold">{i+1}. {q.q}</legend>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">{q.options.map((o:string,n:number)=>(
          <button key={n} onClick={()=>{const a=[...answers];a[i]=n;setAnswers(a);}}
            className={`rounded-lg border p-3 text-left text-sm transition ${answers[i]===n?'border-lightgold bg-gold/20':'border-zinc-700 hover:border-gold/60'}`}>{o}</button>))}
        </div></fieldset>))}
      <button className="btn-gold w-full" disabled={answers.filter(a=>a!==undefined).length<quiz.questions.length} onClick={submit}>
        Submit Answers</button></div>
    :<div className="mt-6 text-center">
      <Trophy className="mx-auto text-lightgold" size={52}/>
      <p className="mt-2 font-cinzel text-4xl font-black gold-text">{result.scorePct}%</p>
      <p className="font-bold text-lightgold">{result.badge}</p>
      <p className="text-sm text-mist">{result.correct}/{result.total} correct • +{result.xp} XP{timed?` • ${secs}s`:''}
        {result.saved?' • Saved to your profile':' • Preview: XP saved on this device only'}</p>
      <div className="mt-5 space-y-2 text-left">{result.detail?.map((d:any,i:number)=>(
        <p key={i} className={`rounded-lg p-3 text-sm ${d.correct?'bg-emerald-900/40':'bg-crimson/40'}`}>
          {d.correct?'✓':'✗'} Q{i+1} — {d.explanation}</p>))}</div>
      <div className="mt-5 flex justify-center gap-3">
        <button className="btn-ghost" onClick={()=>{setResult(null);setAnswers([]);setSecs(0);}}><RotateCcw size={15} className="mr-1 inline"/>Retry</button>
        <button className="btn-gold" onClick={()=>navigator.share?.({title:'Ancient Studios Quiz',
          text:`I scored ${result.scorePct}% (${result.badge}) on Ancient Studios!`}).catch(()=>{})}>
          <Share2 size={15} className="mr-1 inline"/>Share Score</button>
      </div></div>}
  </section>);
}
