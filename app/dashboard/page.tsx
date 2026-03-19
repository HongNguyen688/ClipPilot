"use client";

import { useEffect, useState } from "react";
import { 
  PlayCircle, 
  Clock, 
  CheckCircle2, 
  AlertCircle, 
  BookOpen, 
  CreditCard, 
  Zap, 
  GraduationCap,
  Plus,
  Loader2,
  RefreshCw,
  Video
} from "lucide-react";
import Link from "next/link";
import { SeriesCard } from "@/components/dashboard/series-card";
import { toast } from "sonner";

export default function Dashboard() {
  const [series, setSeries] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchSeries = async () => {
    setIsLoading(true);
    try {
      const response = await fetch("/api/series");
      if (!response.ok) throw new Error("Failed to fetch series");
      const data = await response.json();
      setSeries(data);
    } catch (error) {
      console.error("Error fetching series:", error);
      toast.error("Failed to load your series");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchSeries();
  }, []);

  return (
    <div className="flex flex-col gap-8 pb-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
          <p className="text-slate-500 mt-2">Manage your AI-generated short video series.</p>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Billing Figures Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between h-full hover:shadow-md transition-shadow">
          <div>
            <div className="flex items-center gap-2 text-slate-900 font-semibold mb-4">
              <CreditCard className="h-5 w-5 text-indigo-500" />
              <span>Billing & Usage</span>
            </div>
            <div className="flex items-end gap-2">
              <span className="text-4xl font-bold tracking-tight text-slate-900">100</span>
              <span className="text-sm text-slate-500 mb-1">credits remaining</span>
            </div>
            <p className="text-sm text-slate-500 mt-2">Free Tier</p>
          </div>
          <div className="mt-6 pt-4 border-t border-slate-100">
            <Link href="/dashboard/upgrade" className="text-sm font-medium text-indigo-600 hover:text-indigo-700 flex items-center gap-1">
              <Zap className="h-4 w-4" /> Upgrade Plan
            </Link>
          </div>
        </div>

        {/* Support & Guides */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col justify-between h-full hover:shadow-md transition-shadow lg:col-span-2">
          <div>
            <div className="flex items-center gap-2 text-slate-900 font-semibold mb-4">
              <GraduationCap className="h-5 w-5 text-indigo-500" />
              <span>Getting Started Guides</span>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <Link href="#" className="flex gap-3 items-start p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                <div className="bg-indigo-100 text-indigo-600 p-2 rounded-lg">
                  <PlayCircle className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-900">Creating your first Series</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Learn how to configure automating posting.</p>
                </div>
              </Link>
              <Link href="#" className="flex gap-3 items-start p-3 rounded-xl border border-slate-100 hover:bg-slate-50 transition-colors">
                <div className="bg-rose-100 text-rose-600 p-2 rounded-lg">
                  <BookOpen className="h-4 w-4" />
                </div>
                <div>
                  <h4 className="text-sm font-medium text-slate-900">Best Practices for TikTok</h4>
                  <p className="text-xs text-slate-500 mt-0.5">Optimize your viral hook styles.</p>
                </div>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Series Grid Section */}
      <div className="flex flex-col gap-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-xl font-bold text-slate-900">Your Series</h2>
            {isLoading && <Loader2 className="h-4 w-4 animate-spin text-slate-400" />}
          </div>
          <button 
            onClick={fetchSeries}
            className="p-2 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors"
            title="Refresh"
          >
            <RefreshCw className={`h-4 w-4 ${isLoading ? "animate-spin" : ""}`} />
          </button>
        </div>

        {isLoading && series.length === 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-80 bg-slate-50 border border-slate-100 rounded-2xl animate-pulse" />
            ))}
          </div>
        ) : series.length > 0 ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {series.map((item) => (
              <SeriesCard key={item.id} series={item} onUpdate={fetchSeries} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center p-12 bg-slate-50 rounded-3xl border border-dashed border-slate-200">
            <div className="bg-white p-4 rounded-2xl shadow-sm mb-4">
              <Video className="h-8 w-8 text-slate-300" />
            </div>
            <h3 className="text-lg font-bold text-slate-900 mb-1">No series yet</h3>
            <p className="text-slate-500 text-center mb-6 max-w-xs">
              Start by creating your first automated short-video series.
            </p>
            <Link 
              href="/dashboard/create" 
              className="inline-flex items-center gap-2 px-6 py-3 bg-white border border-slate-200 hover:border-indigo-200 hover:bg-indigo-50 text-slate-900 hover:text-indigo-600 rounded-xl font-bold transition-all shadow-sm"
            >
              <Plus className="h-5 w-5" />
              Get Started
            </Link>
          </div>
        )}
      </div>

      {/* Recent Videos Section (Optional, kept at bottom) */}
      {series.length > 0 && (
        <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden mt-4 opacity-70 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
          <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-slate-900">Recent Individual Videos</h2>
            <Link href="/dashboard/series" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View All</Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
                <tr>
                  <th className="px-6 py-4">Title</th>
                  <th className="px-6 py-4 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4 font-medium text-slate-900">10 Stoic Quotes for Ambition</td>
                  <td className="px-6 py-4 text-slate-500 text-right">Today, 9:00 AM</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
