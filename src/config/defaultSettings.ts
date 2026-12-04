import type { PromptSettings } from '../types';

export const DEFAULT_SETTINGS: PromptSettings = {
  // Project Context
  projectContext: '',
  // App & Screen
  appCategory: 'saas-dashboard',
  screenType: 'dashboard-home',
  // Goals & Scope
  userGoal: 'get-work-done',
  designGoal: 'visual-hierarchy',
  redesignScope: 'strict-refinement',
  uxComplexity: 'standard-app',
  // Visual Direction
  visualStyle: 'restrained-modern',
  industryTone: 'none',
  brandPersonality: 'none',
  // Layout & Navigation
  layoutPattern: 'sidebar-dashboard',
  navigationPattern: 'sidebar-nav',
  // Content & Density
  contentDensity: 'balanced-dashboard',
  mobilePriority: 'responsive-equal',
  // Color & Typography
  colorDirection: 'neutral-one-accent',
  typographyDirection: 'simple-4-tier',
  // Components
  componentStyle: 'border-first-minimal',
  cardStyle: '',
  buttonStyle: '',
  formStyle: '',
  // Data & States
  dataDisplayStyle: 'metric-cards',
  tableListStyle: '',
  chartStyle: '',
  emptyStateStyle: '',
  loadingStateStyle: '',
  errorStateStyle: '',
  // Motion & Accessibility
  motionLevel: 'subtle-utility',
  accessibilityPriority: 'strong',
  // Implementation
  implementationStrictness: 'preserve-behavior-allow-layout',
  agentBehavior: 'inspect-first',
  outputFormat: 'paragraph',
  // Preserve toggles
  noFullRebuild: true,
  requireDesignBrief: true,
  preserveBehavior: true,
  preserveRoutes: false,
  preserveAPIcalls: false,
  preserveStateManagement: false,
  preserveAuth: false,
  preserveCopyText: false,
  preserveComponentNames: false,
  noNewDependencies: true,
  noRouteChanges: false,
  noAPIchanges: false,
  noStateManagementChanges: false,
  strictAntiSlop: true,
  // Avoid checkboxes
  avoidGradients: true,
  avoidEmojis: true,
  avoidGlassmorphism: false,
  avoidExcessiveShadows: false,
  avoidGenericDashboard: true,
  avoidOverAnimation: true,
  avoidLowContrast: true,
  avoidBrokenMobile: false,
  // Custom avoid
  thingsToAvoid: '',
};
