import React from 'react';
import { useStore } from '../../store/useStore';
import { VISUAL_STYLES } from '../../config/styleOptions';
import { APP_CATEGORIES } from '../../config/appCategories';
import type { PreviewTemplateId, PreviewStyleVars } from '../../types';
import {
  DashboardTemplate,
  LandingTemplate,
  AdminTableTemplate,
  FormFlowTemplate,
  MobileAppTemplate,
  FinanceDashboardTemplate,
  EcommerceTemplate,
  SocialFeedTemplate,
  ChatAppTemplate,
  DeveloperToolTemplate,
  MediaRailsTemplate,
  GameHudTemplate,
  CanvasMapTemplate,
  EditorialWikiTemplate,
  EducationTemplate,
  BookingTemplate,
  PortfolioGridTemplate,
  RestaurantMenuTemplate,
  RealEstateListingsTemplate,
  ComingSoonTemplate,
  ResumePageTemplate,
  ClassicAdminTemplate,
  MicroblogFeedTemplate,
  DocumentWorkspaceTemplate,
  VideoGridTemplate,
  MusicLibraryTemplate,
  ProductStoryTemplate,
  DrawingGameRoomTemplate,
  RepoCodeTemplate,
  GenericTemplate,
} from './templates';

// ─── Default vars fallback ─────────────────────────────────────────────────

const DEFAULT_VARS: PreviewStyleVars = {
  bg: '#f8f8f6',
  surface: '#ffffff',
  border: '#e2e2dc',
  accent: '#1a56db',
  accentText: '#ffffff',
  text: '#1a1a16',
  muted: '#7a7a72',
  radius: '6px',
  shadow: '0 1px 3px rgba(0,0,0,0.08)',
};

// ─── Template Renderer ────────────────────────────────────────────────────────

function renderTemplate(template: PreviewTemplateId, v: PreviewStyleVars) {
  switch (template) {
    case 'dashboard':
      return <DashboardTemplate v={v} />;
    case 'landing':
      return <LandingTemplate v={v} />;
    case 'admin-table':
      return <AdminTableTemplate v={v} />;
    case 'form-flow':
      return <FormFlowTemplate v={v} />;
    case 'mobile-app':
      return <MobileAppTemplate v={v} />;
    case 'finance-dashboard':
    case 'trading-console':
      return <FinanceDashboardTemplate v={v} />;
    case 'ecommerce':
    case 'checkout':
      return <EcommerceTemplate v={v} />;
    case 'social-feed':
      return <SocialFeedTemplate v={v} />;
    case 'chat-app':
      return <ChatAppTemplate v={v} />;
    case 'developer-tool':
      return <DeveloperToolTemplate v={v} />;
    case 'music-player':
      return <MediaRailsTemplate v={v} />;
    case 'game-hud':
      return <GameHudTemplate v={v} />;
    case 'map-app':
      return <CanvasMapTemplate v={v} />;
    case 'news-editorial':
      return <EditorialWikiTemplate v={v} />;
    case 'education':
      return <EducationTemplate v={v} />;
    case 'booking':
      return <BookingTemplate v={v} />;
    case 'portfolio-grid':
      return <PortfolioGridTemplate v={v} />;
    case 'restaurant-menu':
      return <RestaurantMenuTemplate v={v} />;
    case 'real-estate-listings':
      return <RealEstateListingsTemplate v={v} />;
    case 'coming-soon':
      return <ComingSoonTemplate v={v} />;
    case 'resume-page':
      return <ResumePageTemplate v={v} />;
    case 'classic-admin':
      return <ClassicAdminTemplate v={v} />;
    case 'microblog-feed':
      return <MicroblogFeedTemplate v={v} />;
    case 'document-workspace':
      return <DocumentWorkspaceTemplate v={v} />;
    case 'video-grid':
      return <VideoGridTemplate v={v} />;
    case 'music-library':
      return <MusicLibraryTemplate v={v} />;
    case 'product-story':
      return <ProductStoryTemplate v={v} />;
    case 'drawing-game-room':
      return <DrawingGameRoomTemplate v={v} />;
    case 'repo-code':
      return <RepoCodeTemplate v={v} />;
    case 'healthcare':
      return <BookingTemplate v={v} />;
    case 'robotics-panel':
      return <DeveloperToolTemplate v={v} />;
    default:
      return <GenericTemplate v={v} />;
  }
}

// ─── Preview Mode Label ───────────────────────────────────────────────────────

function WireframeOverlay({ template, v }: { template: PreviewTemplateId; v: PreviewStyleVars }) {
  return (
    <div style={{ position: 'relative', height: '100%' }}>
      {/* Wireframe — just render the template at low opacity to give a structural feel,
          overlaid with a label banner */}
      <div style={{ opacity: 1, height: '100%' }}>
        {renderTemplate(template, v)}
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 8,
          right: 8,
          background: 'rgba(0,0,0,0.55)',
          color: '#fff',
          fontSize: 8,
          fontWeight: 600,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          padding: '2px 6px',
          borderRadius: 3,
          pointerEvents: 'none',
        }}
      >
        Preview
      </div>
    </div>
  );
}

// ─── PreviewPanel ─────────────────────────────────────────────────────────────

export function PreviewPanel() {
  const settings = useStore((s) => s.settings);
  const previewMode = useStore((s) => s.previewMode);
  const setPreviewMode = useStore((s) => s.setPreviewMode);

  // Resolve style vars
  const visualStyleConfig = VISUAL_STYLES.find((s) => s.id === settings.visualStyle);
  const vars: PreviewStyleVars = visualStyleConfig?.previewVars ?? DEFAULT_VARS;

  // Resolve template
  const appCategoryConfig = APP_CATEGORIES.find((c) => c.id === settings.appCategory);
  const template: PreviewTemplateId = appCategoryConfig?.previewTemplate ?? 'generic';

  return (
    <div className="flex flex-col h-full bg-foundry-bg">
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-2.5 border-b border-foundry-border bg-white flex-shrink-0">
        <div className="flex items-center gap-2">
          <h2 className="text-sm font-semibold text-foundry-text">Preview</h2>
          <span className="text-xs text-foundry-muted">
            {appCategoryConfig?.label ?? 'Generic'} · {visualStyleConfig?.label ?? 'Default'}
          </span>
        </div>
        {/* Wireframe/Styled toggle */}
        <div className="flex items-center gap-1 bg-foundry-panel border border-foundry-border rounded-md p-0.5">
          {(['wireframe', 'styled'] as const).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setPreviewMode(mode)}
              className={`px-2 py-1 text-xs font-medium rounded transition-colors capitalize ${
                previewMode === mode
                  ? 'bg-white text-foundry-text shadow-foundry-sm'
                  : 'text-foundry-muted hover:text-foundry-text'
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {/* Preview frame */}
      <div className="flex-1 overflow-hidden p-4">
        <div
          className="w-full h-full rounded-lg overflow-hidden border border-foundry-border shadow-foundry"
          style={{ minHeight: 0 }}
        >
          {previewMode === 'wireframe' ? (
            <WireframeOverlay template={template} v={vars} />
          ) : (
            renderTemplate(template, vars)
          )}
        </div>
      </div>

      {/* Footer info */}
      <div className="px-4 py-2 border-t border-foundry-border flex-shrink-0">
        <p className="text-2xs text-foundry-muted">
          Template: <span className="font-medium text-foundry-textSecondary">{template}</span>
          {' '}· Style vars from: <span className="font-medium text-foundry-textSecondary">{visualStyleConfig?.label ?? 'default'}</span>
        </p>
      </div>
    </div>
  );
}
