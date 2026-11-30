"use client";

import React from "react";
import { Loader2, Mic, Sparkles } from "lucide-react";

interface LoadingIndicatorProps {
  title?: string;
  description?: string;
  steps?: string[];
  currentStepIndex?: number;
  inline?: boolean;
}

export function LoadingIndicator({
  title = "Working on your request...",
  description = "JobVoice AI is analyzing your response and getting everything ready.",
  steps,
  currentStepIndex = 0,
  inline = false,
}: LoadingIndicatorProps) {
  if (inline) {
    return (
      <div className="inline-flex items-center gap-2 text-slate-700 font-semibold text-[14px]">
        <Loader2 className="w-4 h-4 animate-spin text-amber-600" strokeWidth={2.5} />
        <span>{title}</span>
      </div>
    );
  }

  return (
    <div className="bg-white border border-amber-200/80 rounded-3xl p-8 sm:p-10 shadow-[0_16px_40px_-8px_rgba(217,119,6,0.1)] flex flex-col items-center justify-center text-center space-y-5 my-4">
      {/* Animated Pulsing Icon */}
      <div className="relative flex items-center justify-center">
        {/* Outer ripple rings */}
        <div className="absolute w-20 h-20 rounded-full bg-amber-400/20 animate-ping" />
        <div className="absolute w-16 h-16 rounded-full bg-amber-500/20 animate-pulse" />
        
        {/* Core spinning badge */}
        <div className="relative w-14 h-14 rounded-2xl bg-gradient-to-br from-amber-500 to-amber-600 text-white flex items-center justify-center shadow-lg shadow-amber-500/25">
          <Mic className="w-7 h-7" strokeWidth={2} aria-hidden="true" />
          <Sparkles className="w-4 h-4 text-amber-200 absolute -top-1 -right-1 animate-bounce" />
        </div>
      </div>

      {/* Title & Animated Dots */}
      <div className="space-y-2 max-w-md">
        <h3 className="font-heading text-[20px] sm:text-[22px] font-extrabold text-slate-900 flex items-center justify-center gap-2">
          <span>{title}</span>
          <span className="flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-bounce [animation-delay:-0.3s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-bounce [animation-delay:-0.15s]" />
            <span className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-bounce" />
          </span>
        </h3>
        <p className="text-[14px] text-slate-600 leading-relaxed">{description}</p>
      </div>

      {/* Optional Step Progress Indicators */}
      {steps && steps.length > 0 && (
        <div className="w-full max-w-sm space-y-2 pt-2 border-t border-slate-100">
          {steps.map((s, idx) => {
            const isCompleted = idx < currentStepIndex;
            const isCurrent = idx === currentStepIndex;
            return (
              <div
                key={idx}
                className={`flex items-center gap-3 p-2.5 rounded-xl text-[13px] font-semibold transition-colors ${
                  isCurrent
                    ? "bg-amber-50 text-amber-900 border border-amber-200"
                    : isCompleted
                    ? "text-emerald-700 bg-emerald-50/60"
                    : "text-slate-400"
                }`}
              >
                {isCurrent ? (
                  <Loader2 className="w-4 h-4 animate-spin text-amber-600 shrink-0" strokeWidth={2.5} />
                ) : isCompleted ? (
                  <span className="w-4 h-4 rounded-full bg-emerald-600 text-white flex items-center justify-center text-[10px] shrink-0 font-bold">
                    ✓
                  </span>
                ) : (
                  <span className="w-4 h-4 rounded-full border border-slate-300 text-slate-400 flex items-center justify-center text-[10px] shrink-0 font-medium">
                    {idx + 1}
                  </span>
                )}
                <span>{s}</span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
