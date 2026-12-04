// ─── Core Config Types ────────────────────────────────────────────────────────

export interface AppCategoryConfig {
  id: string;
  label: string;
  group: string;
  previewTemplate: PreviewTemplateId;
  promptProfile: {
    focus: string[];
    components: string[];
    avoid: string[];
    density: 'spacious' | 'balanced' | 'compact' | 'dense';
    trustSignals: boolean;
    dataHeavy: boolean;
    mediaHeavy: boolean;
    accessibilityNote?: string;
    colorNote?: string;
    motionNote?: string;
  };
  promptFragment: string;
}

export interface ScreenTypeConfig {
  id: string;
  label: string;
  group: string;
  promptFragment: string;
  componentFocus: string[];
  conversionNotes?: string;
  responsiveNote?: string;
}

export interface VisualStyleConfig {
  id: string;
  label: string;
  group: string;
  description: string;
  promptFragment: string;
  warningNote?: string;
  previewVars: PreviewStyleVars;
}

export interface IndustryToneConfig {
  id: string;
  label: string;
  promptFragment: string;
}

export interface BrandPersonalityConfig {
  id: string;
  label: string;
  promptFragment: string;
}

export interface LayoutPatternConfig {
  id: string;
  label: string;
  group: string;
  promptFragment: string;
  responsiveBehavior: string;
  previewHint?: string;
}

export interface NavigationPatternConfig {
  id: string;
  label: string;
  promptFragment: string;
}

export interface DropdownOption {
  id: string;
  label: string;
  promptFragment: string;
  group?: string;
  warningNote?: string;
}

export interface BuiltinPreset {
  id: string;
  name: string;
  description: string;
  tags: string[];
  settings: Partial<PromptSettings>;
}

// ─── Preview Types ────────────────────────────────────────────────────────────

export type PreviewTemplateId =
  | 'dashboard'
  | 'landing'
  | 'admin-table'
  | 'form-flow'
  | 'mobile-app'
  | 'news-editorial'
  | 'music-player'
  | 'ecommerce'
  | 'checkout'
  | 'finance-dashboard'
  | 'trading-console'
  | 'social-feed'
  | 'chat-app'
  | 'map-app'
  | 'game-hud'
  | 'developer-tool'
  | 'robotics-panel'
  | 'education'
  | 'healthcare'
  | 'booking'
  | 'portfolio-grid'
  | 'restaurant-menu'
  | 'real-estate-listings'
  | 'coming-soon'
  | 'resume-page'
  | 'classic-admin'
  | 'microblog-feed'
  | 'document-workspace'
  | 'drawing-game-room'
  | 'product-story'
  | 'repo-code'
  | 'video-grid'
  | 'music-library'
  | 'generic';

export interface PreviewStyleVars {
  bg: string;
  surface: string;
  border: string;
  accent: string;
  accentText: string;
  text: string;
  muted: string;
  radius: string;
  shadow: string;
}

// ─── Prompt Settings ──────────────────────────────────────────────────────────

export interface PromptSettings {
  // Project Context
  projectContext: string;
  // App & Screen
  appCategory: string;
  screenType: string;
  // Goals & Scope
  userGoal: string;
  designGoal: string;
  redesignScope: string;
  uxComplexity: string;
  // Visual Direction
  visualStyle: string;
  industryTone: string;
  brandPersonality: string;
  // Layout & Navigation
  layoutPattern: string;
  navigationPattern: string;
  // Content & Density
  contentDensity: string;
  mobilePriority: string;
  // Color & Typography
  colorDirection: string;
  typographyDirection: string;
  // Components
  componentStyle: string;
  cardStyle: string;
  buttonStyle: string;
  formStyle: string;
  // Data & States
  dataDisplayStyle: string;
  tableListStyle: string;
  chartStyle: string;
  emptyStateStyle: string;
  loadingStateStyle: string;
  errorStateStyle: string;
  // Motion & Accessibility
  motionLevel: string;
  accessibilityPriority: string;
  // Implementation
  implementationStrictness: string;
  agentBehavior: string;
  outputFormat: string;
  // Preserve toggles
  noFullRebuild: boolean;
  requireDesignBrief: boolean;
  preserveBehavior: boolean;
  preserveRoutes: boolean;
  preserveAPIcalls: boolean;
  preserveStateManagement: boolean;
  preserveAuth: boolean;
  preserveCopyText: boolean;
  preserveComponentNames: boolean;
  noNewDependencies: boolean;
  noRouteChanges: boolean;
  noAPIchanges: boolean;
  noStateManagementChanges: boolean;
  strictAntiSlop: boolean;
  // Avoid checkboxes
  avoidGradients: boolean;
  avoidEmojis: boolean;
  avoidGlassmorphism: boolean;
  avoidExcessiveShadows: boolean;
  avoidGenericDashboard: boolean;
  avoidOverAnimation: boolean;
  avoidLowContrast: boolean;
  avoidBrokenMobile: boolean;
  // Custom avoid text
  thingsToAvoid: string;
}

// ─── App State ────────────────────────────────────────────────────────────────

export interface SavedPreset {
  id: string;
  name: string;
  createdAt: number;
  settings: Partial<PromptSettings>;
  promptSnapshot?: string;
}

export interface AppState {
  settings: PromptSettings;
  savedPresets: SavedPreset[];
  outputMode: 'paragraph' | 'structured';
  previewMode: 'wireframe' | 'styled';
  collapsedSections: Record<string, boolean>;
  activeTab: 'configure' | 'preview' | 'prompt';

  // Actions
  updateSetting: <K extends keyof PromptSettings>(key: K, value: PromptSettings[K]) => void;
  updateSettings: (settings: Partial<PromptSettings>) => void;
  resetSettings: () => void;
  setOutputMode: (mode: 'paragraph' | 'structured') => void;
  setPreviewMode: (mode: 'wireframe' | 'styled') => void;
  toggleSection: (id: string) => void;
  setActiveTab: (tab: 'configure' | 'preview' | 'prompt') => void;
  savePreset: (name: string) => void;
  loadPreset: (id: string) => void;
  deletePreset: (id: string) => void;
  exportPresets: () => string;
  importPresets: (json: string) => { success: boolean; message: string };
  applyBuiltinPreset: (preset: BuiltinPreset) => void;
}

// ─── Prompt Generation ────────────────────────────────────────────────────────

export interface PromptStrengthResult {
  score: number; // 0-100
  label: 'Weak' | 'Usable' | 'Strong' | 'Locked In' | 'Painfully Clear';
  suggestions: string[];
  dimensions: Array<{ name: string; passed: boolean }>;
}
