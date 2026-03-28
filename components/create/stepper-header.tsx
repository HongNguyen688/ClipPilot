"use client";

import { Check } from "lucide-react";

const STEPS = [
  { label: "Niche" },
  { label: "Language" },
  { label: "Video Style" },
  { label: "Voice Selection" },
  { label: "Background Music" },
  { label: "Caption Style" },
  { label: "Series Details" },
];

interface StepperHeaderProps {
  currentStep: number; // 1-indexed
}

export function StepperHeader({ currentStep }: StepperHeaderProps) {
  return (
    <div className="stepper-root">
      {STEPS.map((step, idx) => {
        const stepNum = idx + 1;
        const isCompleted = stepNum < currentStep;
        const isActive = stepNum === currentStep;

        return (
          <div key={step.label} className="stepper-step-container">
            {/* Connector line before this step (except first) */}
            {idx > 0 && (
              <div
                className={`stepper-line ${isCompleted || isActive ? "stepper-line--filled" : ""}`}
              />
            )}

            <div className="stepper-node">
              {/* Step circle */}
              <div
                className={`stepper-circle ${
                  isCompleted
                    ? "stepper-circle--completed"
                    : isActive
                      ? "stepper-circle--active"
                      : "stepper-circle--pending"
                }`}
              >
                {isCompleted ? (
                  <Check className="stepper-check-icon" />
                ) : (
                  <span className="stepper-number">{stepNum}</span>
                )}
              </div>

              {/* Label */}
              <span
                className={`stepper-label ${
                  isActive
                    ? "stepper-label--active"
                    : isCompleted
                      ? "stepper-label--completed"
                      : "stepper-label--pending"
                }`}
              >
                {step.label}
              </span>
            </div>
          </div>
        );
      })}
    </div>
  );
}
