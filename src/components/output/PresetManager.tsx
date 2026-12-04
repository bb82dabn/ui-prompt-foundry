import React from 'react';
import { useStore } from '../../store/useStore';
import { BUILTIN_PRESETS } from '../../config/builtinPresets';
import { Button, Badge } from '../shared';
import type { SavedPreset } from '../../types';

// ─── PresetManager ────────────────────────────────────────────────────────────

function tokenizeQuery(value: string): string[] {
  return value
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 2);
}

export function PresetManager() {
  const savedPresets = useStore((s) => s.savedPresets);
  const savePreset = useStore((s) => s.savePreset);
  const loadPreset = useStore((s) => s.loadPreset);
  const deletePreset = useStore((s) => s.deletePreset);
  const exportPresets = useStore((s) => s.exportPresets);
  const importPresets = useStore((s) => s.importPresets);
  const applyBuiltinPreset = useStore((s) => s.applyBuiltinPreset);

  const [newName, setNewName] = React.useState('');
  const [saving, setSaving] = React.useState(false);
  const [importError, setImportError] = React.useState('');
  const [importSuccess, setImportSuccess] = React.useState('');
  const [activeTab, setActiveTab] = React.useState<'saved' | 'builtin'>('saved');
  const [builtinQuery, setBuiltinQuery] = React.useState('');
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const builtinTokens = tokenizeQuery(builtinQuery.trim());
  const filteredBuiltinPresets = BUILTIN_PRESETS.filter((preset) => {
    if (builtinTokens.length === 0) return true;

    const searchableValues = [
      preset.name,
      preset.description,
      ...preset.tags,
      ...Object.entries(preset.settings).flatMap(([key, value]) => [key, String(value)]),
    ];
    const haystack = searchableValues.join(' ').toLowerCase();

    return builtinTokens.every((token) => haystack.includes(token));
  });

  function handleSave() {
    if (!newName.trim()) return;
    savePreset(newName);
    setNewName('');
    setSaving(false);
  }

  function handleExport() {
    const json = exportPresets();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ui-prompt-foundry-presets-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
  }

  function handleImport(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      const text = ev.target?.result as string;
      const result = importPresets(text);
      if (result.success) {
        setImportSuccess(result.message);
        setImportError('');
        setTimeout(() => setImportSuccess(''), 3000);
      } else {
        setImportError(result.message);
        setImportSuccess('');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  }

  function formatDate(ts: number) {
    return new Date(ts).toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' });
  }

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-foundry-border flex-shrink-0">
        <h2 className="text-sm font-semibold text-foundry-text">Presets</h2>
        <div className="flex items-center gap-1">
          <Button variant="ghost" size="sm" onClick={handleExport} disabled={savedPresets.length === 0} title="Export saved presets as JSON">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            Export
          </Button>
          <Button variant="ghost" size="sm" onClick={() => fileInputRef.current?.click()} title="Import presets from JSON file">
            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l4-4m0 0l4 4m-4-4v12" />
            </svg>
            Import
          </Button>
          <input ref={fileInputRef} type="file" accept=".json" onChange={handleImport} className="hidden" />
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-foundry-border flex-shrink-0">
        {(['saved', 'builtin'] as const).map((tab) => (
          <button
            key={tab}
            type="button"
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-xs font-medium transition-colors ${
              activeTab === tab
                ? 'text-foundry-accent border-b-2 border-foundry-accent -mb-px'
                : 'text-foundry-muted hover:text-foundry-text'
            }`}
          >
            {tab === 'saved' ? `Saved (${savedPresets.length})` : `Built-in (${BUILTIN_PRESETS.length})`}
          </button>
        ))}
      </div>

      {/* Status messages */}
      {importSuccess && (
        <div className="mx-4 mt-3 px-3 py-2 bg-foundry-successSubtle border border-green-200 rounded text-xs text-foundry-success">
          {importSuccess}
        </div>
      )}
      {importError && (
        <div className="mx-4 mt-3 px-3 py-2 bg-foundry-errorSubtle border border-red-200 rounded text-xs text-foundry-error">
          {importError}
        </div>
      )}

      {/* Content */}
      <div className="flex-1 overflow-y-auto">
        {activeTab === 'saved' ? (
          <div>
            {/* Save new preset */}
            <div className="px-4 py-3 border-b border-foundry-border">
              {saving ? (
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newName}
                    onChange={(e) => setNewName(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') handleSave(); if (e.key === 'Escape') setSaving(false); }}
                    placeholder="Preset name..."
                    autoFocus
                    className="flex-1 h-7 px-2.5 text-xs bg-white border border-foundry-border rounded focus:outline-none focus:ring-2 focus:ring-foundry-accent focus:border-foundry-accent"
                  />
                  <Button size="sm" variant="primary" onClick={handleSave} disabled={!newName.trim()}>Save</Button>
                  <Button size="sm" variant="ghost" onClick={() => setSaving(false)}>Cancel</Button>
                </div>
              ) : (
                <Button size="sm" variant="secondary" onClick={() => setSaving(true)} className="w-full justify-center">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 4v16m8-8H4" />
                  </svg>
                  Save Current Settings as Preset
                </Button>
              )}
            </div>

            {/* Saved presets list */}
            {savedPresets.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <p className="text-sm text-foundry-muted">No saved presets yet.</p>
                <p className="text-xs text-foundry-muted mt-1">Configure your settings and save them here for reuse.</p>
              </div>
            ) : (
              <div>
                {[...savedPresets].reverse().map((preset: SavedPreset) => (
                  <div key={preset.id} className="flex items-start gap-2 px-4 py-2.5 border-b border-foundry-border hover:bg-foundry-panel transition-colors group">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-foundry-text truncate">{preset.name}</p>
                      <p className="text-2xs text-foundry-muted">{formatDate(preset.createdAt)}</p>
                    </div>
                    <div className="flex gap-1 flex-shrink-0">
                      <Button size="sm" variant="ghost" onClick={() => loadPreset(preset.id)}>
                        Load
                      </Button>
                      <Button size="sm" variant="danger" onClick={() => deletePreset(preset.id)} title="Delete preset">
                        <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                        </svg>
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ) : (
          /* Built-in presets */
          <div>
            <div className="px-4 py-3 border-b border-foundry-border">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-foundry-textSecondary uppercase tracking-wide">Built-in preset library</p>
                  <p className="text-2xs text-foundry-muted mt-1">
                    {filteredBuiltinPresets.length} of {BUILTIN_PRESETS.length} presets
                  </p>
                </div>
                <div className="flex w-full gap-2 sm:w-auto sm:max-w-xs">
                  <input
                    type="text"
                    aria-label="Search built-in presets"
                    value={builtinQuery}
                    onChange={(e) => setBuiltinQuery(e.target.value)}
                    placeholder="Search presets, tags, or setting ids..."
                    className="flex-1 h-8 px-2.5 text-sm bg-white border border-foundry-border rounded-md text-foundry-text placeholder-foundry-muted focus:outline-none focus:ring-2 focus:ring-foundry-accent focus:border-foundry-accent"
                  />
                  {builtinQuery && (
                    <Button size="sm" variant="ghost" onClick={() => setBuiltinQuery('')}>
                      Clear
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {filteredBuiltinPresets.length === 0 ? (
              <div className="px-4 py-8 text-center">
                <p className="text-sm text-foundry-muted">No built-in presets match that search.</p>
                <p className="text-xs text-foundry-muted mt-1">Try a broader term like a product type, tag, or setting id.</p>
              </div>
            ) : (
              filteredBuiltinPresets.map((preset) => (
                <div key={preset.id} className="px-4 py-2.5 border-b border-foundry-border hover:bg-foundry-panel transition-colors">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <p className="text-sm font-medium text-foundry-text">{preset.name}</p>
                    <Button
                      size="sm"
                      variant="secondary"
                      onClick={() => applyBuiltinPreset(preset)}
                      className="flex-shrink-0"
                    >
                      Apply
                    </Button>
                  </div>
                  <p className="text-xs text-foundry-muted mb-1.5 leading-relaxed">{preset.description}</p>
                  <div className="flex flex-wrap gap-1">
                    {preset.tags.slice(0, 4).map((tag) => (
                      <Badge key={tag} variant="default">{tag}</Badge>
                    ))}
                  </div>
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  );
}
