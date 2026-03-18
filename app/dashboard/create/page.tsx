"use client";

import { useState } from "react";
import { StepperHeader } from "@/components/create/stepper-header";
import { NicheStep } from "@/components/create/niche-step";
import { LanguageStep } from "@/components/create/language-step";
import { VideoStyleStep } from "@/components/create/video-style-step";
import { BgMusicStep } from "@/components/create/bg-music-step";
import { CaptionStep } from "@/components/create/caption-step";
import { SeriesDetailsStep } from "@/components/create/series-details-step";

export default function CreatePage() {
  const [currentStep, setCurrentStep] = useState(1);
  const [isValid, setIsValid] = useState(false);
  
  // Centralized form data
  const [formData, setFormData] = useState({
    niche: {
      type: "available" as "available" | "custom",
      value: "",
    },
    language: {
      language: "English",
      countryCode: "US",
      countryFlag: "🇺🇸",
      modelName: "deepgram",
      modelLangCode: "en-US",
      voice: null as string | null,
    },
    videoStyle: null as string | null,
    backgroundMusic: [] as string[],
    captionStyle: null as string | null,
    seriesDetails: {
      name: "",
      duration: "",
      platforms: [] as string[],
      publishTime: "",
    },
  });

  const updateFormData = (step: keyof typeof formData, data: any) => {
    setFormData((prev) => ({
      ...prev,
      [step]: data,
    }));
  };

  const handleNext = () => {
    setCurrentStep((prev) => Math.min(prev + 1, 6));
    setIsValid(false); // Reset validation for next step (will be updated by useEffect in steps)
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    setIsValid(true); // Always allow going back
  };

  return (
    <div className="create-page-root">
      {/* Page Header */}
      <div className="create-page-header">
        <h1 className="create-page-title">Create New Series</h1>
        <p className="create-page-desc">
          Follow the steps to set up your automated short-video series.
        </p>
      </div>

      {/* Stepper */}
      <div className="create-stepper-wrap">
        <StepperHeader currentStep={currentStep} />
      </div>

      {/* Step content card */}
      <div className="create-content-card">
        <div className="create-step-content">
          {currentStep === 1 && (
            <NicheStep 
              data={formData.niche} 
              onUpdate={(data) => updateFormData("niche", data)} 
              onValidation={setIsValid} 
            />
          )}
          {currentStep === 2 && (
            <LanguageStep 
              data={formData.language} 
              onUpdate={(data) => updateFormData("language", data)} 
              onValidation={setIsValid} 
            />
          )}
          {currentStep === 3 && (
            <VideoStyleStep 
              data={formData.videoStyle} 
              onUpdate={(data) => updateFormData("videoStyle", data)} 
              onValidation={setIsValid} 
            />
          )}
          {currentStep === 4 && (
            <BgMusicStep 
              data={formData.backgroundMusic} 
              onUpdate={(data) => updateFormData("backgroundMusic", data)} 
              onValidation={setIsValid} 
            />
          )}
          {currentStep === 5 && (
            <CaptionStep 
              data={formData.captionStyle} 
              onUpdate={(data) => updateFormData("captionStyle", data)} 
              onValidation={setIsValid} 
            />
          )}
          {currentStep === 6 && (
            <SeriesDetailsStep 
              data={formData.seriesDetails} 
              onUpdate={(data) => updateFormData("seriesDetails", data)} 
              onValidation={setIsValid} 
            />
          )}

          {/* Placeholder for future steps */}
          {currentStep > 6 && (
            <div className="create-placeholder">
              <p className="create-placeholder-text">
                Step {currentStep} — Coming soon
              </p>
            </div>
          )}
        </div>

        {/* Navigation Footer */}
        <div className="create-nav-footer">
          {currentStep > 1 ? (
            <button className="nav-back-btn" onClick={handleBack}>
              ← Back
            </button>
          ) : (
            <div /> // Spacer
          )}

          <button
            className={`nav-continue-btn ${!isValid ? "nav-continue-btn--disabled" : ""}`}
            onClick={handleNext}
            disabled={!isValid}
          >
            {currentStep === 6 ? "Schedule" : "Continue →"}
          </button>
        </div>
      </div>
    </div>
  );
}
