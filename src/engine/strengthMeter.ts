import type { PromptSettings, PromptStrengthResult } from '../types';

interface Dimension {
  name: string;
  check: (s: PromptSettings) => boolean;
  suggestion: string;
  weight: number;
}

const DIMENSIONS: Dimension[] = [
  {
    name: 'App Category',
    check: (s) => !!s.appCategory && s.appCategory !== 'custom',
    suggestion: 'Choose a specific app category to unlock category-aware prompt language.',
    weight: 10,
  },
  {
    name: 'Screen Type',
    check: (s) => !!s.screenType && s.screenType !== 'custom',
    suggestion: 'Choose a specific screen type to focus the prompt on one surface.',
    weight: 8,
  },
  {
    name: 'Design Goal',
    check: (s) => !!s.designGoal && s.designGoal !== 'custom',
    suggestion: 'Set a design goal so the agent knows what to optimize for.',
    weight: 9,
  },
  {
    name: 'Redesign Scope',
    check: (s) => !!s.redesignScope && s.redesignScope !== 'custom',
    suggestion: 'Define the redesign scope to prevent unwanted wholesale rewrites.',
    weight: 8,
  },
  {
    name: 'Visual Style',
    check: (s) => !!s.visualStyle && s.visualStyle !== 'custom',
    suggestion: 'Pick a visual style to lock in the aesthetic direction.',
    weight: 7,
  },
  {
    name: 'Layout Pattern',
    check: (s) => !!s.layoutPattern && s.layoutPattern !== 'custom',
    suggestion: 'Select a layout pattern so the agent knows the structural framework.',
    weight: 7,
  },
  {
    name: 'Color Direction',
    check: (s) => !!s.colorDirection && s.colorDirection !== 'custom',
    suggestion: 'Set a color direction to prevent random palette choices.',
    weight: 6,
  },
  {
    name: 'Typography Direction',
    check: (s) => !!s.typographyDirection && s.typographyDirection !== 'custom',
    suggestion: 'Set a typography direction to establish a clear type scale.',
    weight: 6,
  },
  {
    name: 'Component Style',
    check: (s) => !!s.componentStyle && s.componentStyle !== 'custom',
    suggestion: 'Choose a component style to define how cards, buttons, and inputs should look.',
    weight: 5,
  },
  {
    name: 'Content Density',
    check: (s) => !!s.contentDensity && s.contentDensity !== 'custom',
    suggestion: 'Set content density to control spacing and information hierarchy.',
    weight: 5,
  },
  {
    name: 'Accessibility Priority',
    check: (s) => !!s.accessibilityPriority && s.accessibilityPriority !== 'custom',
    suggestion: 'Set an accessibility priority to prevent contrast and focus issues.',
    weight: 6,
  },
  {
    name: 'Mobile Priority',
    check: (s) => !!s.mobilePriority && s.mobilePriority !== 'custom',
    suggestion: 'Define mobile priority so the agent knows how to handle responsive behavior.',
    weight: 5,
  },
  {
    name: 'Implementation Strictness',
    check: (s) =>
      !!s.implementationStrictness &&
      s.implementationStrictness !== 'custom' &&
      (s.noFullRebuild ||
        s.preserveBehavior ||
        s.preserveRoutes ||
        s.strictAntiSlop ||
        s.noNewDependencies),
    suggestion: 'Enable at least one implementation constraint (no full rebuild, preserve behavior, strict anti-slop) to lock down what the agent can change.',
    weight: 8,
  },
  {
    name: 'Agent Behavior',
    check: (s) => !!s.agentBehavior && s.agentBehavior !== 'custom',
    suggestion: 'Set agent behavior to tell the AI how to approach the task (inspect first, design brief, etc.).',
    weight: 5,
  },
  {
    name: 'Avoid Rules',
    check: (s) =>
      s.avoidGradients ||
      s.avoidEmojis ||
      s.avoidGenericDashboard ||
      s.avoidLowContrast ||
      s.strictAntiSlop ||
      (s.thingsToAvoid?.trim().length ?? 0) > 10,
    suggestion: 'Add at least one avoid rule to prevent common AI UI mistakes.',
    weight: 6,
  },
  {
    name: 'Project Context',
    check: (s) => (s.projectContext?.trim().length ?? 0) >= 20,
    suggestion: 'Add project context (20+ characters) to ground the prompt in your specific product.',
    weight: 5,
  },
];

const TOTAL_WEIGHT = DIMENSIONS.reduce((sum, d) => sum + d.weight, 0);

export function calculatePromptStrength(settings: PromptSettings): PromptStrengthResult {
  const results = DIMENSIONS.map((d) => ({
    name: d.name,
    passed: d.check(settings),
    weight: d.weight,
    suggestion: d.suggestion,
  }));

  const earned = results.filter((r) => r.passed).reduce((sum, r) => sum + r.weight, 0);
  const score = Math.round((earned / TOTAL_WEIGHT) * 100);

  const suggestions = results
    .filter((r) => !r.passed)
    .sort((a, b) => b.weight - a.weight)
    .slice(0, 4)
    .map((r) => r.suggestion);

  let label: PromptStrengthResult['label'];
  if (score < 30) label = 'Weak';
  else if (score < 50) label = 'Usable';
  else if (score < 70) label = 'Strong';
  else if (score < 88) label = 'Locked In';
  else label = 'Painfully Clear';

  return {
    score,
    label,
    suggestions,
    dimensions: results.map((r) => ({ name: r.name, passed: r.passed })),
  };
}

export const SCORE_COLORS: Record<PromptStrengthResult['label'], string> = {
  Weak: '#dc2626',
  Usable: '#d97706',
  Strong: '#2563eb',
  'Locked In': '#059669',
  'Painfully Clear': '#7c3aed',
};

export const SCORE_BG: Record<PromptStrengthResult['label'], string> = {
  Weak: '#fef2f2',
  Usable: '#fffbeb',
  Strong: '#eff6ff',
  'Locked In': '#ecfdf5',
  'Painfully Clear': '#f5f3ff',
};

export function generateBadExamplePrompt(settings: PromptSettings): string {
  const appCategory = settings.appCategory
    ? settings.appCategory.replace(/-/g, ' ')
    : 'app';
  const goal = settings.designGoal
    ? settings.designGoal.replace(/-/g, ' ')
    : 'better';

  const vague = [
    `Make the ${appCategory} look more modern and premium.`,
    `Can you make it look better? It feels kind of generic.`,
    `Update the UI to be more polished and professional.`,
    `Make it look cleaner. Add some nice gradients and make it pop.`,
    `Fix the UI — it doesn't look great. Make it more ${goal}.`,
  ];

  // Pick based on appCategory hash for determinism
  const idx =
    (settings.appCategory?.length ?? 0 + (settings.designGoal?.length ?? 0)) % vague.length;
  return vague[idx];
}
