"use client";

import { useEffect } from "react";
import { Check, Type } from "lucide-react";
import { CAPTION_STYLES } from "@/constants/video-data";
import { CaptionPreview } from "./caption-preview";

interface CaptionStepProps {
  data: string | null;
  onUpdate: (id: string) => void;
  onValidation: (isValid: boolean) => void;
}

export function CaptionStep({ data, onUpdate, onValidation }: CaptionStepProps) {
  useEffect(() => {
    onValidation(!!data);
  }, [data, onValidation]);

  const handleStyleSelection = (id: string) => {
    onUpdate(id);
  };

  return (
    <div className="caption-step-root">
      <div className="caption-step-heading">
        <h2 className="caption-step-title">Caption Style</h2>
        <p className="caption-step-subtitle">
          Choose how your automatic captions will look and animate on screen.
        </p>
      </div>

      <div className="caption-selection-section">
        <label className="section-label">
          <Type className="section-label-icon" />
          Select One Style
        </label>

        <div className="caption-grid">
          {CAPTION_STYLES.map((style) => {
            const isSelected = data === style.id;

            return (
              <div
                key={style.id}
                className={`caption-card ${isSelected ? "caption-card--selected" : ""}`}
                onClick={() => handleStyleSelection(style.id)}
              >
                <CaptionPreview styleId={style.id} />
                
                <div className="caption-info">
                  <div className="caption-name-wrap">
                    <span className="caption-name">{style.name}</span>
                    {isSelected && (
                      <div className="caption-selected-badge">
                        <Check className="check-icon" />
                      </div>
                    )}
                  </div>
                  <p className="caption-desc">{style.description}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .caption-step-root {
          display: flex;
          flex-direction: column;
        }

        .caption-step-heading {
          padding: 2rem 2rem 1.25rem;
          border-bottom: 1px solid #f1f5f9;
        }

        .caption-step-title {
          font-size: 1.375rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 0.25rem;
        }

        .caption-step-subtitle {
          font-size: 0.9375rem;
          color: #64748b;
          line-height: 1.5;
        }

        .caption-selection-section {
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

        .caption-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.25rem;
        }

        .caption-card {
          cursor: pointer;
          border-radius: 14px;
          border: 2px solid #e2e8f0;
          transition: all 0.2s ease;
          background: #ffffff;
          overflow: hidden;
          padding: 8px;
        }

        .caption-card:hover {
          border-color: #cbd5e1;
          transform: translateY(-2px);
        }

        .caption-card--selected {
          border-color: #6366f1;
          background: #f5f7ff;
          box-shadow: 0 4px 12px rgba(99, 102, 241, 0.1);
        }

        .caption-info {
          padding: 0.75rem 0.5rem;
        }

        .caption-name-wrap {
          display: flex;
          align-items: center;
          justify-content: space-between;
          margin-bottom: 0.25rem;
        }

        .caption-name {
          font-size: 0.9375rem;
          font-weight: 700;
          color: #1e293b;
        }

        .caption-selected-badge {
          width: 1.25rem;
          height: 1.25rem;
          background: #6366f1;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        .check-icon {
          width: 0.75rem;
          height: 0.75rem;
          color: #ffffff;
        }

        .caption-desc {
          font-size: 0.75rem;
          color: #64748b;
          line-height: 1.4;
        }
      `}</style>
    </div>
  );
}
