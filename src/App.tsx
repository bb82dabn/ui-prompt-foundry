import React from 'react';
import { useStore } from './store/useStore';
import { ConfigPanel } from './components/config/ConfigPanel';
import { PreviewPanel } from './components/preview/PreviewPanel';
import { PromptOutput } from './components/output/PromptOutput';
import { PresetManager } from './components/output/PresetManager';

// ─── Mobile Tab Nav ───────────────────────────────────────────────────────────

const TABS = [
  { id: 'configure', label: 'Configure' },
  { id: 'preview', label: 'Preview' },
  { id: 'prompt', label: 'Prompt' },
  { id: 'presets', label: 'Presets' },
] as const;

type Tab = (typeof TABS)[number]['id'];

// ─── App ──────────────────────────────────────────────────────────────────────

export default function App() {
  const [mobileTab, setMobileTab] = React.useState<Tab>('configure');

  return (
    <div className="h-screen flex flex-col bg-foundry-bg overflow-hidden">
      {/* ── Top bar ──────────────────────────────────────────────────────── */}
      <header className="flex items-center justify-between px-4 h-11 border-b border-foundry-border bg-white flex-shrink-0 z-10">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 rounded bg-foundry-accent flex items-center justify-center">
            <svg className="w-3.5 h-3.5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
          </div>
          <div>
            <span className="text-sm font-bold text-foundry-text tracking-tight">UI Prompt Foundry</span>
            <span className="hidden sm:inline text-xs text-foundry-muted ml-2">Deterministic prompt generation for AI UI work</span>
          </div>
        </div>
        <div className="hidden sm:flex items-center gap-2">
          <a
            href="https://opencode.ai/docs"
            target="_blank"
            rel="noreferrer"
            className="text-xs text-foundry-muted hover:text-foundry-text transition-colors"
          >
            Docs
          </a>
        </div>
      </header>

      {/* ── Desktop layout: 3-column ─────────────────────────────────────── */}
      <div className="hidden lg:flex flex-1 overflow-hidden">
        {/* Left: Config */}
        <div className="w-72 xl:w-80 flex-shrink-0 border-r border-foundry-border overflow-hidden">
          <ConfigPanel />
        </div>

        {/* Center: Preview */}
        <div className="flex-1 min-w-0 border-r border-foundry-border overflow-hidden">
          <PreviewPanel />
        </div>

        {/* Right: Output + Presets */}
        <div className="w-96 xl:w-[440px] flex-shrink-0 flex flex-col overflow-hidden">
          <RightPanel />
        </div>
      </div>

      {/* ── Mobile layout: tabbed ─────────────────────────────────────────── */}
      <div className="lg:hidden flex flex-col flex-1 overflow-hidden">
        {/* Content */}
        <div className="flex-1 overflow-hidden">
          {mobileTab === 'configure' && <ConfigPanel />}
          {mobileTab === 'preview' && <PreviewPanel />}
          {mobileTab === 'prompt' && <PromptOutput />}
          {mobileTab === 'presets' && <PresetManager />}
        </div>
        {/* Tab bar */}
        <nav className="flex border-t border-foundry-border bg-white flex-shrink-0">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMobileTab(tab.id)}
              className={`flex-1 py-2.5 text-xs font-medium transition-colors ${
                mobileTab === tab.id
                  ? 'text-foundry-accent border-t-2 border-foundry-accent -mt-px'
                  : 'text-foundry-muted hover:text-foundry-text'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}

// ─── Right panel with internal tab switching ───────────────────────────────

function RightPanel() {
  const [tab, setTab] = React.useState<'prompt' | 'presets'>('prompt');

  return (
    <>
      {/* Tab bar */}
      <div className="flex border-b border-foundry-border flex-shrink-0 bg-white">
        {(['prompt', 'presets'] as const).map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-4 py-2.5 text-xs font-medium capitalize transition-colors ${
              tab === t
                ? 'text-foundry-accent border-b-2 border-foundry-accent -mb-px'
                : 'text-foundry-muted hover:text-foundry-text'
            }`}
          >
            {t === 'prompt' ? 'Prompt Output' : 'Presets'}
          </button>
        ))}
      </div>
      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {tab === 'prompt' ? <PromptOutput /> : <PresetManager />}
      </div>
    </>
  );
}
