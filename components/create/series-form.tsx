"use client";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useUser } from "@clerk/nextjs";
import { toast } from "sonner";
import { StepperHeader } from "@/components/create/stepper-header";
import { NicheStep } from "@/components/create/niche-step";
import { LanguageStep } from "@/components/create/language-step";
import { VideoStyleStep } from "@/components/create/video-style-step";
import { BgMusicStep } from "@/components/create/bg-music-step";
import { VoiceStep } from "@/components/create/voice-step";
import { CaptionStep } from "@/components/create/caption-step";
import { SeriesDetailsStep } from "@/components/create/series-details-step";
import { Loader2 } from "lucide-react";

interface SeriesFormProps {
  mode: "create" | "edit";
  initialData?: any;
  seriesId?: string;
}

const DEFAULT_FORM_DATA = {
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
};

export function SeriesForm({ mode, initialData, seriesId }: SeriesFormProps) {
  const router = useRouter();
  const { user } = useUser();
  const [currentStep, setCurrentStep] = useState(1);
  const [isValid, setIsValid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState(DEFAULT_FORM_DATA);

  useEffect(() => {
    if (initialData && mode === "edit") {
      setFormData({
        niche: { 
          type: initialData.niche_type || "available", 
          value: initialData.niche_value || "" 
        },
        language: {
          language: initialData.language || "English",
          countryCode: initialData.country_code || "US",
          countryFlag: initialData.country_flag || "🇺🇸",
          modelName: initialData.voice_model_name || "deepgram",
          modelLangCode: initialData.voice_model_lang_code || "en-US",
          voice: initialData.voice_name || null,
        },
        videoStyle: initialData.video_style || null,
        backgroundMusic: initialData.background_music || [],
        captionStyle: initialData.caption_style || null,
        seriesDetails: {
          name: initialData.series_name || "",
          duration: initialData.series_duration || "",
          platforms: initialData.platforms || [],
          publishTime: initialData.publish_time ? new Date(initialData.publish_time).toISOString().slice(0, 16) : "",
        },
      });
      // In edit mode, permit moving through steps immediately if data exists
      setIsValid(true);
    }
  }, [initialData, mode]);

  const updateFormData = (step: keyof typeof formData, data: any) => {
    setFormData((prev) => ({
      ...prev,
      [step]: data,
    }));
  };

  const handleSave = async () => {
    if (!user) {
      toast.error("You must be logged in to save a series.");
      return;
    }

    setIsSubmitting(true);
    const toastId = toast.loading(mode === "create" ? "Scheduling your series..." : "Saving changes...");

    try {
      const url = "/api/series";
      const method = mode === "create" ? "POST" : "PATCH";
      
      const payload: any = {
        niche_type: formData.niche.type,
        niche_value: formData.niche.value,
        language: formData.language.language,
        country_code: formData.language.countryCode,
        country_flag: formData.language.countryFlag,
        voice_model_name: formData.language.modelName,
        voice_model_lang_code: formData.language.modelLangCode,
        voice_name: formData.language.voice,
        video_style: formData.videoStyle,
        background_music: formData.backgroundMusic,
        caption_style: formData.captionStyle,
        series_name: formData.seriesDetails.name,
        series_duration: formData.seriesDetails.duration,
        platforms: formData.seriesDetails.platforms,
        publish_time: formData.seriesDetails.publishTime,
      };

      if (mode === "edit") {
        payload.id = seriesId;
      }

      const response = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Failed to save series.");
      }

      toast.success(mode === "create" ? "Series scheduled!" : "Series updated!", { id: toastId });
      router.push("/dashboard");
      router.refresh();
    } catch (error: any) {
      console.error("Error saving series:", error);
      toast.error(error.message || "Failed to save series.", { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleNext = () => {
    if (currentStep === 7) {
      handleSave();
    } else {
      setCurrentStep((prev) => Math.min(prev + 1, 7));
      // Re-validate based on current mode and step if needed
      if (mode === "create") setIsValid(false);
    }
  };

  const handleBack = () => {
    setCurrentStep((prev) => Math.max(prev - 1, 1));
    setIsValid(true);
  };

  return (
    <div className="series-form-root">
      {/* Page Header */}
      <div className="create-page-header">
        <h1 className="create-page-title">{mode === "create" ? "Create New Series" : `Edit Series: ${formData.seriesDetails.name || ""}`}</h1>
        <p className="create-page-desc">
          {mode === "create" 
            ? "Follow the steps to set up your automated short-video series."
            : "Update your series settings and schedule."
          }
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
            <VoiceStep 
              data={formData.language} 
              onUpdate={(data) => updateFormData("language", data)} 
              onValidation={setIsValid} 
            />
          )}
          {currentStep === 5 && (
            <BgMusicStep 
              data={formData.backgroundMusic} 
              onUpdate={(data) => updateFormData("backgroundMusic", data)} 
              onValidation={setIsValid} 
            />
          )}
          {currentStep === 6 && (
            <CaptionStep 
              data={formData.captionStyle} 
              onUpdate={(data) => updateFormData("captionStyle", data)} 
              onValidation={setIsValid} 
            />
          )}
          {currentStep === 7 && (
            <SeriesDetailsStep 
              data={formData.seriesDetails} 
              onUpdate={(data) => updateFormData("seriesDetails", data)} 
              onValidation={setIsValid} 
            />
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
            className={`nav-continue-btn ${(!isValid || isSubmitting) ? "nav-continue-btn--disabled" : ""}`}
            onClick={handleNext}
            disabled={!isValid || isSubmitting}
          >
            {isSubmitting ? (
              <Loader2 className="h-4 w-4 animate-spin" />
            ) : currentStep === 7 ? (
              mode === "create" ? "Schedule" : "Save Changes"
            ) : (
              "Continue →"
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
