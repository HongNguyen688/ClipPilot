"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { MoreVertical, Play, Pause, Trash2, Edit2, Video, ExternalLink, Calendar, Clock, Film, MoreHorizontal, Loader2, Zap } from "lucide-react";

import { format } from "date-fns";
import { toast } from "sonner";

import Image from "next/image";
import { VIDEO_STYLES } from "@/components/create/video-style-step";

// Styles are imported from VideoStyleStep


interface SeriesCardProps {
  series: {
    id: string;
    series_name: string;
    video_style: string;
    status: "active" | "paused" | "completed";
    created_at: string;
    platforms: string[];
    series_duration: string;
    publish_time: string;
  };
  onUpdate: () => void;
}

export function SeriesCard({ series, onUpdate }: SeriesCardProps) {
  const router = useRouter();
  const [showOptions, setShowOptions] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  const styleData = VIDEO_STYLES.find(s => s.id === series.video_style.toLowerCase());
  const thumbnailImage = styleData?.image || "/video-style/cinematic.png";

  const handleToggleStatus = async () => {
    setIsUpdating(true);
    try {
      const newStatus = series.status === "active" ? "paused" : "active";
      const response = await fetch("/api/series", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: series.id, status: newStatus }),
      });

      if (!response.ok) throw new Error("Failed to update status");

      toast.success(`Series ${newStatus === "active" ? "resumed" : "paused"}`);
      onUpdate();
    } catch (error) {
      toast.error("Failed to update series status");
    } finally {
      setIsUpdating(false);
      setShowOptions(false);
    }
  };

  const handleDelete = async () => {
    if (!confirm("Are you sure you want to delete this series?")) return;

    setIsUpdating(true);
    try {
      const response = await fetch(`/api/series?id=${series.id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete series");

      toast.success("Series deleted successfully");
      onUpdate();
    } catch (error) {
      toast.error("Failed to delete series");
    } finally {
      setIsUpdating(false);
      setShowOptions(false);
    }
  };

  const handleTriggerGeneration = async () => {
    setIsUpdating(true);
    try {
      const response = await fetch("/api/inngest/trigger", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ seriesId: series.id }),
      });

      if (!response.ok) throw new Error("Failed to trigger generation");

      toast.success("Generation triggered successfully!");
      router.push("/dashboard/videos");
    } catch (error) {
      console.error("[TRIGGER_ERROR]", error);
      toast.error("Failed to start generation");
    } finally {
      setIsUpdating(false);
    }
  };


  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "text-emerald-700 bg-emerald-100 border-emerald-200";
      case "paused": return "text-amber-700 bg-amber-100 border-amber-200";
      case "pending": return "text-white bg-indigo-600 border-indigo-700";
      case "completed": return "text-slate-700 bg-slate-100 border-slate-200";
      default: return "text-slate-600 bg-slate-50 border-slate-100";
    }
  };

  return (
    <div className="series-card bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden hover:shadow-md transition-all group flex flex-col h-full">
      {/* Thumbnail Area */}
      <div className="relative aspect-video bg-slate-100 overflow-hidden shrink-0">
        {/* Real Thumbnail Image */}
        <Image
          src={thumbnailImage}
          alt={series.video_style}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-110"
        />

        {/* Overlay to ensure text readability if needed */}
        <div className="absolute inset-0 bg-black/10 transition-opacity group-hover:bg-black/20" />

        {/* Style Label Overlay */}
        <div className="absolute top-3 left-3 px-2 py-1 bg-white/90 backdrop-blur-sm rounded-lg shadow-sm text-[10px] font-bold uppercase tracking-wider text-slate-800">
          {series.video_style}
        </div>

        {/* Edit Overlay Button */}
        <button 
          onClick={() => router.push(`/dashboard/edit/${series.id}`)}
          className="absolute top-3 right-3 p-2 bg-white/90 backdrop-blur-sm rounded-lg shadow-sm text-slate-600 hover:text-indigo-600 transition-colors opacity-0 group-hover:opacity-100"
        >
          <Edit2 className="h-4 w-4" />
        </button>

        {/* Status Badge */}
        <div className={`absolute bottom-3 left-3 px-2 py-1 rounded-md text-[10px] font-black uppercase tracking-widest shadow-lg border ${getStatusColor(series.status)}`}>
          {series.status}
        </div>
      </div>

      {/* Content Area */}
      <div className="p-4 flex flex-col flex-1">
        <div className="flex items-start justify-between gap-4 mb-2">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-slate-900 truncate leading-tight">{series.series_name}</h3>
            <div className="flex items-center gap-1.5 text-xs text-slate-500 mt-1">
              <Clock className="h-3 w-3" />
              <span>
                Next: {(() => {
                  try {
                    const date = new Date(series.publish_time);
                    if (isNaN(date.getTime())) return "Not scheduled";
                    return format(date, "MMM d, h:mm a");
                  } catch (e) {
                    return "Invalid date";
                  }
                })()}
              </span>
            </div>
          </div>

          {/* Popover Toggle */}
          <div className="relative">
            <button
              onClick={(e) => {
                e.preventDefault();
                setShowOptions(!showOptions);
              }}
              className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"
            >
              <MoreHorizontal className="h-5 w-5" />
            </button>

            {showOptions && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setShowOptions(false)} />
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-xl shadow-xl border border-slate-100 py-1.5 z-20">
                  <button 
                    onClick={() => router.push(`/dashboard/edit/${series.id}`)}
                    className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <Edit2 className="h-4 w-4" /> Edit Series
                  </button>
                  <button
                    onClick={handleToggleStatus}
                    className="w-full px-4 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    {series.status === "active" ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                    {series.status === "active" ? "Pause Series" : "Resume Series"}
                  </button>
                  <div className="h-px bg-slate-100 my-1" />
                  <button
                    onClick={handleDelete}
                    className="w-full px-4 py-2 text-left text-sm text-rose-600 hover:bg-rose-50 flex items-center gap-2"
                  >
                    <Trash2 className="h-4 w-4" /> Delete Series
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-2 gap-3 my-4">
          <div className="bg-slate-50 rounded-xl p-2.5">
            <p className="text-[10px] uppercase font-bold text-slate-400 mb-0.5 tracking-wider">Duration</p>
            <p className="text-xs font-semibold text-slate-700">{series.series_duration}s</p>
          </div>
          <div className="bg-slate-50 rounded-xl p-2.5">
            <p className="text-[10px] uppercase font-bold text-slate-400 mb-0.5 tracking-wider">Platforms</p>
            <p className="text-xs font-semibold text-slate-700 flex flex-wrap gap-1">
              {series.platforms.map((p, i) => (
                <span key={p}>{p}{i < series.platforms.length - 1 ? "," : ""}</span>
              ))}
            </p>
          </div>
        </div>

        {/* Actions Footer - Pushed to bottom */}
        <div className="flex flex-col gap-2 mt-auto pt-4 border-t border-slate-100">
          <button 
            onClick={() => router.push("/dashboard/videos")}
            className="w-full flex items-center justify-between px-3 py-2 bg-slate-100 hover:bg-slate-200 rounded-xl text-xs font-medium text-slate-700 transition-colors group"
          >
            <span className="flex items-center gap-2">
              <Video className="h-4 w-4 text-slate-500" />
              View Generated Videos
            </span>
            <ExternalLink className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>

          <button
            onClick={handleTriggerGeneration}
            disabled={isUpdating}
            className="w-full flex items-center justify-center gap-2 px-3 py-2.5 bg-indigo-600 hover:bg-indigo-700 rounded-xl text-xs font-bold text-white transition-all shadow-sm hover:shadow-indigo-200 active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isUpdating ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : (
              <Zap className="h-4 w-4" />
            )}
            {isUpdating ? "Triggering..." : "Generate Video Now"}
          </button>

        </div>
      </div>
    </div>
  );
}
