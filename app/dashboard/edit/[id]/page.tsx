"use client";
import { useEffect, useState, use } from "react";
import { SeriesForm } from "@/components/create/series-form";
import { toast } from "sonner";
import { Loader2 } from "lucide-react";

interface EditSeriesPageProps {
  params: Promise<{ id: string }>;
}

export default function EditSeriesPage({ params }: EditSeriesPageProps) {
  const { id } = use(params);
  const [series, setSeries] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchSeries() {
      try {
        const response = await fetch("/api/series");
        if (!response.ok) throw new Error("Failed to fetch series");
        const data = await response.json();
        
        // Find the specific series by ID
        const currentSeries = data.find((s: any) => s.id === id);
        if (!currentSeries) {
          toast.error("Series not found");
          return;
        }
        setSeries(currentSeries);
      } catch (error) {
        console.error("Error fetching series for edit:", error);
        toast.error("Error loading series data");
      } finally {
        setLoading(false);
      }
    }

    if (id) {
      fetchSeries();
    }
  }, [id]);

  if (loading) {
    return (
      <div className="flex h-[70vh] items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-600" />
      </div>
    );
  }

  if (!series) {
    return (
      <div className="flex h-[70vh] flex-col items-center justify-center gap-4">
        <h2 className="text-xl font-bold text-slate-900">Series not found</h2>
        <button 
          onClick={() => window.location.href = "/dashboard"}
          className="px-4 py-2 bg-indigo-600 text-white rounded-lg font-medium"
        >
          Back to Dashboard
        </button>
      </div>
    );
  }

  return <SeriesForm mode="edit" initialData={series} seriesId={id} />;
}
