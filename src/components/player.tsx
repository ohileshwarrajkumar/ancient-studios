'use client';
import {useEffect,useRef,useState} from 'react';
import {Play,Pause,Maximize,Volume2,Rewind,FastForward,PictureInPicture2} from 'lucide-react';
/** HLS-ready player: private signed .m3u8 URLs (Supabase Storage) via hls.js; MP4 fallback. */
export default function Player({src,poster,title}:{src:string;poster?:string;title:string}){
  const ref=useRef<HTMLVideoElement>(null);const [playing,setPlaying]=useState(false);
  const [speed,setSpeed]=useState(1);const [vol,setVol]=useState(1);const [err,setErr]=useState('');
  useEffect(()=>{const v=ref.current;if(!v)return;let hls:any;
    const saved=Number(localStorage.getItem('as_watch_'+title)||0);
    const onMeta=()=>{if(saved>5&&saved<v.duration-10)v.currentTime=saved;};
    v.addEventListener('loadedmetadata',onMeta);
    if(src.includes('.m3u8')){import('hls.js').then(({default:Hls})=>{
      if(Hls.isSupported()){hls=new Hls();hls.loadSource(src);hls.attachMedia(v);
        hls.on(Hls.Events.ERROR,(_:any,d:any)=>{if(d.fatal)setErr('Stream error — check signed URL / HLS source.');});}
      else if(v.canPlayType('application/vnd.apple.mpegurl'))v.src=src;});}
    else v.src=src;
    const save=setInterval(()=>{if(v.currentTime>0)localStorage.setItem('as_watch_'+title,String(v.currentTime));},4000);
    return ()=>{clearInterval(save);v.removeEventListener('loadedmetadata',onMeta);hls?.destroy();};
  },[src,title]);
  const v=()=>ref.current!;
  return (<div className="overflow-hidden rounded-2xl border border-gold/40 bg-black">
    <video ref={ref} poster={poster} className="aspect-video w-full" playsInline
      onPlay={()=>setPlaying(true)} onPause={()=>setPlaying(false)} controls={false}>
      <track kind="subtitles" srcLang="ta" label="தமிழ் (add .vtt in admin)"/>
      <track kind="subtitles" srcLang="en" label="English (add .vtt in admin)"/>
    </video>
    {err&&<p className="p-3 text-sm text-red-300">{err}</p>}
    <div className="flex flex-wrap items-center gap-2 p-3">
      <button className="btn-gold !px-4 !py-2" onClick={()=>playing?v().pause():v().play()} aria-label="Play or pause">
        {playing?<Pause size={18}/>:<Play size={18}/>}</button>
      <button className="btn-ghost !px-3 !py-2" onClick={()=>v().currentTime-=10} aria-label="Back 10 seconds"><Rewind size={17}/></button>
      <button className="btn-ghost !px-3 !py-2" onClick={()=>v().currentTime+=10} aria-label="Forward 10 seconds"><FastForward size={17}/></button>
      <Volume2 size={18} className="text-gold"/>
      <input type="range" min={0} max={1} step={0.05} value={vol} aria-label="Volume"
        onChange={e=>{setVol(+e.target.value);v().volume=+e.target.value;}} className="w-24 accent-yellow-500"/>
      <select value={speed} aria-label="Playback speed" className="rounded bg-coal p-2 text-sm"
        onChange={e=>{setSpeed(+e.target.value);v().playbackRate=+e.target.value;}}>
        {[0.5,0.75,1,1.25,1.5,2].map(s=><option key={s} value={s}>{s}×</option>)}</select>
      <select aria-label="Subtitles" className="rounded bg-coal p-2 text-sm"
        onChange={e=>{const tracks=v().textTracks;for(let i=0;i<tracks.length;i++)
          tracks[i].mode=tracks[i].language===e.target.value?'showing':'disabled';}}>
        <option value="">Subtitles Off</option><option value="ta">தமிழ்</option><option value="en">English</option></select>
      <button className="btn-ghost !px-3 !py-2" aria-label="Picture in picture"
        onClick={()=>{(v() as any).requestPictureInPicture?.().catch(()=>{});}}><PictureInPicture2 size={17}/></button>
      <button className="btn-ghost !px-3 !py-2" aria-label="Full screen"
        onClick={()=>v().requestFullscreen?.()}><Maximize size={17}/></button>
      <span className="ml-auto text-xs text-mist">Resume, speed, PiP &amp; adaptive HLS supported</span>
    </div></div>);
}
