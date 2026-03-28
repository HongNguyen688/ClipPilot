"use client";

import { useState, useEffect, useRef } from "react";
import { DeepgramVoices, FonadalabVoice, FptAiVoices } from "@/constants/video-data";
import { Play, Pause, Check, Users } from "lucide-react";

interface VoiceStepProps {
  data: {
    language: string;
    countryCode: string;
    countryFlag: string;
    modelName: string;
    modelLangCode: string;
    voice: string | null;
  };
  onUpdate: (data: VoiceStepProps["data"]) => void;
  onValidation: (isValid: boolean) => void;
}

export function VoiceStep({ data, onUpdate, onValidation }: VoiceStepProps) {
  const [playingPreview, setPlayingPreview] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const allVoices = data.modelName === "deepgram" 
    ? DeepgramVoices 
    : data.modelName === "fptai" 
    ? FptAiVoices 
    : FonadalabVoice;

  const voices = allVoices.filter(v => v.language === data.modelLangCode);

  useEffect(() => {
    onValidation(!!data.voice);
  }, [data.voice, onValidation]);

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
    <div className="voice-step-root p-6">
      <audio ref={audioRef} onEnded={handleAudioEnd} />

      <div className="voice-step-heading border-b border-slate-100 pb-5 mb-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-1">Choose a Voice</h2>
        <p className="text-sm text-slate-500">
          Select a voice ({data.language}) that brings your script to life using our TTS APIs (Deepgram, Fonada, or FPT).
        </p>
      </div>

      <div className="voice-selection-section">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">
          <Users className="w-4 h-4" />
          Available Voices
        </label>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {voices.map((voice) => {
            const voiceId = (voice as any).value || voice.modelName;
            const isSelected = data.voice === voiceId;
            const isPlaying = playingPreview === voice.modelName;

            return (
              <div
                key={voice.modelName}
                className={`border-2 rounded-xl p-4 cursor-pointer transition-all bg-white ${
                  isSelected ? "border-indigo-500 bg-indigo-50/50" : "border-slate-200 hover:border-slate-300"
                }`}
                onClick={() => handleVoiceSelection(voiceId)}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex flex-col">
                    <span className="font-semibold text-slate-900">{voice.modelName}</span>
                    <div className="flex gap-2 mt-1">
                      <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">{voice.model}</span>
                      <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-slate-100 text-slate-600">{voice.gender}</span>
                    </div>
                  </div>
                  {isSelected && (
                    <div className="w-6 h-6 rounded-full bg-indigo-500 flex items-center justify-center">
                      <Check className="w-3.5 h-3.5 text-white" />
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-3 pt-2 border-t border-slate-100" onClick={(e) => e.stopPropagation()}>
                  <button
                    className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                      isPlaying 
                        ? "border-red-200 bg-red-50 text-red-600 hover:bg-red-100" 
                        : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                    }`}
                    onClick={() => handlePlayPreview(voice.preview, voice.modelName)}
                  >
                    {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    {isPlaying ? "Stop" : "Preview"}
                  </button>

                  <button
                    className={`flex-1 flex items-center justify-center px-4 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                      isSelected
                        ? "bg-indigo-500 text-white hover:bg-indigo-600"
                        : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                    }`}
                    onClick={() => handleVoiceSelection(voiceId)}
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
  );
}
