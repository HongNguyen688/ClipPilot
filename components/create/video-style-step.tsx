"use client";

import { useState, useEffect } from "react";
import { Check, Layout } from "lucide-react";
import Image from "next/image";

interface VideoStyleStepProps {
  data: string | null;
  onUpdate: (id: string) => void;
  onValidation: (isValid: boolean) => void;
}

export const VIDEO_STYLES = [
  {
    id: "cinematic",
    name: "Cinematic",
    image: "/video-style/cinematic.png",
    description: "Epic lighting and professional color grading for a movie-like feel."
  },
  {
    id: "urban",
    name: "Urban",
    image: "/video-style/urban.png",
    description: "Gritty textures and neon vibes for a high-energy city look."
  },
  {
    id: "nature",
    name: "Nature",
    image: "/video-style/nature.png",
    description: "Lush greenery and soft lighting for a peaceful, organic atmosphere."
  },
  {
    id: "minimalist",
    name: "Minimalist",
    image: "/video-style/minimalist.png",
    description: "Clean lines and neutral colors for a modern, sophisticated style."
  },
  {
    id: "anime",
    name: "Anime",
    image: "/video-style/anime.png",
    description: "Vibrant hand-drawn aesthetic inspired by legendary Japanese animation."
  },
  {
    id: "3d-render",
    name: "3D Render",
    image: "/video-style/3d-render.png",
    description: "Highly detailed CGI style with soft lighting and polished textures."
  },
  {
    id: "cyberpunk",
    name: "Cyberpunk",
    image: "/video-style/cyberpunk.png",
    description: "Futuristic neon-soaked visuals with high contrast and tech vibes."
  },
  {
    id: "vintage",
    name: "Vintage",
    image: "/video-style/vintage.png",
    description: "Classic 35mm film look with nostalgic grain and warm color tones."
  },
  {
    id: "watercolor",
    name: "Watercolor",
    image: "/video-style/watercolor.png",
    description: "Soft watercolor textures and hand-painted artistry for a dreamy look."
  },
  {
    id: "comic-book",
    name: "Comic Book",
    image: "/video-style/comic-book.png",
    description: "Bold outlines and vibrant halftone patterns for an action-packed style."
  }
];

export function VideoStyleStep({ data, onUpdate, onValidation }: VideoStyleStepProps) {
  useEffect(() => {
    onValidation(!!data);
  }, [data, onValidation]);

  const handleStyleSelection = (id: string) => {
    onUpdate(id);
  };

  return (
    <div className="video-style-step-root">
      <div className="video-style-step-heading">
        <h2 className="video-style-step-title">Video Style</h2>
        <p className="video-style-step-subtitle">
          Select a visual style that best matches your series' aesthetic.
        </p>
      </div>

      <div className="video-style-selection-section">
        <label className="section-label">
          <Layout className="section-label-icon" />
          Choose One Style
        </label>

        <div className="style-scroll-container">
          <div className="style-grid">
            {VIDEO_STYLES.map((style) => {
              const isSelected = data === style.id;

              return (
                <div
                  key={style.id}
                  className={`style-card ${isSelected ? "style-card--selected" : ""}`}
                  onClick={() => handleStyleSelection(style.id)}
                >
                  <div className="style-image-container">
                    <Image
                      src={style.image}
                      alt={style.name}
                      fill
                      className="style-image"
                      sizes="(max-width: 768px) 100vw, 300px"
                    />
                    {isSelected && (
                      <div className="style-selected-overlay">
                        <div className="style-selected-badge">
                          <Check className="check-icon" />
                        </div>
                      </div>
                    )}
                  </div>
                  
                  <div className="style-info">
                    <span className="style-name">{style.name}</span>
                    <p className="style-desc">{style.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <style jsx>{`
        .video-style-step-root {
          display: flex;
          flex-direction: column;
        }

        .video-style-step-heading {
          padding: 2rem 2rem 1.25rem;
          border-bottom: 1px solid #f1f5f9;
        }

        .video-style-step-title {
          font-size: 1.375rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 0.25rem;
        }

        .video-style-step-subtitle {
          font-size: 0.9375rem;
          color: #64748b;
          line-height: 1.5;
        }

        .video-style-selection-section {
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

        .style-scroll-container {
          padding-bottom: 2rem;
        }

        .style-scroll-container::-webkit-scrollbar {
          display: none;
        }

        .style-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(160px, 1fr));
          gap: 1.5rem;
          width: 100%;
        }

        @media (min-width: 1024px) {
          .style-grid {
            grid-template-columns: repeat(5, 1fr);
          }
        }

        .style-card {
          width: 100%;
          cursor: pointer;
          border-radius: 14px;
          border: 2px solid transparent;
          transition: all 0.2s ease;
          background: #ffffff;
          overflow: hidden;
        }

        .style-card:hover {
          transform: translateY(-4px);
        }

        .style-card--selected {
          border-color: #6366f1;
          box-shadow: 0 10px 15px -3px rgba(99, 102, 241, 0.2);
        }

        .style-image-container {
          position: relative;
          aspect-ratio: 9 / 16;
          width: 100%;
          border-radius: 10px;
          overflow: hidden;
          background: #f1f5f9;
        }

        .style-image {
          object-fit: cover;
          transition: transform 0.3s ease;
        }

        .style-card:hover .style-image {
          transform: scale(1.05);
        }

        .style-selected-overlay {
          position: absolute;
          inset: 0;
          background: rgba(99, 102, 241, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .style-selected-badge {
          width: 2.5rem;
          height: 2.5rem;
          background: #6366f1;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
        }

        .check-icon {
          width: 1.5rem;
          height: 1.5rem;
          color: #ffffff;
        }

        .style-info {
          padding: 0.75rem 0.25rem;
        }

        .style-name {
          display: block;
          font-size: 0.9375rem;
          font-weight: 700;
          color: #1e293b;
          margin-bottom: 0.25rem;
        }

        .style-desc {
          font-size: 0.75rem;
          color: #64748b;
          line-height: 1.4;
        }
      `}</style>
    </div>
  );
}
