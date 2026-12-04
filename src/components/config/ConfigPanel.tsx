import React from 'react';
import { useStore } from '../../store/useStore';
import {
  ConfigGroup,
  Select,
  Toggle,
  Checkbox,
  Textarea,
  Button,
  Badge,
} from '../shared';
import { APP_CATEGORIES } from '../../config/appCategories';
import { SCREEN_TYPES } from '../../config/screenTypes';
import { VISUAL_STYLES, INDUSTRY_TONES, BRAND_PERSONALITIES } from '../../config/styleOptions';
import { LAYOUT_PATTERNS, NAVIGATION_PATTERNS } from '../../config/layoutOptions';
import {
  DESIGN_GOALS,
  REDESIGN_SCOPES,
  UX_COMPLEXITY_OPTIONS,
  CONTENT_DENSITY_OPTIONS,
  COLOR_DIRECTION_OPTIONS,
  TYPOGRAPHY_DIRECTION_OPTIONS,
  COMPONENT_STYLE_OPTIONS,
  MOTION_LEVEL_OPTIONS,
  ACCESSIBILITY_PRIORITY_OPTIONS,
  IMPLEMENTATION_STRICTNESS_OPTIONS,
  AGENT_BEHAVIOR_OPTIONS,
  DATA_DISPLAY_STYLES,
  MOBILE_PRIORITY_OPTIONS,
  USER_GOALS,
} from '../../config/controlOptions';
import { BUILTIN_PRESETS } from '../../config/builtinPresets';

// ─── Helpers ──────────────────────────────────────────────────────────────────

function toSelectOptions(arr: Array<{ id: string; label: string; group?: string }>) {
  return arr.map((o) => ({ id: o.id, label: o.label, group: o.group }));
}

// ─── ConfigPanel ─────────────────────────────────────────────────────────────

export function ConfigPanel() {
  const settings = useStore((s) => s.settings);
  const updateSetting = useStore((s) => s.updateSetting);
  const resetSettings = useStore((s) => s.resetSettings);
  const applyBuiltinPreset = useStore((s) => s.applyBuiltinPreset);

  return (
    <div className="flex flex-col h-full overflow-y-auto bg-white">
      {/* Panel Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-foundry-border flex-shrink-0">
        <h2 className="text-sm font-semibold text-foundry-text">Configure Prompt</h2>
        <Button
          variant="ghost"
          size="sm"
          onClick={resetSettings}
          title="Reset all settings to defaults"
        >
          <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
          </svg>
          Reset
        </Button>
      </div>

      {/* Quick Presets */}
      <div className="px-4 py-3 border-b border-foundry-border flex-shrink-0">
        <p className="text-2xs font-semibold text-foundry-muted uppercase tracking-wide mb-2">Quick Presets</p>
        <div className="flex flex-wrap gap-1.5">
          {BUILTIN_PRESETS.slice(0, 6).map((preset) => (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyBuiltinPreset(preset)}
              className="inline-flex items-center px-2 py-1 text-xs rounded border border-foundry-border bg-foundry-panel hover:border-foundry-borderStrong hover:bg-white text-foundry-textSecondary transition-colors"
              title={preset.description}
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* Scrollable Config Sections */}
      <div className="flex-1 overflow-y-auto">
        {/* ── Project Context ─────────────────────────────────────────────── */}
        <ConfigGroup id="context" title="Project Context" description="Ground the prompt in your product">
          <Textarea
            placeholder="e.g. B2B HR software for mid-market companies. Users are HR admins who manage payroll, time off, and employee records. Current stack: React + TypeScript..."
            value={settings.projectContext}
            onChange={(e) => updateSetting('projectContext', e.target.value)}
            rows={3}
            hint="Describe your product, users, and current tech stack. The more specific, the better the prompt."
          />
        </ConfigGroup>

        {/* ── App & Screen ────────────────────────────────────────────────── */}
        <ConfigGroup id="app-screen" title="App & Screen" badge="Core">
          <Select
            label="App Category"
            value={settings.appCategory}
            onChange={(v) => updateSetting('appCategory', v)}
            options={toSelectOptions(APP_CATEGORIES)}
            hint="Sets the overall prompt vocabulary and preview template."
          />
          <Select
            label="Screen Type"
            value={settings.screenType}
            onChange={(v) => updateSetting('screenType', v)}
            options={toSelectOptions(SCREEN_TYPES)}
            hint="Focuses the prompt on a specific surface within the app."
          />
          <Select
            label="User Goal"
            value={settings.userGoal}
            onChange={(v) => updateSetting('userGoal', v)}
            options={toSelectOptions(USER_GOALS)}
          />
        </ConfigGroup>

        {/* ── Design Goals & Scope ────────────────────────────────────────── */}
        <ConfigGroup id="goals" title="Design Goals & Scope" badge="Core">
          <Select
            label="Design Goal"
            value={settings.designGoal}
            onChange={(v) => updateSetting('designGoal', v)}
            options={toSelectOptions(DESIGN_GOALS)}
            hint="What should the agent optimize for?"
          />
          <Select
            label="Redesign Scope"
            value={settings.redesignScope}
            onChange={(v) => updateSetting('redesignScope', v)}
            options={toSelectOptions(REDESIGN_SCOPES)}
            hint="How much is the agent allowed to change?"
          />
          <Select
            label="UX Complexity"
            value={settings.uxComplexity}
            onChange={(v) => updateSetting('uxComplexity', v)}
            options={toSelectOptions(UX_COMPLEXITY_OPTIONS)}
          />
        </ConfigGroup>

        {/* ── Visual Direction ─────────────────────────────────────────────── */}
        <ConfigGroup id="visual" title="Visual Direction">
          <Select
            label="Visual Style"
            value={settings.visualStyle}
            onChange={(v) => updateSetting('visualStyle', v)}
            options={toSelectOptions(VISUAL_STYLES)}
            hint="Drives the preview and style fragment."
          />
          <Select
            label="Industry Tone"
            value={settings.industryTone}
            onChange={(v) => updateSetting('industryTone', v)}
            options={toSelectOptions(INDUSTRY_TONES)}
          />
          <Select
            label="Brand Personality"
            value={settings.brandPersonality}
            onChange={(v) => updateSetting('brandPersonality', v)}
            options={toSelectOptions(BRAND_PERSONALITIES)}
          />
        </ConfigGroup>

        {/* ── Layout & Navigation ──────────────────────────────────────────── */}
        <ConfigGroup id="layout" title="Layout & Navigation">
          <Select
            label="Layout Pattern"
            value={settings.layoutPattern}
            onChange={(v) => updateSetting('layoutPattern', v)}
            options={toSelectOptions(LAYOUT_PATTERNS)}
          />
          <Select
            label="Navigation Pattern"
            value={settings.navigationPattern}
            onChange={(v) => updateSetting('navigationPattern', v)}
            options={toSelectOptions(NAVIGATION_PATTERNS)}
          />
          <Select
            label="Mobile Priority"
            value={settings.mobilePriority}
            onChange={(v) => updateSetting('mobilePriority', v)}
            options={toSelectOptions(MOBILE_PRIORITY_OPTIONS)}
          />
        </ConfigGroup>

        {/* ── Color & Typography ───────────────────────────────────────────── */}
        <ConfigGroup id="color-type" title="Color & Typography">
          <Select
            label="Color Direction"
            value={settings.colorDirection}
            onChange={(v) => updateSetting('colorDirection', v)}
            options={toSelectOptions(COLOR_DIRECTION_OPTIONS)}
          />
          <Select
            label="Typography"
            value={settings.typographyDirection}
            onChange={(v) => updateSetting('typographyDirection', v)}
            options={toSelectOptions(TYPOGRAPHY_DIRECTION_OPTIONS)}
          />
        </ConfigGroup>

        {/* ── Content & Density ───────────────────────────────────────────── */}
        <ConfigGroup id="density" title="Content & Density" defaultCollapsed>
          <Select
            label="Content Density"
            value={settings.contentDensity}
            onChange={(v) => updateSetting('contentDensity', v)}
            options={toSelectOptions(CONTENT_DENSITY_OPTIONS)}
          />
          <Select
            label="Data Display Style"
            value={settings.dataDisplayStyle}
            onChange={(v) => updateSetting('dataDisplayStyle', v)}
            options={toSelectOptions(DATA_DISPLAY_STYLES)}
          />
        </ConfigGroup>

        {/* ── Components ──────────────────────────────────────────────────── */}
        <ConfigGroup id="components" title="Component Style" defaultCollapsed>
          <Select
            label="Component Style"
            value={settings.componentStyle}
            onChange={(v) => updateSetting('componentStyle', v)}
            options={toSelectOptions(COMPONENT_STYLE_OPTIONS)}
          />
          <Select
            label="Motion Level"
            value={settings.motionLevel}
            onChange={(v) => updateSetting('motionLevel', v)}
            options={toSelectOptions(MOTION_LEVEL_OPTIONS)}
          />
          <Select
            label="Accessibility Priority"
            value={settings.accessibilityPriority}
            onChange={(v) => updateSetting('accessibilityPriority', v)}
            options={toSelectOptions(ACCESSIBILITY_PRIORITY_OPTIONS)}
          />
        </ConfigGroup>

        {/* ── Implementation Constraints ───────────────────────────────────── */}
        <ConfigGroup id="implementation" title="Implementation Constraints" badge="Important">
          <Select
            label="Strictness"
            value={settings.implementationStrictness}
            onChange={(v) => updateSetting('implementationStrictness', v)}
            options={toSelectOptions(IMPLEMENTATION_STRICTNESS_OPTIONS)}
          />
          <Select
            label="Agent Behavior"
            value={settings.agentBehavior}
            onChange={(v) => updateSetting('agentBehavior', v)}
            options={toSelectOptions(AGENT_BEHAVIOR_OPTIONS)}
          />
          <div className="flex flex-col gap-1.5 mt-1">
            <p className="text-2xs font-semibold text-foundry-muted uppercase tracking-wide">Preserve</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
              <Checkbox
                checked={settings.noFullRebuild}
                onChange={(v) => updateSetting('noFullRebuild', v)}
                label="No full rebuild"
              />
              <Checkbox
                checked={settings.preserveBehavior}
                onChange={(v) => updateSetting('preserveBehavior', v)}
                label="Preserve behavior"
              />
              <Checkbox
                checked={settings.preserveRoutes}
                onChange={(v) => updateSetting('preserveRoutes', v)}
                label="Preserve routes"
              />
              <Checkbox
                checked={settings.preserveAPIcalls}
                onChange={(v) => updateSetting('preserveAPIcalls', v)}
                label="Preserve API calls"
              />
              <Checkbox
                checked={settings.noNewDependencies}
                onChange={(v) => updateSetting('noNewDependencies', v)}
                label="No new deps"
              />
              <Checkbox
                checked={settings.preserveAuth}
                onChange={(v) => updateSetting('preserveAuth', v)}
                label="Preserve auth"
              />
              <Checkbox
                checked={settings.preserveComponentNames}
                onChange={(v) => updateSetting('preserveComponentNames', v)}
                label="Preserve component names"
              />
              <Checkbox
                checked={settings.preserveCopyText}
                onChange={(v) => updateSetting('preserveCopyText', v)}
                label="Preserve copy text"
              />
            </div>
          </div>
        </ConfigGroup>

        {/* ── Anti-Slop & Avoid Rules ──────────────────────────────────────── */}
        <ConfigGroup id="avoid" title="Avoid Rules" badge="Anti-Slop">
          <div className="flex flex-col gap-0.5">
            <Toggle
              checked={settings.strictAntiSlop}
              onChange={(v) => updateSetting('strictAntiSlop', v)}
              label="Strict Anti-Slop"
              description="Explicitly forbids the most common AI UI mistakes: random gradients, decorative blobs, oversized hero icons, inconsistent spacing, purple-blue default palette."
            />
          </div>
          <div className="flex flex-col gap-1.5 mt-1">
            <p className="text-2xs font-semibold text-foundry-muted uppercase tracking-wide">Quick Avoid</p>
            <div className="grid grid-cols-2 gap-x-4 gap-y-0.5">
              <Checkbox
                checked={settings.avoidGradients}
                onChange={(v) => updateSetting('avoidGradients', v)}
                label="No gradients"
              />
              <Checkbox
                checked={settings.avoidEmojis}
                onChange={(v) => updateSetting('avoidEmojis', v)}
                label="No emojis in UI"
              />
              <Checkbox
                checked={settings.avoidGlassmorphism}
                onChange={(v) => updateSetting('avoidGlassmorphism', v)}
                label="No glassmorphism"
              />
              <Checkbox
                checked={settings.avoidExcessiveShadows}
                onChange={(v) => updateSetting('avoidExcessiveShadows', v)}
                label="No excessive shadows"
              />
              <Checkbox
                checked={settings.avoidGenericDashboard}
                onChange={(v) => updateSetting('avoidGenericDashboard', v)}
                label="No generic dashboard"
              />
              <Checkbox
                checked={settings.avoidOverAnimation}
                onChange={(v) => updateSetting('avoidOverAnimation', v)}
                label="No over-animation"
              />
              <Checkbox
                checked={settings.avoidLowContrast}
                onChange={(v) => updateSetting('avoidLowContrast', v)}
                label="No low contrast"
              />
              <Checkbox
                checked={settings.avoidBrokenMobile}
                onChange={(v) => updateSetting('avoidBrokenMobile', v)}
                label="No broken mobile"
              />
            </div>
          </div>
          <Textarea
            label="Custom Avoid (optional)"
            placeholder="e.g. Do not use Comic Sans, no stock photo backgrounds, avoid 3D button effects..."
            value={settings.thingsToAvoid}
            onChange={(e) => updateSetting('thingsToAvoid', e.target.value)}
            rows={2}
            hint="Freeform: anything else the agent should avoid."
          />
        </ConfigGroup>
      </div>
    </div>
  );
}
