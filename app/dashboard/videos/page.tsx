"use client";

import { useEffect, useState, useRef } from "react";
import { 
  Video, 
  Clock, 
  CheckCircle2, 
  Loader2,
  RefreshCw,
  ExternalLink,
  Calendar
} from "lucide-react";
import { format } from "date-fns";
import { toast } from "sonner";
import Image from "next/image";
import { VideoPlayer } from "@/components/dashboard/video-player";
import { VideoActions } from "@/components/dashboard/video-actions";

export default function VideosPage() {
  const [videos, setVideos] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [selectedVideo, setSelectedVideo] = useState<any | null>(null);
  const [isPlayerOpen, setIsPlayerOpen] = useState(false);

  const fetchVideos = async (silent = false) => {
    if (!silent) setIsLoading(true);
    try {
      const response = await fetch("/api/videos");
      if (!response.ok) throw new Error("Failed to fetch videos");
      const data = await response.json();
      setVideos(data);
    } catch (error) {
      console.error("Error fetching videos:", error);
      if (!silent) toast.error("Failed to load your videos");
    } finally {
      if (!silent) setIsLoading(false);
    }
  };

  const videosRef = useRef(videos);
  useEffect(() => {
    videosRef.current = videos;
  }, [videos]);

  useEffect(() => {
    fetchVideos();

    // Auto-refresh when there are generating videos (every 3s for snapier feel)
    const interval = setInterval(() => {
      const hasGenerating = videosRef.current.some((v: any) => v.status === "generating");
      if (hasGenerating) {
        console.log("[POLLING] Some videos are still generating. Refreshing data...");
        fetchVideos(true);
      }
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col gap-8 pb-10 px-4 md:px-0">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Your Videos</h1>
        <p className="text-slate-500 mt-2">Manage and view all your AI-generated short videos.</p>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-slate-900">Generated Assets</h2>
            {isLoading && <Loader2 className="h-4 w-4 animate-spin text-slate-400" />}
          </div>
          <button 
            onClick={() => fetchVideos()}
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
        </div>

        {isLoading && videos.length === 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-64 bg-slate-50 border border-slate-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : videos.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {videos.map((item) => (
              <div key={item.id} className="group bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-all flex flex-col h-full">
                <div className="relative aspect-video bg-slate-100 overflow-hidden shrink-0">
                  {item.status === "generating" ? (
                    <div className="absolute inset-0 flex flex-col items-center justify-center bg-indigo-50/50">
                      <Loader2 className="h-8 w-8 animate-spin text-indigo-500 mb-2" />
                      <p className="text-[10px] font-black text-indigo-600 uppercase tracking-widest">Generating...</p>
                    </div>
                  ) : (
                    <>
                      <Image
                        src={item.image_urls?.[0] || "/video-style/cinematic.png"}
                        alt={item.series?.series_name || "Video"}
                        fill
                        className="object-cover transition-transform duration-500 group-hover:scale-110"
                      />
                      <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition-all" />
                      <div className="absolute bottom-3 left-3 px-2 py-1 bg-emerald-500 text-white rounded-md text-[10px] font-black uppercase tracking-widest shadow-lg">
                        Completed
                      </div>
                    </>
                  )}
                </div>
                
                <div className="p-4 flex flex-col flex-1">
                  <div className="flex items-start justify-between gap-4 mb-2">
                    <div className="flex-1 min-w-0">
                        <p className="text-[10px] font-bold text-indigo-600 uppercase tracking-wider mb-1">
                            {item.status === "generating" ? "Work in progress" : "Ready to watch"}
                        </p>
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-bold text-slate-900 truncate leading-tight flex-1">
                            {item.series?.series_name || "Untitled Series"}
                          </h3>
                          <VideoActions 
                            video={item} 
                            onUpdate={() => fetchVideos(true)} 
                          />
                        </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1.5">
                        <Calendar className="h-3.5 w-3.5" />
                        <span>{format(new Date(item.created_at), "MMM d, yyyy")}</span>
                        <span className="mx-0.5 opacity-30">|</span>
                        <Clock className="h-3.5 w-3.5" />
                        <span>{format(new Date(item.created_at), "h:mm a")}</span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-auto pt-6 border-t border-slate-100/60 mt-4">
                    {item.status === "completed" ? (
                      <button 
                        onClick={() => {
                          setSelectedVideo(item);
                          setIsPlayerOpen(true);
                        }}
                        className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-slate-900 hover:bg-black rounded-xl text-xs font-bold text-white transition-all group/btn"
                      >
                        <Video className="h-4 w-4" /> 
                        Watch Video
                      </button>
                    ) : (
                        <div className="w-full h-[40px] flex items-center justify-center text-xs font-semibold text-slate-400 bg-slate-50 border border-slate-100 rounded-xl border-dashed">
                             Processing your assets...
                        </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-20 bg-slate-50/50 rounded-3xl border border-dashed border-slate-200">
            <div className="bg-white p-5 rounded-2xl shadow-sm mb-5">
              <Video className="h-10 w-10 text-slate-300" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-1.5">No videos yet</h3>
            <p className="text-slate-500 text-center max-w-xs text-sm leading-relaxed mb-8">
              Once you start a generation run for a series, the resulting videos will appear here.
            </p>
            <button 
                onClick={() => window.location.href = "/dashboard"}
                className="px-6 py-2.5 bg-white border border-slate-200 rounded-xl text-xs font-bold text-slate-900 hover:bg-indigo-50 hover:border-indigo-100 hover:text-indigo-600 transition-all shadow-sm"
            >
                Back to Dashboard
            </button>
          </div>
        )}
      </div>

      <VideoPlayer 
        isOpen={isPlayerOpen} 
        onClose={() => setIsPlayerOpen(false)} 
        video={selectedVideo} 
      />
    </div>
  );
}
