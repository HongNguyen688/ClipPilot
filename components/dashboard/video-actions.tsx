"use client";

import { useState } from "react";
import { MoreHorizontal, Edit2, Trash2, Loader2 } from "lucide-react";
import { toast } from "sonner";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

interface VideoActionsProps {
  video: {
    id: string;
    series_id: string;
    series?: {
      series_name: string;
    };
    metadata?: {
      title_hook?: string;
      call_to_action?: string;
    };
  };
  onUpdate: () => void;
}

export function VideoActions({ video, onUpdate }: VideoActionsProps) {
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);

  // Form states
  const [seriesName, setSeriesName] = useState(video.series?.series_name || "");
  const [titleHook, setTitleHook] = useState(video.metadata?.title_hook || "");
  const [cta, setCta] = useState(video.metadata?.call_to_action || "");

  const handleEdit = async () => {
    setIsUpdating(true);
    try {
      const response = await fetch("/api/videos", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          id: video.id,
          series_id: video.series_id,
          series_name: seriesName,
          metadata: {
            ...video.metadata,
            title_hook: titleHook,
            call_to_action: cta,
          },
        }),
      });

      if (!response.ok) throw new Error("Failed to update video");

      toast.success("Video updated successfully");
      setIsEditOpen(false);
      onUpdate();
    } catch (error) {
      toast.error("Failed to update video");
      console.error(error);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleDelete = async () => {
    setIsUpdating(true);
    try {
      const response = await fetch(`/api/videos?id=${video.id}`, {
        method: "DELETE",
      });

      if (!response.ok) throw new Error("Failed to delete video");

      toast.success("Video deleted successfully");
      setIsDeleteOpen(false);
      onUpdate();
    } catch (error) {
      toast.error("Failed to delete video");
      console.error(error);
    } finally {
      setIsUpdating(false);
    }
  };

  return (
    <>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 transition-colors">
            <MoreHorizontal className="h-4 w-4" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-40 rounded-xl">
          <DropdownMenuItem 
            onClick={() => setIsEditOpen(true)}
            className="flex items-center gap-2 cursor-pointer"
          >
            <Edit2 className="h-3.5 w-3.5" />
            <span>Edit Details</span>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem 
            onClick={() => setIsDeleteOpen(true)}
            className="flex items-center gap-2 text-rose-600 focus:text-rose-600 cursor-pointer"
          >
            <Trash2 className="h-3.5 w-3.5" />
            <span>Delete Video</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Edit Dialog */}
      <Dialog open={isEditOpen} onOpenChange={setIsEditOpen}>
        <DialogContent className="sm:max-w-[425px] rounded-2xl">
          <DialogHeader>
            <DialogTitle>Edit Video Details</DialogTitle>
            <DialogDescription>
              Update the series name and text overlays for this video.
            </DialogDescription>
          </DialogHeader>
          <div className="grid gap-6 py-4">
            <div className="grid gap-2">
              <Label htmlFor="name">Series Name</Label>
              <Input
                id="name"
                value={seriesName}
                onChange={(e) => setSeriesName(e.target.value)}
                placeholder="Enter series name..."
                className="rounded-xl"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="hook">Opening Title (Hook)</Label>
              <Input
                id="hook"
                value={titleHook}
                onChange={(e) => setTitleHook(e.target.value)}
                placeholder="e.g. 5 FACTS ABOUT..."
                className="rounded-xl"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="cta">Call to Action</Label>
              <Input
                id="cta"
                value={cta}
                onChange={(e) => setCta(e.target.value)}
                placeholder="e.g. FOLLOW FOR MORE"
                className="rounded-xl"
              />
            </div>
          </div>
          <DialogFooter>
            <Button 
                variant="outline" 
                onClick={() => setIsEditOpen(false)}
                className="rounded-xl"
            >
                Cancel
            </Button>
            <Button 
                onClick={handleEdit} 
                disabled={isUpdating}
                className="bg-indigo-600 hover:bg-indigo-700 rounded-xl"
            >
              {isUpdating ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save Changes"}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation */}
      <AlertDialog open={isDeleteOpen} onOpenChange={setIsDeleteOpen}>
        <AlertDialogContent className="rounded-2xl">
          <AlertDialogHeader>
            <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete this video run. Digital assets associated with this run will no longer be accessible through ClipPilot.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
            <AlertDialogAction 
                onClick={(e) => {
                    e.preventDefault();
                    handleDelete();
                }}
                className="bg-rose-600 hover:bg-rose-700 rounded-xl"
                disabled={isUpdating}
            >
              {isUpdating ? <Loader2 className="h-4 w-4 animate-spin" /> : "Delete Video"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
