"use client";

import { useEffect, useState } from "react";
import { 
  Calendar, 
  Clock, 
  Layout, 
  Video, 
  Info, 
  Check, 
  Monitor,
  Youtube,
  Instagram,
  Twitter,
  Mail,
  Smartphone
} from "lucide-react";

interface SeriesDetailsStepProps {
  data: {
    name: string;
    duration: string;
    platforms: string[];
    publishTime: string;
  };
  onUpdate: (data: SeriesDetailsStepProps["data"]) => void;
  onValidation: (isValid: boolean) => void;
}

const DURATIONS = [
  { id: "30-50", label: "30-50 sec video" },
  { id: "60-70", label: "60-70 sec video" }
];

const PLATFORMS = [
  { id: "tiktok", label: "TikTok", icon: Smartphone },
  { id: "youtube", label: "YouTube", icon: Youtube },
  { id: "instagram", label: "Instagram", icon: Instagram },
  { id: "x", label: "X (Twitter)", icon: Twitter },
  { id: "email", label: "Email", icon: Mail },
];

export function SeriesDetailsStep({ data, onUpdate, onValidation }: SeriesDetailsStepProps) {
  const isValid = 
    data.name.trim().length > 0 && 
    data.duration !== "" && 
    data.platforms.length > 0 && 
    data.publishTime !== "";

  useEffect(() => {
    onValidation(isValid);
  }, [isValid, onValidation]);

  const handleChange = (field: keyof typeof data, value: any) => {
    onUpdate({ ...data, [field]: value });
  };

  const togglePlatform = (id: string) => {
    const newPlatforms = data.platforms.includes(id)
      ? data.platforms.filter(p => p !== id)
      : [...data.platforms, id];
    handleChange("platforms", newPlatforms);
  };

  return (
    <div className="series-details-root">
      <div className="series-details-heading">
        <h2 className="series-details-title">Series Details</h2>
        <p className="series-details-subtitle">
          Finalize your series settings and schedule your first video.
        </p>
      </div>

      <div className="series-details-form">
        {/* Series Name */}
        <div className="form-group">
          <label className="form-label">
            Series Name
          </label>
          <input
            type="text"
            className="form-input"
            placeholder="e.g. Daily Motivation Hub"
            value={data.name}
            onChange={(e) => handleChange("name", e.target.value)}
          />
        </div>

        {/* Video Duration */}
        <div className="form-group">
          <label className="form-label">
            <Video className="form-label-icon" />
            Video Duration
          </label>
          <select 
            className="form-select"
            value={data.duration}
            onChange={(e) => handleChange("duration", e.target.value)}
          >
            <option value="" disabled>Select duration</option>
            {DURATIONS.map(d => (
              <option key={d.id} value={d.id}>{d.label}</option>
            ))}
          </select>
        </div>

        {/* Platforms */}
        <div className="form-group">
          <label className="form-label">
            <Monitor className="form-label-icon" />
            Select Platforms
          </label>
          <div className="platform-grid">
            {PLATFORMS.map((platform) => {
              const Icon = platform.icon;
              const isSelected = data.platforms.includes(platform.id);
              return (
                <button
                  key={platform.id}
                  className={`platform-btn ${isSelected ? "platform-btn--active" : ""}`}
                  onClick={() => togglePlatform(platform.id)}
                >
                  <Icon className="platform-icon" />
                  <span className="platform-label">{platform.label}</span>
                  {isSelected && <Check className="platform-check" />}
                </button>
              );
            })}
          </div>
        </div>

        {/* Publishing Time */}
        <div className="form-group">
          <label className="form-label">
            <Clock className="form-label-icon" />
            Publish Time
          </label>
          <input
            type="datetime-local"
            className="form-input"
            value={data.publishTime}
            onChange={(e) => handleChange("publishTime", e.target.value)}
          />
          <div className="info-note">
            <Info className="info-icon" />
            <p className="info-text">Video will generate 3-6 hours before video publish</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        .series-details-root {
          display: flex;
          flex-direction: column;
        }

        .series-details-heading {
          padding: 2rem 2rem 1.25rem;
          border-bottom: 1px solid #f1f5f9;
        }

        .series-details-title {
          font-size: 1.375rem;
          font-weight: 700;
          color: #0f172a;
          margin-bottom: 0.25rem;
        }

        .series-details-subtitle {
          font-size: 0.9375rem;
          color: #64748b;
          line-height: 1.5;
        }

        .series-details-form {
          padding: 1.5rem 2rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-label {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.875rem;
          font-weight: 600;
          color: #475569;
        }

        .form-label-icon {
          width: 1rem;
          height: 1rem;
          color: #64748b;
        }

        .form-input, .form-select {
          padding: 0.75rem 1rem;
          border-radius: 10px;
          border: 1.5px solid #e2e8f0;
          font-size: 0.9375rem;
          color: #1e293b;
          background: #ffffff;
          transition: all 0.2s ease;
        }

        .form-input:focus, .form-select:focus {
          outline: none;
          border-color: #6366f1;
          box-shadow: 0 0 0 3px rgba(99, 102, 241, 0.1);
        }

        .platform-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(130px, 1fr));
          gap: 0.75rem;
        }

        .platform-btn {
          display: flex;
          align-items: center;
          gap: 0.625rem;
          padding: 0.75rem;
          border-radius: 10px;
          border: 1.5px solid #e2e8f0;
          background: #ffffff;
          cursor: pointer;
          transition: all 0.2s ease;
          position: relative;
        }

        .platform-btn:hover {
          background: #f8fafc;
          border-color: #cbd5e1;
        }

        .platform-btn--active {
          border-color: #6366f1;
          background: #f5f7ff;
          color: #6366f1;
        }

        .platform-icon {
          width: 1.125rem;
          height: 1.125rem;
        }

        .platform-label {
          font-size: 0.875rem;
          font-weight: 600;
        }

        .platform-check {
          position: absolute;
          top: -6px;
          right: -6px;
          width: 1.25rem;
          height: 1.25rem;
          background: #6366f1;
          color: white;
          border-radius: 50%;
          padding: 3px;
          box-shadow: 0 2px 4px rgba(99, 102, 241, 0.2);
        }

        .info-note {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1rem;
          background: #f8fafc;
          border-radius: 8px;
          margin-top: 0.25rem;
        }

        .info-icon {
          width: 1rem;
          height: 1rem;
          color: #0ea5e9;
          flex-shrink: 0;
        }

        .info-text {
          font-size: 0.8125rem;
          color: #64748b;
          line-height: 1.4;
        }
      `}</style>
    </div>
  );
}
