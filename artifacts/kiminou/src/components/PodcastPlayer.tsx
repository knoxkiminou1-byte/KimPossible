import { createContext, useContext, useRef, useState, useEffect, type ReactNode } from "react";
import { Link } from "wouter";
type Episode = { title: string; audioUrl: string; audioType?: string };
const Context = createContext<{episode:Episode|null;play:(episode:Episode)=>void}>({episode:null,play:()=>{}});
export const usePodcastPlayer=()=>useContext(Context);
export function PodcastPlayerProvider({children}:{children:ReactNode}){
  const [episode,setEpisode]=useState<Episode|null>(null);
  const audio=useRef<HTMLAudioElement>(null);
  const [error,setError]=useState("");
  const play=(next:Episode)=>{
    if(!/^https?:\/\//i.test(next.audioUrl))return;
    setError("");
    setEpisode(next);
    if(audio.current){if(audio.current.getAttribute("src")!==next.audioUrl){audio.current.src=next.audioUrl;}void audio.current.play().catch(()=>setError("Press play to start the episode."));}
  };
  useEffect(()=>{document.documentElement.classList.toggle("podcast-playing",!!episode);return()=>document.documentElement.classList.remove("podcast-playing");},[episode]);
  return <Context.Provider value={{episode,play}}>
    {children}
    <aside hidden={!episode} className="fixed bottom-0 left-0 right-0 z-[180] bg-neutral-950 border-t border-amber-400/35 px-4 py-3 text-white" aria-label="KimYaps audio player">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center gap-2 sm:gap-4">
        <div className="min-w-0 flex-1"><Link href="/podcast" className="text-xs text-amber-200">KimYaps</Link><p className="truncate text-sm font-medium">{episode?.title}</p></div>
        <audio ref={audio} controls preload="none" className="w-full sm:w-[340px]" aria-label="Episode playback" onError={()=>setError("Audio unavailable. Try the podcast platform.")}/>
        <button type="button" onClick={()=>{audio.current?.pause();audio.current?.removeAttribute("src");audio.current?.load();setEpisode(null);setError("");}} className="px-3 py-2 text-xs underline">Close player</button>
      </div>
      {error&&<p role="status" className="text-xs text-white/75 max-w-6xl mx-auto">{error}</p>}
    </aside>
  </Context.Provider>
}
