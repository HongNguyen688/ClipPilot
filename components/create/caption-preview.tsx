"use client";

import { useEffect, useState } from "react";
import { CAPTION_STYLES } from "@/constants/video-data";

interface CaptionPreviewProps {
  styleId: string;
  text?: string;
}

export function CaptionPreview({ styleId, text = "Captions that WOW!" }: CaptionPreviewProps) {
  const selectedStyle = CAPTION_STYLES.find(s => s.id === styleId);
  const [isBumping, setIsBumping] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsBumping(true);
      setTimeout(() => setIsBumping(false), 300);
    }, 1500);

    return () => clearInterval(interval);
  }, []);

  if (!selectedStyle) return null;

  return (
    <div className="caption-preview-container">
      <div 
        className={`caption-text ${isBumping ? "caption-bump" : ""}`}
        style={selectedStyle.style as any}
      >
        {text}
      </div>

      <style jsx>{`
        .caption-preview-container {
          height: 100px;
          display: flex;
          align-items: center;
          justify-content: center;
          background: #000;
          border-radius: 8px;
          overflow: hidden;
          position: relative;
        }

        .caption-text {
          font-family: 'Inter', system-ui, sans-serif;
          font-size: 1.25rem;
          transition: transform 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275);
          text-align: center;
        }

        .caption-bump {
          transform: scale(1.1);
        }

        /* Special handling for highlight style bump */
        .caption-text[style*="padding"] {
           display: inline-block;
        }
      `}</style>
    </div>
  );
}
