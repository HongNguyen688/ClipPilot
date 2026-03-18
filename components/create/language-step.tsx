"use client";

import { useState, useEffect, useRef } from "react";
import { Language, DeepgramVoices, MialapVoice } from "@/constants/video-data";
import { Play, Pause, Check, Volume2, Globe, Users } from "lucide-react";

interface LanguageStepProps {
  data: {
    language: string;
    countryCode: string;
    countryFlag: string;
    modelName: string;
    modelLangCode: string;
    voice: string | null;
  };
  onUpdate: (data: LanguageStepProps["data"]) => void;
  onValidation: (isValid: boolean) => void;
}

export function LanguageStep({ data, onUpdate, onValidation }: LanguageStepProps) {
  const [playingPreview, setPlayingPreview] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const allVoices = data.modelName === "deepgram" ? DeepgramVoices : MialapVoice;
  const voices = allVoices.filter(v => v.language === data.modelLangCode);

  useEffect(() => {
    onValidation(!!data.voice);
  }, [data.voice, onValidation]);

  const handleLanguageChange = (lang: typeof Language[0]) => {
    onUpdate({
      ...lang,
      voice: null, // Reset voice when language changes
    });
  };

  const handleVoiceSelection = (voiceName: string) => {
    onUpdate({
      ...data,
      voice: voiceName,
    });
  };

  const handlePlayPreview = (previewUrl: string, voiceName: string) => {
    if (playingPreview === voiceName) {
      audioRef.current?.pause();
      setPlayingPreview(null);
    } else {
      if (audioRef.current) {
        audioRef.current.src = `/Voice/${previewUrl}`;
        audioRef.current.play();
        setPlayingPreview(voiceName);
      }
    }
  };

  const handleAudioEnd = () => {
    setPlayingPreview(null);
  };

  return (
    <div className="language-step-root">
      <audio ref={audioRef} onEnded={handleAudioEnd} />

      <div className="language-step-heading">
        <h2 className="language-step-title">Language & Voice</h2>
        <p className="language-step-subtitle">
          Select the language for your video and choose a voice that brings your script to life.
        </p>
      </div>

      <div className="language-selection-section">
        <label className="section-label">
          <Globe className="section-label-icon" />
          Select Video Language
        </label>
        <div className="language-grid">
          {Language.map((lang) => (
            <button
              key={lang.modelLangCode}
              className={`language-option ${data.modelLangCode === lang.modelLangCode ? "language-option--active" : ""}`}
              onClick={() => handleLanguageChange(lang)}
            >
              <span className="language-flag">{lang.countryFlag}</span>
              <span className="language-name">{lang.language}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="voice-selection-section">
        <label className="section-label">
          <Users className="section-label-icon" />
          Choose a Voice
        </label>
        <div className="voice-list-container">
          <div className="voice-grid">
            {voices.map((voice) => {
              const isSelected = data.voice === voice.modelName;
              const isPlaying = playingPreview === voice.modelName;

              return (
                <div
                  key={voice.modelName}
                  className={`voice-card ${isSelected ? "voice-card--selected" : ""}`}
                  onClick={() => handleVoiceSelection(voice.modelName)}
                >
                  <div className="voice-card-header">
                    <div className="voice-info">
                      <span className="voice-name">{voice.modelName}</span>
                      <div className="voice-meta">
                        <span className="voice-tag voice-tag--model">{voice.model}</span>
                        <span className="voice-tag voice-tag--gender">{voice.gender}</span>
                      </div>
                    </div>
                    {isSelected && (
                      <div className="voice-selected-badge">
                        <Check className="check-icon" />
                      </div>
                    )}
                  </div>

                  <div className="voice-card-actions" onClick={(e) => e.stopPropagation()}>
                    <button
                      className={`voice-preview-btn ${isPlaying ? "voice-preview-btn--playing" : ""}`}
                      onClick={() => handlePlayPreview(voice.preview, voice.modelName)}
                    >
                      {isPlaying ? <Pause className="action-icon" /> : <Play className="action-icon" />}
                      {isPlaying ? "Stop" : "Preview"}
                    </button>

                    <button
                      className={`voice-select-btn ${isSelected ? "voice-select-btn--selected" : ""}`}
                      onClick={() => handleVoiceSelection(voice.modelName)}
                    >
                      {isSelected ? "Selected" : "Select Voice"}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
