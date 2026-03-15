import { PlayCircle, Clock, CheckCircle2, AlertCircle, BookOpen, CreditCard, Zap, GraduationCap } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <div className="flex flex-col gap-8 pb-10">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h1>
        <p className="text-slate-500 mt-2">Manage your AI-generated short video series.</p>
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

      {/* Videos Section */}
      <div className="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-900">Recent Videos</h2>
          <Link href="/dashboard/series" className="text-sm font-medium text-indigo-600 hover:text-indigo-700">View All</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">Title</th>
                <th className="px-6 py-4">Series</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Platform</th>
                <th className="px-6 py-4 text-right">Date</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {/* Placeholder Empty State or Sample Row */}
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">10 Stoic Quotes for Ambition</td>
                <td className="px-6 py-4 text-slate-600">Daily Stoic Motivation</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2 py-1 text-xs font-medium text-emerald-700">
                    <CheckCircle2 className="h-3 w-3" /> Published
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600">TikTok, YouTube Shorts</td>
                <td className="px-6 py-4 text-slate-500 text-right">Today, 9:00 AM</td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">Secret AI Workflows 2026</td>
                <td className="px-6 py-4 text-slate-600">Tech Insider</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-100 px-2 py-1 text-xs font-medium text-amber-700">
                    <Clock className="h-3 w-3" /> Generating
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600">Instagram Reels</td>
                <td className="px-6 py-4 text-slate-500 text-right">In Progress</td>
              </tr>
              <tr className="hover:bg-slate-50/50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">Top 5 Best Indie Games 2026</td>
                <td className="px-6 py-4 text-slate-600">Gamer Hub Series</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-2 py-1 text-xs font-medium text-rose-700">
                    <AlertCircle className="h-3 w-3" /> Failed
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600">YouTube Shorts</td>
                <td className="px-6 py-4 text-slate-500 text-right">Yesterday</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
}
