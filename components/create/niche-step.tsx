"use client";

import { useState, useEffect } from "react";
import {
  Ghost,
  Flame,
  Sparkles,
  Brain,
  HeartHandshake,
  Dumbbell,
  DollarSign,
  Laugh,
  BookOpen,
  Globe2,
  Pencil,
} from "lucide-react";

const AVAILABLE_NICHES = [
  {
    id: "scary-stories",
    icon: Ghost,
    label: "Scary Stories",
    description: "Spine-chilling tales, urban legends, and horror narrations.",
  },
  {
    id: "motivational",
    icon: Flame,
    label: "Motivational",
    description: "Inspiring quotes, success stories, and mindset content.",
  },
  {
    id: "fun-facts",
    icon: Sparkles,
    label: "Fun Facts",
    description: "Mind-blowing trivia and surprising facts in every video.",
  },
  {
    id: "did-you-know",
    icon: Brain,
    label: "Did You Know?",
    description: "Educational snippets that make learning addictive.",
  },
  {
    id: "life-advice",
    icon: HeartHandshake,
    label: "Life Advice",
    description: "Practical wisdom for everyday personal growth.",
  },
  {
    id: "fitness",
    icon: Dumbbell,
    label: "Fitness & Health",
    description: "Workout tips, nutrition insights, and wellness routines.",
  },
  {
    id: "finance",
    icon: DollarSign,
    label: "Finance & Money",
    description: "Money-saving hacks, investing basics, and wealth mindset.",
  },
  {
    id: "comedy",
    icon: Laugh,
    label: "Comedy & Skits",
    description: "Funny short skits, relatable humor, and viral comedy.",
  },
  {
    id: "history",
    icon: BookOpen,
    label: "History Stories",
    description: "Dramatic retelling of historical events and figures.",
  },
  {
    id: "travel",
    icon: Globe2,
    label: "Travel & Places",
    description: "Explore world destinations and hidden gems visually.",
  },
];

type Tab = "available" | "custom";

interface NicheStepProps {
  data: {
    type: "available" | "custom";
    value: string;
  };
  onUpdate: (data: { type: "available" | "custom"; value: string }) => void;
  onValidation: (isValid: boolean) => void;
}

export function NicheStep({ data, onUpdate, onValidation }: NicheStepProps) {
  const canContinue =
    data.type === "available" ? !!data.value : data.value.trim().length > 2;

  // Sync validation status to parent
  useEffect(() => {
    onValidation(canContinue);
  }, [canContinue, onValidation]);

  const handleNicheSelection = (id: string) => {
    onUpdate({ ...data, value: id });
  };

  const handleCustomChange = (val: string) => {
    onUpdate({ ...data, value: val });
  };

  const handleTabChange = (type: "available" | "custom") => {
    onUpdate({ type, value: "" }); // Reset value when swapping tabs to ensure clean state
  };

  return (
    <div className="niche-step-root">
      <div className="niche-step-heading">
        <h2 className="niche-step-title">Choose Your Niche</h2>
        <p className="niche-step-subtitle">
          Pick a niche that fits your content style. This shapes every video
          ClipPilot generates for you.
        </p>
      </div>

      <div className="niche-tab-bar">
        <button
          className={`niche-tab-btn ${data.type === "available" ? "niche-tab-btn--active" : ""}`}
          onClick={() => handleTabChange("available")}
        >
          Available Niches
        </button>
        <button
          className={`niche-tab-btn ${data.type === "custom" ? "niche-tab-btn--active" : ""}`}
          onClick={() => handleTabChange("custom")}
        >
          Custom Niche
        </button>
      </div>

      {data.type === "available" ? (
        <div className="niche-grid-container">
          {AVAILABLE_NICHES.map((niche) => {
            const Icon = niche.icon;
            const isSelected = data.value === niche.id;
            return (
              <button
                key={niche.id}
                className={`niche-card ${isSelected ? "niche-card--selected" : ""}`}
                onClick={() => handleNicheSelection(niche.id)}
              >
                <div
                  className={`niche-card-icon-wrap ${isSelected ? "niche-card-icon-wrap--selected" : ""}`}
                >
                  <Icon className="niche-card-icon" />
                </div>
                <div className="niche-card-text">
                  <span className="niche-card-label">{niche.label}</span>
                  <span className="niche-card-desc">{niche.description}</span>
                </div>
              </button>
            );
          })}
        </div>
      ) : (
        <div className="niche-custom-container">
          <label className="niche-custom-label">
            <Pencil className="niche-custom-label-icon" />
            Describe your custom niche
          </label>
          <textarea
            className="niche-custom-textarea"
            placeholder="e.g. Ancient mythology explained in 60 seconds..."
            value={data.value}
            onChange={(e) => handleCustomChange(e.target.value)}
            rows={4}
          />
          <p className="niche-custom-hint">
            Be specific — this helps our AI generate the most relevant scripts
            for your audience.
          </p>
        </div>
      )}
    </div>
  );
}
