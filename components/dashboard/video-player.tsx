"use client";

import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { Loader2, Play, Pause, X } from "lucide-react";
import Image from "next/image";
import { CAPTION_STYLES } from "@/constants/video-data";


interface VideoPlayerProps {
  isOpen: boolean;
  onClose: () => void;
    video: {
    audio_url: string;
    image_urls: string[];
    captions_url: string;
    series?: { 
      series_name: string;
      video_style: string;
      caption_style: string;
    };
    metadata?: {
      title_hook?: string;
      call_to_action?: string;
    };
  } | null;

}

export function VideoPlayer({ isOpen, onClose, video }: VideoPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [captions, setCaptions] = useState<any[]>([]);
  const [currentCaption, setCurrentCaption] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Reset state when new video opens
  useEffect(() => {
    if (isOpen && video) {
      setIsLoading(true);
      setCaptions([]);
      setCurrentCaption("");
      setCurrentTime(0);
      setIsPlaying(false);
      
      // Fetch captions
      if (video.captions_url) {
        fetch(video.captions_url)
          .then(res => res.json())
          .then(data => {
            const words = data.results?.channels?.[0]?.alternatives?.[0]?.words || [];
            setCaptions(words);
          })
          .catch(err => console.error("Error fetching captions:", err))
          .finally(() => setIsLoading(false));
      } else {
        setIsLoading(false);
      }
    }
  }, [isOpen, video]);

  // Sync captions with audio time
  useEffect(() => {
    let animationFrameId: number;
    
    const updateTime = () => {
      if (audioRef.current && isPlaying) {
        const time = audioRef.current.currentTime;
        setCurrentTime(time);

        // Find current caption word - more performant than interval
        const activeWord = captions.find(w => time >= w.start && time <= w.end);
        if (activeWord) {
          setCurrentCaption(activeWord.punctuated_word || activeWord.word);
        } else {
            // Keep the last caption for a brief moment or clear it if there's a long gap
            // For now, just clear it to be accurate
            setCurrentCaption("");
        }
      }
      animationFrameId = requestAnimationFrame(updateTime);
    };

    if (isPlaying) {
      animationFrameId = requestAnimationFrame(updateTime);
    }
    
    return () => cancelAnimationFrame(animationFrameId);
  }, [isPlaying, captions]);

  if (!video) return null;

  // Calculate current image based on time
  const totalImages = video.image_urls?.length || 0;
  const imageIndex = totalImages > 0 
    ? Math.min(Math.floor((currentTime / (duration || 60)) * totalImages), totalImages - 1)
    : 0;
  const currentImageUrl = (video.image_urls && video.image_urls[imageIndex]) || "/video-style/cinematic.png";

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent showCloseButton={false} className="max-w-[400px] h-[711px] bg-black border-none p-0 overflow-hidden rounded-3xl shadow-2xl flex flex-col justify-center items-center">
        <DialogTitle className="sr-only">
          {video.series?.series_name ? `${video.series.series_name} Video Player` : "Video Player"}
        </DialogTitle>
        <div className="relative w-full h-full bg-slate-900 group">
          <div className="absolute inset-0">
             <Image
                src={currentImageUrl}
                alt="Video Frame"
                fill
                className="object-cover transition-opacity duration-700 animate-ken-burns"
                priority
             />
             <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/60" />
          </div>

          {/* Header */}
          <div className="absolute top-0 left-0 right-0 p-6 flex justify-between items-start z-10">
            <div className="bg-black/20 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
                <p className="text-[10px] font-black text-white uppercase tracking-widest">{video.series?.series_name || "Preview"}</p>
            </div>
            <button onClick={onClose} className="p-2 bg-black/20 backdrop-blur-md rounded-full text-white/60 hover:text-white transition-colors border border-white/10">
                <X className="h-5 w-5" />
            </button>
          </div>

          {/* Opening Title Overlay (Hook) */}
          {currentTime > 0.1 && currentTime < 3 && video.metadata?.title_hook && (
             <div className="absolute inset-0 flex items-center justify-center px-6 z-30 pointer-events-none">
                <h1 className="text-4xl md:text-6xl font-black text-white text-center leading-[0.85] -rotate-2 drop-shadow-[0_12px_40px_rgba(0,0,0,0.9)] uppercase tracking-tighter animate-in zoom-in fade-in duration-500 fill-mode-forwards italic text-balance">
                   {video.metadata.title_hook}
                </h1>
             </div>
          )}

          {/* Captions Overlay */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none px-4 text-center z-20">
            <div className={`flex flex-wrap justify-center gap-x-3 max-w-[95%] transition-opacity duration-300 ${currentTime < 3 && video.metadata?.title_hook ? "opacity-0" : "opacity-100"}`}>
              {(() => {
                const activeIndex = captions.findIndex(w => currentTime >= w.start && currentTime <= w.end);
                if (activeIndex === -1) return null;
                
                const start = Math.max(0, activeIndex);
                const end = Math.min(captions.length, start + 2); // Fewer words for more "pop"
                const visibleWords = captions.slice(start, end);
                
                // Get the chosen caption style
                const chosenStyleId = video.series?.caption_style || "classic";
                const captionStyleConfig = CAPTION_STYLES.find(s => s.id === chosenStyleId) || CAPTION_STYLES[0];
                
                return visibleWords.map((w, i) => (
                  <span 
                    key={`${w.start}-${i}`}
                    style={i === 0 ? captionStyleConfig.style : {}}
                    className={`text-5xl transition-all duration-200 ${
                      i === 0 ? "scale-110 z-10" : "text-white opacity-30 blur-[2px] scale-90 font-black uppercase italic tracking-tighter"
                    }`}
                  >
                    {w.punctuated_word || w.word}
                  </span>
                ));

              })()}
            </div>
          </div>

          {/* CTA Overlay */}
          {currentTime > (duration - 2.5) && currentTime < duration && video.metadata?.call_to_action && (
            <div className="absolute inset-x-0 bottom-32 flex items-center justify-center px-4 z-30 animate-in slide-in-from-bottom duration-700 pointer-events-none">
                <div className="bg-yellow-400 text-black px-6 py-4 rounded-2xl rotate-2 shadow-[0_20px_50px_rgba(250,204,21,0.6)] border-4 border-black max-w-[90%]">
                    <p className="text-2xl md:text-3xl font-black uppercase tracking-tighter italic leading-none text-center text-balance">
                        {video.metadata.call_to_action}
                    </p>
                </div>
            </div>
          )}

          {/* Controls Overlay */}
          <div className="absolute bottom-0 left-0 right-0 p-8 pt-20 bg-gradient-to-t from-black via-black/40 to-transparent z-10">
             <div className="flex flex-col gap-4">
                {/* Progress Bar */}
                <div className="h-1.5 bg-white/20 rounded-full overflow-hidden">
                    <div 
                        className="h-full bg-indigo-500 transition-all duration-100 ease-linear"
                        style={{ width: `${(currentTime / (duration || 1)) * 100}%` }}
                    />
                </div>

                <div className="flex items-center justify-between">
                    <button 
                        onClick={togglePlay}
                        className="p-4 bg-white text-black rounded-full hover:scale-110 active:scale-95 transition-all shadow-xl"
                    >
                        {isPlaying ? <Pause className="h-6 w-6 fill-current" /> : <Play className="h-6 w-6 fill-current" />}
                    </button>

                    <div className="text-[10px] font-bold text-white/60 tabular-nums bg-black/30 backdrop-blur-sm px-2 py-1 rounded-md">
                        {Math.floor(currentTime)}s / {Math.floor(duration)}s
                    </div>
                </div>
             </div>
          </div>

          {/* Audio Element (Hidden) */}
          <audio 
            ref={audioRef}
            src={video.audio_url}
            onDurationChange={(e) => setDuration(e.currentTarget.duration)}
            onEnded={() => setIsPlaying(false)}
            className="hidden"
          />

          {isLoading && (
            <div className="absolute inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm z-50">
                <Loader2 className="h-10 w-10 animate-spin text-indigo-500" />
            </div>
          )}
        </div>
      </DialogContent>
      <style jsx global>{`
        @keyframes ken-burns {
          0% { transform: scale(1) rotate(0deg); }
          100% { transform: scale(1.15) rotate(1deg); }
        }
        .animate-ken-burns {
          animation: ken-burns 20s linear infinite alternate;
        }
      `}</style>
    </Dialog>
  );
}
