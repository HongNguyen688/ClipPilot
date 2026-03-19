"use client";

import { useState, useEffect, useRef } from "react";
import { BackgroundMusic } from "@/constants/video-data";
import { Play, Pause, Check, Music, Volume2 } from "lucide-react";

interface BgMusicStepProps {
  data: string[];
  onUpdate: (data: string[]) => void;
  onValidation: (isValid: boolean) => void;
}

export function BgMusicStep({ data, onUpdate, onValidation }: BgMusicStepProps) {
  const [playingPreview, setPlayingPreview] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Validation: At least one music track must be selected
    onValidation(data.length > 0);
  }, [data, onValidation]);

  const toggleSelect = (id: string) => {
    const newData = data.includes(id) 
      ? data.filter((item) => item !== id) 
      : [...data, id];
    onUpdate(newData);
  };

  const handlePlayPreview = (previewUrl: string, id: string) => {
    if (playingPreview === id) {
      audioRef.current?.pause();
      setPlayingPreview(null);
    } else {
      if (audioRef.current) {
        audioRef.current.src = previewUrl;
        audioRef.current.play();
        setPlayingPreview(id);
      }
    }
  };

  const handleAudioEnd = () => {
    setPlayingPreview(null);
  };

  return (
    <div className="bg-music-step-root">
      <audio ref={audioRef} onEnded={handleAudioEnd} />

      <div className="bg-music-step-heading">
        <h2 className="bg-music-step-title">Background Music</h2>
        <p className="bg-music-step-subtitle">
          Choose the mood for your video. Select one or more tracks to be used as background music.
        </p>
      </div>

      <div className="bg-music-selection-section">
        <label className="section-label">
          <Music className="section-label-icon" />
          Available Tracks
        </label>
        
        <div className="bg-music-list">
          {BackgroundMusic.map((track) => {
            const isSelected = data.includes(track.id);
            const isPlaying = playingPreview === track.id;

            return (
              <div
                key={track.id}
                className={`bg-music-card ${isSelected ? "bg-music-card--selected" : ""}`}
                onClick={() => toggleSelect(track.id)}
              >
                <div className="bg-music-card-content">
                  <div className="bg-music-info">
                    <div className="bg-music-icon-wrap">
                      <Music className="bg-music-icon" />
                    </div>
                    <div className="bg-music-details">
                      <span className="bg-music-name">{track.name}</span>
                      <div className="bg-music-tags">
                        {track.tags.map((tag) => (
                          <span key={tag} className="bg-music-tag">
                            #{tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="bg-music-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      className={`bg-music-preview-btn ${isPlaying ? "bg-music-preview-btn--playing" : ""}`}
                      onClick={() => handlePlayPreview(track.preview, track.id)}
                    >
                      {isPlaying ? <Pause className="action-icon" /> : <Play className="action-icon" />}
                      {isPlaying ? "Stop" : "Preview"}
                    </button>
                    
                    <div 
                      className={`bg-music-checkbox ${isSelected ? "bg-music-checkbox--selected" : ""}`}
                      onClick={() => toggleSelect(track.id)}
                      style={{ cursor: 'pointer' }}
                    >
                      {isSelected && <Check className="check-icon" />}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .bg-music-step-root {
          display: flex;
          flex-direction: column;
        }

        .bg-music-step-heading {
          padding: 2rem 2rem 1.25rem;
          border-bottom: 1px solid #f1f5f9;
        }

        .bg-music-step-title {
          font-size: 1.375rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 0.25rem;
        }

        .bg-music-step-subtitle {
          font-size: 0.9375rem;
          color: #64748b;
          line-height: 1.5;
        }

        .bg-music-selection-section {
          padding: 1.5rem 2rem;
        }

        .section-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: #64748b;
          margin-bottom: 1.25rem;
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }

        .section-label-icon {
          width: 1rem;
          height: 1rem;
        }

        .bg-music-list {
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }

        .bg-music-card {
          border: 1.5px solid #e2e8f0;
          border-radius: 12px;
          padding: 1rem 1.25rem;
          cursor: pointer;
          transition: all 0.2s ease;
          background: #ffffff;
        }

        .bg-music-card:hover {
          border-color: #cbd5e1;
          background: #f8fafc;
        }

        .bg-music-card--selected {
          border-color: #6366f1;
          background: #f5f7ff;
        }

        .bg-music-card-content {
          display: flex;
          align-items: center;
          justify-content: space-between;
        }

        .bg-music-info {
          display: flex;
          align-items: center;
          gap: 1rem;
        }

        .bg-music-icon-wrap {
          width: 2.5rem;
          height: 2.5rem;
          border-radius: 10px;
          background: #f1f5f9;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #64748b;
        }

        .bg-music-card--selected .bg-music-icon-wrap {
          background: #e0e7ff;
          color: #6366f1;
        }

        .bg-music-icon {
          width: 1.25rem;
          height: 1.25rem;
        }

        .bg-music-details {
          display: flex;
          flex-direction: column;
          gap: 0.25rem;
        }

        .bg-music-name {
          font-size: 1rem;
          font-weight: 600;
          color: #1e293b;
        }

        .bg-music-tags {
          display: flex;
          gap: 0.5rem;
        }

        .bg-music-tag {
          font-size: 0.75rem;
          color: #94a3b8;
          font-weight: 500;
        }

        .bg-music-actions {
          display: flex;
          align-items: center;
          gap: 1.25rem;
        }

        .bg-music-preview-btn {
          display: flex;
          align-items: center;
          gap: 0.375rem;
          padding: 0.5rem 0.875rem;
          border: 1.5px solid #e2e8f0;
          border-radius: 8px;
          font-size: 0.8125rem;
          font-weight: 600;
          color: #475569;
          background: #ffffff;
          cursor: pointer;
          transition: all 0.2s ease;
        }

        .bg-music-preview-btn:hover {
          background: #f1f5f9;
          border-color: #cbd5e1;
        }

        .bg-music-preview-btn--playing {
          background: #fef2f2;
          border-color: #fecaca;
          color: #dc2626;
        }

        .bg-music-preview-btn--playing:hover {
          background: #fee2e2;
          border-color: #fca5a5;
        }

        .action-icon {
          width: 0.875rem;
          height: 0.875rem;
        }

        .bg-music-checkbox {
          width: 1.5rem;
          height: 1.5rem;
          border-radius: 6px;
          border: 2px solid #cbd5e1;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.2s ease;
        }

        .bg-music-checkbox--selected {
          background: #6366f1;
          border-color: #6366f1;
        }

        .check-icon {
          width: 1rem;
          height: 1rem;
          color: #ffffff;
        }
      `}</style>
    </div>
  );
}
