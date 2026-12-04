import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { AppState, SavedPreset } from '../types';
import type { BuiltinPreset } from '../types';
import { generatePrompt } from '../engine/promptEngine';
import { BUILTIN_PRESETS } from '../config/builtinPresets';
import { DEFAULT_SETTINGS } from '../config/defaultSettings';

export { DEFAULT_SETTINGS };

// ─── Store ────────────────────────────────────────────────────────────────────

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      settings: DEFAULT_SETTINGS,
      savedPresets: [],
      outputMode: 'paragraph',
      previewMode: 'wireframe',
      collapsedSections: {},
      activeTab: 'configure',

      // ── Setting updates ────────────────────────────────────────────────────
      updateSetting: (key, value) => {
        set((state) => ({
          settings: { ...state.settings, [key]: value },
        }));
      },

      updateSettings: (newSettings) => {
        set((state) => ({
          settings: { ...state.settings, ...newSettings },
        }));
      },

      resetSettings: () => {
        set({ settings: DEFAULT_SETTINGS });
      },

      // ── UI state ───────────────────────────────────────────────────────────
      setOutputMode: (mode) => set({ outputMode: mode }),
      setPreviewMode: (mode) => set({ previewMode: mode }),
      setActiveTab: (tab) => set({ activeTab: tab }),

      toggleSection: (id) => {
        set((state) => ({
          collapsedSections: {
            ...state.collapsedSections,
            [id]: !state.collapsedSections[id],
          },
        }));
      },

      // ── Preset management ──────────────────────────────────────────────────
      savePreset: (name: string) => {
        const { settings } = get();
        const prompt = generatePrompt(settings);
        const preset: SavedPreset = {
          id: uuidv4(),
          name: name.trim() || 'Untitled Preset',
          createdAt: Date.now(),
          settings: { ...settings },
          promptSnapshot: prompt,
        };
        set((state) => ({
          savedPresets: [...state.savedPresets, preset],
        }));
      },

      loadPreset: (id: string) => {
        const { savedPresets } = get();
        const preset = savedPresets.find((p) => p.id === id);
        if (!preset) return;
        set({
          settings: { ...DEFAULT_SETTINGS, ...preset.settings },
        });
      },

      deletePreset: (id: string) => {
        set((state) => ({
          savedPresets: state.savedPresets.filter((p) => p.id !== id),
        }));
      },

      exportPresets: () => {
        const { savedPresets } = get();
        return JSON.stringify(
          { version: 1, exportedAt: new Date().toISOString(), presets: savedPresets },
          null,
          2,
        );
      },

      importPresets: (json: string) => {
        try {
          const parsed = JSON.parse(json);
          if (!parsed || !Array.isArray(parsed.presets)) {
            return { success: false, message: 'Invalid format: expected { presets: [...] }' };
          }
          const valid = parsed.presets.filter(
            (p: unknown) =>
              typeof p === 'object' &&
              p !== null &&
              'id' in p &&
              'name' in p &&
              'settings' in p,
          );
          if (valid.length === 0) {
            return { success: false, message: 'No valid presets found in file.' };
          }
          set((state) => {
            const existingIds = new Set(state.savedPresets.map((p) => p.id));
            const incoming = (valid as SavedPreset[]).map((p) => ({
              ...p,
              id: existingIds.has(p.id) ? uuidv4() : p.id,
            }));
            return { savedPresets: [...state.savedPresets, ...incoming] };
          });
          return { success: true, message: `Imported ${valid.length} preset(s).` };
        } catch {
          return { success: false, message: 'Could not parse JSON file.' };
        }
      },

      applyBuiltinPreset: (preset: BuiltinPreset) => {
        set({
          settings: { ...DEFAULT_SETTINGS, ...preset.settings },
        });
      },
    }),
    {
      name: 'ui-prompt-foundry-v1',
      partialize: (state) => ({
        settings: state.settings,
        savedPresets: state.savedPresets,
        outputMode: state.outputMode,
        previewMode: state.previewMode,
        collapsedSections: state.collapsedSections,
      }),
    },
  ),
);

// ─── Convenience hooks ────────────────────────────────────────────────────────

export const useSettings = () => useStore((s) => s.settings);
export const useBuiltinPresets = () => BUILTIN_PRESETS;
