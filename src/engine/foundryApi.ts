import type { BuiltinPreset, DropdownOption, PromptSettings, PromptStrengthResult } from '../types';
import { APP_CATEGORIES } from '../config/appCategories';
import { BUILTIN_PRESETS } from '../config/builtinPresets';
import {
  ACCESSIBILITY_PRIORITY_OPTIONS,
  AGENT_BEHAVIOR_OPTIONS,
  COLOR_DIRECTION_OPTIONS,
  COMPONENT_STYLE_OPTIONS,
  CONTENT_DENSITY_OPTIONS,
  DATA_DISPLAY_STYLES,
  DESIGN_GOALS,
  IMPLEMENTATION_STRICTNESS_OPTIONS,
  MOBILE_PRIORITY_OPTIONS,
  MOTION_LEVEL_OPTIONS,
  OUTPUT_FORMAT_OPTIONS,
  REDESIGN_SCOPES,
  TYPOGRAPHY_DIRECTION_OPTIONS,
  USER_GOALS,
  UX_COMPLEXITY_OPTIONS,
} from '../config/controlOptions';
import { DEFAULT_SETTINGS } from '../config/defaultSettings';
import { LAYOUT_PATTERNS, NAVIGATION_PATTERNS } from '../config/layoutOptions';
import { SCREEN_TYPES } from '../config/screenTypes';
import { BRAND_PERSONALITIES, INDUSTRY_TONES, VISUAL_STYLES } from '../config/styleOptions';
import { generatePrompt, generateStructuredPrompt, type StructuredSection } from './promptEngine';
import { calculatePromptStrength } from './strengthMeter';

export type PromptOutputMode = 'paragraph' | 'structured' | 'both';

export interface GenerateFoundryPromptInput {
  presetId?: string;
  projectContext?: string;
  task?: string;
  overrides?: Partial<PromptSettings>;
  outputMode?: PromptOutputMode;
}

export interface GeneratedFoundryPrompt {
  prompt?: string;
  structuredPrompt?: StructuredSection[];
  strength: PromptStrengthResult;
  preset?: PresetSummary;
  settings: PromptSettings;
  ignoredOverrideKeys: string[];
}

export interface PresetSummary {
  id: string;
  name: string;
  description: string;
  tags: string[];
}

export interface PresetSearchResult extends PresetSummary {
  score: number;
  matched: string[];
}

export interface OptionSummary {
  id: string;
  label: string;
  group?: string;
  description?: string;
}

const SETTING_KEYS = new Set(Object.keys(DEFAULT_SETTINGS));

const OPTION_SECTIONS = {
  appCategories: APP_CATEGORIES.map((o) => ({
    id: o.id,
    label: o.label,
    group: o.group,
    description: o.promptFragment,
  })),
  screenTypes: SCREEN_TYPES.map((o) => ({
    id: o.id,
    label: o.label,
    group: o.group,
    description: o.promptFragment,
  })),
  visualStyles: VISUAL_STYLES.map((o) => ({
    id: o.id,
    label: o.label,
    group: o.group,
    description: o.description,
  })),
  industryTones: INDUSTRY_TONES.map(optionSummary),
  brandPersonalities: BRAND_PERSONALITIES.map(optionSummary),
  layoutPatterns: LAYOUT_PATTERNS.map((o) => ({
    id: o.id,
    label: o.label,
    group: o.group,
    description: o.responsiveBehavior,
  })),
  navigationPatterns: NAVIGATION_PATTERNS.map(optionSummary),
  userGoals: USER_GOALS.map(optionSummary),
  designGoals: DESIGN_GOALS.map(optionSummary),
  redesignScopes: REDESIGN_SCOPES.map(optionSummary),
  uxComplexity: UX_COMPLEXITY_OPTIONS.map(optionSummary),
  contentDensity: CONTENT_DENSITY_OPTIONS.map(optionSummary),
  mobilePriority: MOBILE_PRIORITY_OPTIONS.map(optionSummary),
  colorDirection: COLOR_DIRECTION_OPTIONS.map(optionSummary),
  typographyDirection: TYPOGRAPHY_DIRECTION_OPTIONS.map(optionSummary),
  componentStyle: COMPONENT_STYLE_OPTIONS.map(optionSummary),
  dataDisplayStyle: DATA_DISPLAY_STYLES.map(optionSummary),
  motionLevel: MOTION_LEVEL_OPTIONS.map(optionSummary),
  accessibilityPriority: ACCESSIBILITY_PRIORITY_OPTIONS.map(optionSummary),
  implementationStrictness: IMPLEMENTATION_STRICTNESS_OPTIONS.map(optionSummary),
  agentBehavior: AGENT_BEHAVIOR_OPTIONS.map(optionSummary),
  outputFormat: OUTPUT_FORMAT_OPTIONS.map(optionSummary),
} satisfies Record<string, OptionSummary[]>;

export type OptionSection = keyof typeof OPTION_SECTIONS;

function optionSummary(option: DropdownOption): OptionSummary {
  return {
    id: option.id,
    label: option.label,
    group: option.group,
    description: option.promptFragment,
  };
}

function cleanText(value: string): string {
  return value.replace(/\s+/g, ' ').trim();
}

function tokenize(value: string): string[] {
  return cleanText(value)
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((token) => token.length >= 2);
}

function summarizePreset(preset: BuiltinPreset): PresetSummary {
  return {
    id: preset.id,
    name: preset.name,
    description: preset.description,
    tags: preset.tags,
  };
}

export function sanitizePromptOverrides(overrides: Record<string, unknown> = {}): {
  overrides: Partial<PromptSettings>;
  ignoredKeys: string[];
} {
  const safe: Partial<PromptSettings> = {};
  const ignoredKeys: string[] = [];

  for (const [key, value] of Object.entries(overrides)) {
    if (!SETTING_KEYS.has(key)) {
      ignoredKeys.push(key);
      continue;
    }

    const defaultValue = DEFAULT_SETTINGS[key as keyof PromptSettings];
    if (typeof defaultValue === 'boolean') {
      if (typeof value === 'boolean') {
        (safe as Record<string, unknown>)[key] = value;
      } else {
        ignoredKeys.push(key);
      }
      continue;
    }

    if (typeof value === 'string') {
      (safe as Record<string, unknown>)[key] = value;
    } else {
      ignoredKeys.push(key);
    }
  }

  return { overrides: safe, ignoredKeys };
}

export function getPreset(id: string | undefined): BuiltinPreset | undefined {
  if (!id) return undefined;
  return BUILTIN_PRESETS.find((preset) => preset.id === id);
}

export function resolvePromptSettings(input: GenerateFoundryPromptInput = {}): {
  settings: PromptSettings;
  preset?: BuiltinPreset;
  ignoredOverrideKeys: string[];
} {
  const preset = getPreset(input.presetId);
  const sanitized = sanitizePromptOverrides((input.overrides ?? {}) as Record<string, unknown>);
  const settings: PromptSettings = {
    ...DEFAULT_SETTINGS,
    ...(preset?.settings ?? {}),
    ...sanitized.overrides,
  };

  const contextParts = [settings.projectContext, input.projectContext, input.task ? `Requested UI task: ${input.task}` : '']
    .map((part) => cleanText(part ?? ''))
    .filter(Boolean);
  settings.projectContext = contextParts.join(' ');

  return { settings, preset, ignoredOverrideKeys: sanitized.ignoredKeys };
}

export function generateFoundryPrompt(input: GenerateFoundryPromptInput = {}): GeneratedFoundryPrompt {
  const { settings, preset, ignoredOverrideKeys } = resolvePromptSettings(input);
  const outputMode = input.outputMode ?? 'paragraph';
  const result: GeneratedFoundryPrompt = {
    strength: calculatePromptStrength(settings),
    preset: preset ? summarizePreset(preset) : undefined,
    settings,
    ignoredOverrideKeys,
  };

  if (outputMode === 'paragraph' || outputMode === 'both') {
    result.prompt = generatePrompt(settings);
  }
  if (outputMode === 'structured' || outputMode === 'both') {
    result.structuredPrompt = generateStructuredPrompt(settings);
  }

  return result;
}

export function listPresets(input: { query?: string; tags?: string[]; limit?: number } = {}): PresetSearchResult[] {
  const queryTokens = tokenize(input.query ?? '');
  const tagTokens = (input.tags ?? []).flatMap(tokenize);
  const tokens = [...new Set([...queryTokens, ...tagTokens])];
  const limit = Math.min(Math.max(input.limit ?? 20, 1), 100);

  const results = BUILTIN_PRESETS.map((preset) => scorePreset(preset, tokens));
  const filtered = tokens.length > 0 ? results.filter((result) => result.score > 0) : results;

  return filtered.sort((a, b) => b.score - a.score || a.name.localeCompare(b.name)).slice(0, limit);
}

export function recommendPresets(input: { task: string; limit?: number } | string): PresetSearchResult[] {
  const task = typeof input === 'string' ? input : input.task;
  const limit = typeof input === 'string' ? 5 : input.limit ?? 5;
  return listPresets({ query: task, limit });
}

export function listOptions(section?: OptionSection): Record<string, OptionSummary[]> | OptionSummary[] {
  if (section) return OPTION_SECTIONS[section] ?? [];
  return OPTION_SECTIONS;
}

export function listOptionSections(): string[] {
  return Object.keys(OPTION_SECTIONS);
}

function scorePreset(preset: BuiltinPreset, tokens: string[]): PresetSearchResult {
  const values = [
    preset.name,
    preset.description,
    ...preset.tags,
    ...Object.values(preset.settings).map((value) => String(value)),
  ];
  const haystack = values.join(' ').toLowerCase();
  const matched = tokens.filter((token) => haystack.includes(token));
  const tagHits = tokens.filter((token) => preset.tags.some((tag) => tag.toLowerCase().includes(token))).length;
  const nameHits = tokens.filter((token) => preset.name.toLowerCase().includes(token)).length;
  const descriptionHits = tokens.filter((token) => preset.description.toLowerCase().includes(token)).length;
  const score = tokens.length === 0 ? 1 : matched.length + tagHits * 3 + nameHits * 2 + descriptionHits;

  return {
    ...summarizePreset(preset),
    score,
    matched,
  };
}
