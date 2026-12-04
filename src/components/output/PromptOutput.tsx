import React from 'react';
import { useStore } from '../../store/useStore';
import { generatePrompt, generateStructuredPrompt } from '../../engine/promptEngine';
import { calculatePromptStrength, SCORE_COLORS, SCORE_BG } from '../../engine/strengthMeter';
import { CopyButton, Button } from '../shared';
import type { PromptSettings, PromptStrengthResult } from '../../types';

// ─── Strength Meter ────────────────────────────────────────────────────────────

function StrengthMeter({ result }: { result: PromptStrengthResult }) {
  const color = SCORE_COLORS[result.label];
  const bg = SCORE_BG[result.label];

  return (
    <div
      className="rounded-lg border p-3"
      style={{ background: bg, borderColor: color + '33' }}
    >
      {/* Score row */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold tabular-nums" style={{ color }}>
            {result.score}
          </span>
          <span className="text-sm font-semibold" style={{ color }}>
            {result.label}
          </span>
        </div>
        <span className="text-xs text-foundry-muted">Prompt Strength</span>
      </div>

      {/* Bar */}
      <div className="h-1.5 bg-black/10 rounded-full overflow-hidden mb-3">
        <div
          className="h-full rounded-full transition-all duration-500"
          style={{ width: `${result.score}%`, background: color }}
        />
      </div>

      {/* Dimension dots */}
      <div className="flex flex-wrap gap-1 mb-3">
        {result.dimensions.map((d) => (
          <div
            key={d.name}
            className="flex items-center gap-1 text-2xs"
            title={d.name}
          >
            <div
              className="w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ background: d.passed ? color : '#d4d4d0' }}
            />
            <span className={d.passed ? 'text-foundry-textSecondary' : 'text-foundry-muted'}>
              {d.name}
            </span>
          </div>
        ))}
      </div>

      {/* Suggestions */}
      {result.suggestions.length > 0 && (
        <div className="flex flex-col gap-1">
          <p className="text-2xs font-semibold text-foundry-muted uppercase tracking-wide mb-1">
            Top Improvements
          </p>
          {result.suggestions.map((s, i) => (
            <div key={i} className="flex items-start gap-1.5 text-xs text-foundry-textSecondary">
              <svg className="w-3 h-3 mt-0.5 flex-shrink-0" style={{ color }} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              {s}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

// ─── Structured Output ─────────────────────────────────────────────────────────

function StructuredOutput({ settings }: { settings: PromptSettings }) {
  const sections = generateStructuredPrompt(settings);
  return (
    <div className="flex flex-col gap-3">
      {sections.map((sec) => (
        <div key={sec.title}>
          <p className="text-2xs font-semibold text-foundry-muted uppercase tracking-wide mb-1">
            {sec.title}
          </p>
          <p className="text-sm text-foundry-text leading-relaxed whitespace-pre-wrap">
            {sec.content}
          </p>
        </div>
      ))}
    </div>
  );
}

// ─── PromptOutput ──────────────────────────────────────────────────────────────

export function PromptOutput() {
  const settings = useStore((s) => s.settings);
  const outputMode = useStore((s) => s.outputMode);
  const setOutputMode = useStore((s) => s.setOutputMode);

  const prompt = generatePrompt(settings);
  const strengthResult = calculatePromptStrength(settings);

  const [charCount, setCharCount] = React.useState(0);
  React.useEffect(() => {
    setCharCount(prompt.length);
  }, [prompt]);

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-foundry-border flex-shrink-0">
        <h2 className="text-sm font-semibold text-foundry-text">Generated Prompt</h2>
        <div className="flex items-center gap-2">
          <span className="text-xs text-foundry-muted">{charCount.toLocaleString()} chars</span>
          <CopyButton text={prompt} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {/* Strength meter */}
        <div className="px-4 py-3 border-b border-foundry-border">
          <StrengthMeter result={strengthResult} />
        </div>

        {/* Mode selector */}
        <div className="flex px-4 pt-3 gap-2 pb-2 border-b border-foundry-border">
          <div className="flex items-center gap-1 bg-foundry-panel border border-foundry-border rounded-md p-0.5">
            {(['paragraph', 'structured'] as const).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => setOutputMode(mode)}
                className={`px-2.5 py-1 text-xs font-medium rounded transition-colors capitalize ${
                  outputMode === mode
                    ? 'bg-white text-foundry-text shadow-foundry-sm'
                    : 'text-foundry-muted hover:text-foundry-text'
                }`}
              >
                {mode === 'paragraph' ? 'Paragraph' : 'Structured'}
              </button>
            ))}
          </div>
        </div>

        {/* Prompt text */}
        <div className="px-4 py-3">
          {outputMode === 'paragraph' ? (
            <p className="text-sm text-foundry-text leading-relaxed whitespace-pre-wrap">
              {prompt}
            </p>
          ) : (
            <StructuredOutput settings={settings} />
          )}
        </div>
      </div>

      {/* Footer: bad vs good example */}
      <div className="border-t border-foundry-border px-4 py-3 flex-shrink-0 bg-foundry-panel">
        <p className="text-2xs font-semibold text-foundry-muted uppercase tracking-wide mb-2">
          vs. a vague prompt
        </p>
        <div className="bg-foundry-errorSubtle border border-red-200 rounded p-2">
          <p className="text-xs text-foundry-error italic leading-relaxed">
            "Make the UI look better. It feels kind of generic and not that professional."
          </p>
        </div>
      </div>
    </div>
  );
}
