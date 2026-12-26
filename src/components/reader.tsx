'use client';
import {useEffect,useRef,useState} from 'react';
import {ChevronLeft,ChevronRight,Maximize,ZoomIn,ZoomOut,Bookmark,Volume2,VolumeX} from 'lucide-react';
/** 3D comic reader: page-turn, single/double/scroll, zoom, swipe, bookmark, resume. */
export default function Reader({pages,title,pdfUrl}:{pages:string[];title:string;pdfUrl?:string|null}){
  const [page,setPage]=useState(0);const [mode,setMode]=useState<'single'|'double'|'scroll'>('single');
  const [zoom,setZoom]=useState(1);const [turn,setTurn]=useState(0);const [sound,setSound]=useState(false);
  const [marked,setMarked]=useState(false);const touch=useRef(0);const wrap=useRef<HTMLDivElement>(null);
  useEffect(()=>{const p=Number(localStorage.getItem('as_read_'+title)||0);
    if(p>0&&p<pages.length)setPage(p);},[title,pages.length]);
  const go=(n:number)=>{const next=Math.min(pages.length-1,Math.max(0,n));
    setTurn(next>page?1:-1);setPage(next);localStorage.setItem('as_read_'+title,String(next));
    if(sound){try{const ctx=new AudioContext();const o=ctx.createOscillator();const g=ctx.createGain();
      o.frequency.value=320;g.gain.setValueAtTime(.06,ctx.currentTime);
      g.gain.exponentialRampToValueAtTime(.001,ctx.currentTime+.18);
      o.connect(g).connect(ctx.destination);o.start();o.stop(ctx.currentTime+.2);}catch{}}};
  const pct=Math.round((page+1)/pages.length*100);
  if(pdfUrl) return (<div><iframe src={pdfUrl} title={title} className="h-[85vh] w-full rounded-xl border border-gold/40"/>
    <p className="mt-2 text-xs text-mist">Authorized PDF edition (signed URL). Page-image mode is used when chapters are uploaded as images.</p></div>);
  return (<div ref={wrap} className="rounded-2xl border border-gold/40 bg-[#0a0906] p-3 sm:p-5"
    onTouchStart={e=>touch.current=e.touches[0].clientX}
    onTouchEnd={e=>{const dx=e.changedTouches[0].clientX-touch.current;
      if(dx<-50)go(page+(mode==='double'?2:1)); if(dx>50)go(page-(mode==='double'?2:1));}}>
    <div className="mb-3 flex flex-wrap items-center gap-2">
      <select value={mode} onChange={e=>setMode(e.target.value as any)} className="rounded bg-coal p-2 text-sm" aria-label="Reading mode">
        <option value="single">Single Page</option><option value="double">Double Page</option><option value="scroll">Vertical Scroll</option></select>
      <button className="btn-ghost !px-3 !py-2" onClick={()=>setZoom(Math.min(2.5,zoom+.25))} aria-label="Zoom in"><ZoomIn size={16}/></button>
      <button className="btn-ghost !px-3 !py-2" onClick={()=>setZoom(Math.max(.6,zoom-.25))} aria-label="Zoom out"><ZoomOut size={16}/></button>
      <button className="btn-ghost !px-3 !py-2" onClick={()=>{setMarked(!marked);
        localStorage.setItem('as_bookmark_'+title,String(page));}} aria-label="Bookmark">
        <Bookmark size={16} className={marked?'fill-yellow-400 text-yellow-400':''}/></button>
      <button className="btn-ghost !px-3 !py-2" onClick={()=>setSound(!sound)} aria-label="Page turn sound">
        {sound?<Volume2 size={16}/>:<VolumeX size={16}/>}</button>
      <button className="btn-ghost !px-3 !py-2" onClick={()=>wrap.current?.requestFullscreen?.()} aria-label="Full screen"><Maximize size={16}/></button>
      <span className="ml-auto text-sm text-gold">Page {page+1} / {pages.length} • {pct}%</span>
    </div>
    <div className="h-1.5 overflow-hidden rounded bg-zinc-800"><div className="h-full bg-gold transition-all" style={{width:pct+'%'}}/></div>
    {mode==='scroll'
      ?<div className="mt-4 space-y-4 overflow-y-auto">{pages.map((p,i)=>(
        // eslint-disable-next-line @next/next/no-img-element
        <img key={i} src={p} alt={`${title} page ${i+1}`} loading="lazy" className="mx-auto w-full max-w-2xl rounded shadow-2xl"/>))}</div>
      :<div className="relative mt-4 flex items-center justify-center gap-3" style={{perspective:'1400px'}}>
        <button className="btn-ghost !px-3 z-10" onClick={()=>go(page-(mode==='double'?2:1))} aria-label="Previous page"><ChevronLeft/></button>
        <div className="page-turn flex gap-2" key={page}
          style={{transform:`rotateY(${turn? -6:0}deg) scale(${zoom})`,filter:'drop-shadow(0 24px 40px rgba(0,0,0,.8))'}}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={pages[page]} alt={`${title} page ${page+1}`} className="max-h-[78vh] w-auto rounded"/>
          {mode==='double'&&pages[page+1]&&
          // eslint-disable-next-line @next/next/no-img-element
          <img src={pages[page+1]} alt={`${title} page ${page+2}`} className="hidden max-h-[78vh] w-auto rounded sm:block"/>}
        </div>
        <button className="btn-ghost !px-3 z-10" onClick={()=>go(page+(mode==='double'?2:1))} aria-label="Next page"><ChevronRight/></button>
      </div>}
    <p className="mt-3 text-center text-xs text-mist">Swipe on mobile • Resume is automatic • Only authorized pages are loaded</p>
  </div>);
}
