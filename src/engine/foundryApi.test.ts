import { describe, expect, it } from 'vitest';
import {
  generateFoundryPrompt,
  listOptionSections,
  listOptions,
  listPresets,
  recommendPresets,
  sanitizePromptOverrides,
} from './foundryApi';
import { calculatePromptStrength, generateBadExamplePrompt } from './strengthMeter';
import { DEFAULT_SETTINGS } from '../config/defaultSettings';
import { BUILTIN_PRESETS } from '../config/builtinPresets';
import type { PromptSettings } from '../types';

describe('option catalog', () => {
  it('exposes every option section with well-formed options', () => {
    const sections = listOptionSections();
    expect(sections).toEqual(
      expect.arrayContaining([
        'appCategories',
        'screenTypes',
        'visualStyles',
        'layoutPatterns',
        'accessibilityPriority',
      ]),
    );
    expect(sections.length).toBeGreaterThan(15);

    for (const section of sections) {
      const options = listOptions(section as never) as Array<{ id: string; label: string }>;
      expect(Array.isArray(options)).toBe(true);
      expect(options.length).toBeGreaterThan(0);
      expect(options[0]).toMatchObject({ id: expect.any(String), label: expect.any(String) });
    }
  });

  it('returns an empty array for an unknown section', () => {
    expect(listOptions('not-a-section' as never)).toEqual([]);
  });
});

describe('presets', () => {
  it('has unique, well-formed presets', () => {
    const ids = BUILTIN_PRESETS.map((preset) => preset.id);
    expect(ids.length).toBeGreaterThan(20);
    expect(new Set(ids).size).toBe(ids.length);

    for (const preset of BUILTIN_PRESETS) {
      expect(preset.id).toBeTruthy();
      expect(preset.name).toBeTruthy();
      expect(preset.description).toBeTruthy();
      expect(Array.isArray(preset.tags)).toBe(true);
    }
  });

  it('searches and ranks presets by relevance', () => {
    const results = listPresets({ query: 'real estate landing', limit: 5 });
    expect(results.length).toBeGreaterThan(0);
    expect(results.length).toBeLessThanOrEqual(5);
    expect(results[0].score).toBeGreaterThan(0);
    expect(results[0].matched.length).toBeGreaterThan(0);

    for (let i = 1; i < results.length; i += 1) {
      expect(results[i - 1].score).toBeGreaterThanOrEqual(results[i].score);
    }
  });

  it('clamps limits and handles an empty query', () => {
    expect(listPresets({ limit: 0 }).length).toBe(1);
    expect(listPresets({ limit: 1000 }).length).toBeLessThanOrEqual(100);
    expect(listPresets().length).toBeLessThanOrEqual(20);
  });

  it('recommends presets from a natural-language task', () => {
    const results = recommendPresets({ task: 'premium landing page conversion', limit: 3 });
    expect(results.length).toBeGreaterThan(0);
    expect(results.length).toBeLessThanOrEqual(3);
  });
});

describe('generateFoundryPrompt', () => {
  it('returns a paragraph prompt and strength by default', () => {
    const result = generateFoundryPrompt({ task: 'a calm productivity dashboard' });
    expect(result.prompt).toBeTypeOf('string');
    expect(result.prompt!.length).toBeGreaterThan(500);
    expect(result.structuredPrompt).toBeUndefined();
    expect(result.strength.score).toBeGreaterThanOrEqual(0);
    expect(result.strength.score).toBeLessThanOrEqual(100);
    expect(result.settings.projectContext).toContain('calm productivity dashboard');
  });

  it('supports structured and both output modes', () => {
    const structured = generateFoundryPrompt({ outputMode: 'structured' });
    expect(structured.prompt).toBeUndefined();
    expect(Array.isArray(structured.structuredPrompt)).toBe(true);
    expect(structured.structuredPrompt!.length).toBeGreaterThan(0);
    expect(structured.structuredPrompt![0]).toMatchObject({
      title: expect.any(String),
      content: expect.any(String),
    });

    const both = generateFoundryPrompt({ outputMode: 'both' });
    expect(both.prompt).toBeTruthy();
    expect(both.structuredPrompt!.length).toBeGreaterThan(0);
  });

  it('applies presets and valid overrides while ignoring unknown keys', () => {
    const result = generateFoundryPrompt({
      presetId: 'miro-infinite-canvas',
      overrides: { visualStyle: 'brutalist', bogus: 'x' } as unknown as Partial<PromptSettings>,
    });
    expect(result.preset?.id).toBe('miro-infinite-canvas');
    expect(result.settings.visualStyle).toBe('brutalist');
    expect(result.ignoredOverrideKeys).toContain('bogus');
  });

  it('sanitizes override value types strictly', () => {
    const { overrides, ignoredKeys } = sanitizePromptOverrides({
      strictAntiSlop: 'yes',
      avoidEmojis: false,
      visualStyle: 42,
    });
    expect(overrides).toEqual({ avoidEmojis: false });
    expect(ignoredKeys).toEqual(expect.arrayContaining(['strictAntiSlop', 'visualStyle']));
  });

  it('handles unknown preset ids gracefully', () => {
    const result = generateFoundryPrompt({ presetId: 'does-not-exist' });
    expect(result.preset).toBeUndefined();
    expect(result.settings).toEqual(expect.objectContaining(DEFAULT_SETTINGS));
  });
});

describe('strength meter', () => {
  it('scores defaults in range with dimensions', () => {
    const result = calculatePromptStrength(DEFAULT_SETTINGS);
    expect(result.score).toBeGreaterThanOrEqual(0);
    expect(result.score).toBeLessThanOrEqual(100);
    expect(['Weak', 'Usable', 'Strong', 'Locked In', 'Painfully Clear']).toContain(result.label);
    expect(result.dimensions.length).toBeGreaterThan(0);
    expect(Array.isArray(result.suggestions)).toBe(true);
  });

  it('generates a bad-example prompt', () => {
    expect(generateBadExamplePrompt(DEFAULT_SETTINGS).length).toBeGreaterThan(20);
  });
});
