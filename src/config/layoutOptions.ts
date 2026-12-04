import type { LayoutPatternConfig, NavigationPatternConfig } from '../types';

export const LAYOUT_PATTERNS: LayoutPatternConfig[] = [
  // ─── Single Column ────────────────────────────────────────────────────────
  {
    id: 'single-column',
    label: 'Single Column',
    group: 'Simple',
    promptFragment: 'Use a single-column layout: all content in one centered column with a maximum width of 640–800px. Content flows vertically. This layout is ideal for articles, forms, settings, and documentation. On mobile it should be edge-to-edge with consistent horizontal padding (16–24px).',
    responsiveBehavior: 'Stays single column at all breakpoints. Max-width constrains on large screens.',
  },
  {
    id: 'two-column',
    label: 'Two Column',
    group: 'Simple',
    promptFragment: 'Use a two-column layout: a primary content area (typically 60–70% width) and a secondary sidebar or info panel (30–40%). On tablet, columns may stack or the sidebar may collapse to a drawer. On mobile, columns always stack vertically with the primary content first.',
    responsiveBehavior: 'Two columns on desktop. Stacks to single column on mobile, sidebar below or hidden behind a toggle.',
  },
  {
    id: 'three-panel',
    label: 'Three Panel Workspace',
    group: 'Workspaces',
    promptFragment: 'Use a three-panel workspace layout: left panel (navigation or configuration, 240–280px), center panel (primary workspace or content, flex-1), and right panel (inspector, output, or detail, 280–320px). All panels should be individually collapsible. On tablet, collapse one side panel to an icon rail or drawer. On mobile, show only the center panel with panel access via bottom tabs or drawer.',
    responsiveBehavior: 'Three panels on desktop. Two panels on tablet (one collapses to icon/rail). One panel on mobile with tab navigation.',
    previewHint: 'three-panel',
  },
  {
    id: 'sidebar-dashboard',
    label: 'Sidebar Dashboard',
    group: 'Workspaces',
    promptFragment: 'Use a sidebar dashboard layout: a fixed left sidebar (240–260px wide) containing navigation, logo, and secondary actions; a top header bar with page title, breadcrumb, and global actions; and a main content area that fills the remaining space. The sidebar should collapse to an icon-only rail on medium viewports and to a hamburger-triggered drawer on mobile.',
    responsiveBehavior: 'Full sidebar on desktop. Icon rail on tablet. Hamburger drawer on mobile.',
    previewHint: 'sidebar-dashboard',
  },
  {
    id: 'top-nav-marketing',
    label: 'Top Navigation (Marketing)',
    group: 'Marketing',
    promptFragment: 'Use a top navigation marketing layout: sticky top navbar with logo, nav links, and CTA; full-width page sections below. No sidebar. Content sections may be full-width or constrained to a max-width centered column. On mobile, the nav collapses to a hamburger menu and sections stack vertically.',
    responsiveBehavior: 'Sticky top nav on all breakpoints. Hamburger menu on mobile.',
  },
  {
    id: 'split-hero',
    label: 'Split Hero',
    group: 'Marketing',
    promptFragment: 'Use a split hero layout: the hero section divides the viewport into two halves — left side with headline, subheadline, and CTA; right side with product image, screenshot, or illustration. On tablet, the split may tighten to 60/40. On mobile, the image moves below the text and the layout becomes single column.',
    responsiveBehavior: '50/50 or 60/40 split on desktop. Image below text on mobile.',
  },
  // ─── Content Grids ────────────────────────────────────────────────────────
  {
    id: 'card-grid',
    label: 'Card Grid',
    group: 'Content Grids',
    promptFragment: 'Use a card grid layout: cards arranged in a responsive grid (typically 3–4 columns on desktop, 2 on tablet, 1 on mobile). Cards must have consistent height within a row if possible. Grid gap must be consistent (16–24px). Filter/sort controls appear above the grid. Empty state and loading skeleton states must match the grid dimensions.',
    responsiveBehavior: '3–4 columns on desktop. 2 columns on tablet. 1 column on mobile.',
  },
  {
    id: 'masonry-grid',
    label: 'Masonry Grid',
    group: 'Content Grids',
    promptFragment: 'Use a masonry grid layout: variable-height cards arranged in columns (typically 3 on desktop, 2 on tablet, 1 on mobile). Items fill vertically in each column. Use JavaScript masonry or CSS columns. Loading more items must be smooth — no layout shift for already-rendered items. This layout is appropriate for media-heavy content (images, cards with variable text).',
    responsiveBehavior: '3 columns on desktop. 2 columns on tablet. 1 column on mobile.',
  },
  // ─── App Layouts ──────────────────────────────────────────────────────────
  {
    id: 'master-detail',
    label: 'Master Detail',
    group: 'App Layouts',
    promptFragment: 'Use a master-detail layout: a list panel on the left (typically 320–380px) and a detail panel on the right (flex-1). The selected list item should have a clear selected state. Empty detail state (no item selected) must be explicitly designed — not an empty white box. On mobile, the list and detail are separate screens with back navigation between them.',
    responsiveBehavior: 'Side-by-side on desktop. Two-screen flow (list → detail with back nav) on mobile.',
    previewHint: 'master-detail',
  },
  {
    id: 'kanban-board',
    label: 'Kanban Board',
    group: 'App Layouts',
    promptFragment: 'Use a kanban board layout: horizontal scrolling columns, each column with a header (title + count), a card list, and an add-card button at the bottom. Column width is fixed (280–320px). The board scrolls horizontally when columns overflow the viewport. On mobile, one column is visible at a time with swipe navigation or a column selector at the top.',
    responsiveBehavior: 'Horizontal scrolling columns on desktop/tablet. Single column view with column switcher on mobile.',
  },
  {
    id: 'calendar-grid',
    label: 'Calendar Grid',
    group: 'App Layouts',
    promptFragment: 'Use a calendar grid layout: month view shows a 7-column date grid with event chips in each cell; week view shows time slots as rows and days as columns; day view shows a vertical time timeline. View switcher and date navigation must be in the header. On mobile, default to week or agenda view.',
    responsiveBehavior: 'Month/week/day view on desktop. Week or agenda view on mobile.',
  },
  {
    id: 'map-side-panel',
    label: 'Map With Side Panel',
    group: 'App Layouts',
    promptFragment: 'Use a map with side panel layout: the map fills the main area, a side panel sits on the left or right (320–380px wide) for filters, search results, or selected item detail. The side panel can be collapsed to give the map more space. On mobile, the side panel becomes a bottom sheet that can be dragged up to reveal more content.',
    responsiveBehavior: 'Side panel on desktop. Bottom sheet on mobile.',
  },
  {
    id: 'chat-layout',
    label: 'Chat Layout',
    group: 'App Layouts',
    promptFragment: 'Use a chat layout: a conversation list on the left (280–320px), the active conversation in the center (flex-1), and optionally an info/details panel on the right (260–300px). The composer is anchored to the bottom of the message area. On mobile, conversation list and active chat are separate screens.',
    responsiveBehavior: 'Three-column on desktop. Two-column (list + chat) on tablet. Two screens (list and chat) on mobile.',
  },
  {
    id: 'media-player',
    label: 'Media Player Layout',
    group: 'App Layouts',
    promptFragment: 'Use a media player layout: a persistent playback bar anchored at the bottom of the viewport; a browse/library area taking the remaining space above; and an optional now-playing expanded view that slides up or occupies the full screen. The playback bar must be visible at all times across all pages of the app.',
    responsiveBehavior: 'Persistent bottom playback bar on all breakpoints. Library area adjusts to remaining space.',
  },
  // ─── Forms & Flows ────────────────────────────────────────────────────────
  {
    id: 'wizard-flow',
    label: 'Wizard / Multi-Step Flow',
    group: 'Forms & Flows',
    promptFragment: 'Use a wizard/multi-step flow layout: a progress indicator at the top (step 1 of N, or labeled steps), a single-task content area in the center, and back/next controls at the bottom. The layout is constrained (max 600–700px centered) to keep focus on the task. On mobile, the progress indicator may simplify to a step counter (e.g., "Step 2 of 4").',
    responsiveBehavior: 'Centered constrained form on all breakpoints. Progress simplifies on mobile.',
  },
  {
    id: 'form-card',
    label: 'Form Card Layout',
    group: 'Forms & Flows',
    promptFragment: 'Use a form card layout: form fields grouped into labeled card sections. Each card covers one topic or task (e.g., "Personal Information", "Billing Address"). Cards may have optional subtitles. The primary form action button is at the bottom or in a sticky footer bar. On mobile, cards stack vertically and fill the screen width.',
    responsiveBehavior: 'Card-based form sections on desktop. Full-width stacked cards on mobile.',
  },
  // ─── Command ─────────────────────────────────────────────────────────────
  {
    id: 'command-center',
    label: 'Command Center',
    group: 'Specialized',
    promptFragment: 'Use a command center layout: a high-information-density grid of panels, each panel displaying a specific data type (telemetry, status, chart, log, etc.). Panels may be fixed or user-arrangeable. Each panel has a header with title and optional controls. This layout works for monitoring dashboards, robotics panels, and control rooms. On mobile, panels stack vertically and the layout becomes more linear.',
    responsiveBehavior: 'Panel grid on desktop. Vertically stacked panels on mobile.',
    previewHint: 'command-center',
  },
  {
    id: 'mobile-tab',
    label: 'Mobile Tab Layout',
    group: 'Mobile',
    promptFragment: 'Use a mobile tab layout: bottom tab navigation with 3–5 tabs (icon + label), full-screen content area above. Each tab maintains its own scroll state. The bottom tab bar is persistent across all primary screens. This layout should be mobile-first but can adapt to a sidebar navigation on tablet and desktop.',
    responsiveBehavior: 'Bottom tabs on mobile. Sidebar navigation on desktop.',
  },
  {
    id: 'desktop-app-shell',
    label: 'Desktop App Shell',
    group: 'Specialized',
    promptFragment: 'Use a desktop app shell layout: a menu bar or title bar at the top, a toolbar row below, a left sidebar for navigation and hierarchy, a main workspace taking the remaining space, and optionally a status bar at the bottom. This layout is appropriate for native-feeling web applications (editors, IDEs, design tools). It does not need to be mobile-responsive but should handle window resizing gracefully.',
    responsiveBehavior: 'Desktop-first. Sidebar may collapse on narrow windows.',
  },
  {
    id: 'feed-layout',
    label: 'Feed Layout',
    group: 'Content Grids',
    promptFragment: 'Use a feed layout: a primary single column of post/content cards, optionally with a sidebar (280–320px) for discovery, trending, or recommendations. The feed scrolls infinitely or loads more on demand. On mobile, the sidebar collapses and the feed becomes full-width. Feed filters and sort controls appear at the top of the feed column.',
    responsiveBehavior: 'Feed + sidebar on desktop. Full-width feed on mobile.',
  },
  // ─── Iconic Web Layouts ───────────────────────────────────────────────────
  {
    id: 'search-first-home',
    label: 'Search-First Home',
    group: 'Iconic Web',
    promptFragment: 'Use a search-first home layout: a large centered search/input surface is the hero and primary action. Secondary links, categories, or recent items are visually quiet below. Header chrome is minimal. Search suggestions and empty query state must be designed explicitly. On mobile, search remains the first visible element and fills most of the width.',
    responsiveBehavior: 'Centered search on desktop. Full-width prominent search on mobile.',
  },
  {
    id: 'watch-page',
    label: 'Video Watch Page',
    group: 'Iconic Web',
    promptFragment: 'Use a video watch page layout: primary media player on the left/top, metadata and creator row below, comments below the player, and recommendation rail on the right. On smaller widths, recommendations move below the player and comments. Theatre and fullscreen modes must be considered.',
    responsiveBehavior: 'Player + right rail on desktop. Player first, recommendations/comments below on mobile.',
  },
  {
    id: 'vertical-swipe-feed',
    label: 'Vertical Swipe Feed',
    group: 'Iconic Web',
    promptFragment: 'Use a vertical swipe feed layout: one full-screen item at a time, media fills the viewport, interaction rail sits in a safe zone, caption/metadata sits near the bottom, and comments open as a sheet. Avoid traditional scrolling lists. Primary navigation is swipe up/down.',
    responsiveBehavior: 'Mobile-first fullscreen layout. Desktop can show centered phone-width feed with side context.',
  },
  {
    id: 'wiki-article-layout',
    label: 'Wiki Article Layout',
    group: 'Iconic Web',
    promptFragment: 'Use a wiki article layout: left table of contents or nav, central article column optimized for long-form reading, right infobox or metadata panel, citations and related links below. On mobile, the table of contents collapses to a sticky dropdown and infobox appears near the top after the introduction.',
    responsiveBehavior: 'Three reading columns on desktop. Collapsed TOC and inline infobox on mobile.',
  },
  {
    id: 'marketplace-search-results',
    label: 'Marketplace Search Results',
    group: 'Iconic Web',
    promptFragment: 'Use a marketplace search results layout: sticky search/filter header, filter sidebar or drawer, result grid/list, optional map panel, sort controls, and clear sponsored/organic distinction. Result cards must support comparison by price, rating, availability, and distance or delivery time.',
    responsiveBehavior: 'Filters sidebar on desktop. Filter bottom sheet/drawer on mobile. Optional map/list toggle.',
  },
  // ─── Canvas & Editors ─────────────────────────────────────────────────────
  {
    id: 'infinite-canvas-layout',
    label: 'Infinite Canvas',
    group: 'Canvas & Editors',
    promptFragment: 'Use an infinite canvas layout: the canvas fills the viewport, navigation is pan/zoom, controls are floating and contextual, and side panels are optional inspectors rather than primary navigation. Include zoom controls, minimap, selection toolbar, and empty-canvas onboarding.',
    responsiveBehavior: 'Desktop-first canvas. Mobile uses simplified pan/zoom and bottom sheets for inspectors.',
  },
  {
    id: 'editor-inspector',
    label: 'Editor + Inspector',
    group: 'Canvas & Editors',
    promptFragment: 'Use an editor + inspector layout: left sidebar for files/layers/assets, center workspace/editor/canvas, right inspector for selected object properties, top toolbar for global actions, and bottom status bar if useful. Selection state must connect the center canvas to inspector values.',
    responsiveBehavior: 'Three panels on desktop. Inspector becomes drawer on tablet/mobile.',
  },
  {
    id: 'bento-command-grid',
    label: 'Bento Command Grid',
    group: 'Canvas & Editors',
    promptFragment: 'Use a bento command grid layout: asymmetrical but disciplined cards of varied sizes, each card has one job, and the grid communicates product capability through spatial hierarchy. Avoid random card sizes; each size must correspond to importance or interactivity.',
    responsiveBehavior: 'Asymmetric bento on desktop. Ordered stacked cards on mobile.',
  },
  // ─── Service & Field Layouts ──────────────────────────────────────────────
  {
    id: 'dispatch-map-board',
    label: 'Dispatch Map Board',
    group: 'Service & Field',
    promptFragment: 'Use a dispatch map board layout: map canvas takes the largest area, dispatch queue and selected job details sit in side panels, exception alerts are pinned, and reassignment/route actions are one click away. Dense status and timing information should remain readable.',
    responsiveBehavior: 'Map + side panels on desktop. Map + bottom sheet on mobile/tablet.',
  },
  {
    id: 'pos-touch-grid',
    label: 'POS Touch Grid',
    group: 'Service & Field',
    promptFragment: 'Use a POS touch grid layout: large category tabs, large item buttons, order ticket panel, modifier panel, and persistent payment/submit action. Optimize for speed, touch accuracy, and error prevention rather than visual elegance.',
    responsiveBehavior: 'Large split touch grid on tablet/desktop. Stacked order/tile views on narrow screens.',
  },
  // ─── Classic Website Templates ────────────────────────────────────────────
  {
    id: 'one-page-section-stack',
    label: 'One-Page Section Stack',
    group: 'Classic Website Templates',
    promptFragment: 'Use a classic one-page section stack: top nav with anchor links, full hero, alternating content sections, feature/service blocks, proof/testimonials, contact/CTA section, and footer. Each section has one purpose. On mobile, sections stack with tighter vertical rhythm and anchor nav collapses.',
    responsiveBehavior: 'Full-width stacked sections at all sizes. Anchor nav/hamburger on mobile.',
  },
  {
    id: 'hero-slider',
    label: 'Full-Screen Hero Slider',
    group: 'Classic Website Templates',
    promptFragment: 'Use a full-screen hero slider layout: large background image/video slides, centered headline/CTA, visible slide controls, pause/play support, and readable overlay treatment. Slider content must remain accessible and not trap keyboard focus. Include non-JS fallback content.',
    responsiveBehavior: 'Full-bleed on desktop. Single hero image or swipeable slides on mobile.',
  },
  {
    id: 'half-slider-layout',
    label: 'Half Slider Marketing',
    group: 'Classic Website Templates',
    promptFragment: 'Use a half-slider layout: the top hero occupies roughly half the viewport with image/slide background, followed by stacked marketing sections below. Good for classic Bootstrap-style business, restaurant, and hotel templates. Keep slide text high contrast.',
    responsiveBehavior: 'Half viewport hero on desktop. Shorter static hero on mobile.',
  },
  {
    id: 'portfolio-thumbnail-grid',
    label: 'Portfolio Thumbnail Grid',
    group: 'Classic Website Templates',
    promptFragment: 'Use a portfolio thumbnail grid layout: responsive thumbnail cards, category filters above, optional masonry/3-column mode, hover/focus overlays with project title/category, and clear project detail links. Images must not distort.',
    responsiveBehavior: '3 columns desktop, 2 tablet, 1 mobile. Optional masonry if content demands it.',
  },
  {
    id: 'restaurant-menu-sections',
    label: 'Restaurant Menu Sections',
    group: 'Classic Website Templates',
    promptFragment: 'Use restaurant menu sections: hero with reservation/order CTA, category anchors, menu item rows/cards with name/description/price/dietary labels, featured dish cards, hours/location block, and reviews. Mobile users need menu, hours, and directions immediately.',
    responsiveBehavior: 'Two-column menu sections on desktop. Single-column category sections on mobile.',
  },
  {
    id: 'classic-listing-grid',
    label: 'Classic Listing Grid',
    group: 'Classic Website Templates',
    promptFragment: 'Use a classic listing grid: filter/search strip, result count/sort controls, responsive listing cards, optional featured listing band, and contact/lead CTA. Cards must compare key attributes consistently.',
    responsiveBehavior: '3-column grid desktop, 2 tablet, 1 mobile with filter drawer.',
  },
  {
    id: 'coming-soon-centerpiece',
    label: 'Coming Soon Centerpiece',
    group: 'Classic Website Templates',
    promptFragment: 'Use a coming-soon centerpiece layout: vertically centered headline, small explanation, countdown/timeframe, email capture, notify CTA, and social links. Background can be image/gradient/video but must preserve contrast. No complex navigation.',
    responsiveBehavior: 'Centered card/hero on all breakpoints. Full-width email field on mobile.',
  },
  {
    id: 'resume-timeline-layout',
    label: 'Resume Timeline',
    group: 'Classic Website Templates',
    promptFragment: 'Use a resume timeline layout: profile/identity header, sticky or side contact summary, vertical experience timeline, skills matrix, projects, education/certifications, and download/contact actions. It should scan like a resume and feel like a personal website.',
    responsiveBehavior: 'Two-column resume on desktop. Single-column timeline on mobile.',
  },
  {
    id: 'bootstrap-admin-shell',
    label: 'Classic Bootstrap Admin Shell',
    group: 'Classic Website Templates',
    promptFragment: 'Use a classic Bootstrap admin shell: fixed/collapsible sidebar, top navbar, dashboard cards, chart panels, tables, alerts, breadcrumbs, and footer/status area. Dense but familiar. Responsive sidebar collapse is required.',
    responsiveBehavior: 'Sidebar + topbar desktop. Collapsible drawer/sidebar on tablet/mobile.',
  },
  // ─── Clone-Inspired Patterns ──────────────────────────────────────────────
  {
    id: 'immersive-scroll-story',
    label: 'Immersive Scroll Story',
    group: 'Clone-Inspired Patterns',
    promptFragment: 'Use an immersive scroll-story layout: full-viewport sections, sticky media or product canvas, large sparse copy blocks, timed reveal moments, and a clear CTA path. Motion must be progressive enhancement, not required for reading. Include prefers-reduced-motion fallback and avoid scroll-jacking.',
    responsiveBehavior: 'Viewport-sized sections on desktop. Stacked narrative cards with reduced motion on mobile.',
  },
  {
    id: 'product-story-sections',
    label: 'Product Story Sections',
    group: 'Clone-Inspired Patterns',
    promptFragment: 'Use a product story layout: hero product reveal, benefit sections, spec/feature panels, comparison/proof, gallery/media sequence, and conversion CTA. Section order should tell a coherent narrative from desire to proof to action.',
    responsiveBehavior: 'Full-bleed media + text sections desktop. Linear stacked story on mobile.',
  },
  {
    id: 'microblog-three-column',
    label: 'Microblog Three Column',
    group: 'Clone-Inspired Patterns',
    promptFragment: 'Use a microblog three-column layout: left nav rail/sidebar, centered feed/composer column, and right discovery/trends/profile rail. The feed column is the stable anchor. On mobile, nav becomes bottom tabs and discovery is removed or moved to search/explore.',
    responsiveBehavior: 'Three columns desktop. Feed + compact nav tablet. Bottom tabs + feed only mobile.',
  },
  {
    id: 'document-workspace-layout',
    label: 'Document Workspace',
    group: 'Clone-Inspired Patterns',
    promptFragment: 'Use a document workspace layout: left page tree/sidebar, centered document canvas with readable max width, top breadcrumb/search/actions, optional right comments/backlinks panel. Editor blocks need visible hover/selection states without cluttering the page.',
    responsiveBehavior: 'Sidebar + centered document desktop. Sidebar drawer and full-width document on mobile.',
  },
  {
    id: 'video-home-watch-grid',
    label: 'Video Home Grid',
    group: 'Clone-Inspired Patterns',
    promptFragment: 'Use a video home grid layout: top search bar, optional left nav, category chips, responsive video card grid, metadata rows, duration/progress badges, and explicit loading skeletons. Card aspect ratios must remain consistent.',
    responsiveBehavior: 'Sidebar + 3/4-column grid desktop. 2-column tablet. 1-column mobile.',
  },
  {
    id: 'drawing-game-room',
    label: 'Drawing Game Room',
    group: 'Clone-Inspired Patterns',
    promptFragment: 'Use a drawing game room layout: large central canvas, top round/timer/status bar, left or bottom drawing tools, right chat/guess panel, and player/score list. Canvas must be the largest element. Chat must not cover the drawing area.',
    responsiveBehavior: 'Canvas + right chat desktop. Canvas first, tools bottom, chat drawer on mobile.',
  },
  {
    id: 'repo-code-layout',
    label: 'Repository Code Layout',
    group: 'Clone-Inspired Patterns',
    promptFragment: 'Use a repository code layout: repo header, tab navigation, branch/action bar, file list, README/content panel, side metadata if needed, and code block styling. Active tabs and file states must be clear, with horizontal overflow handled gracefully.',
    responsiveBehavior: 'Full repo layout desktop. Tabs and file list stack on mobile with readable code overflow.',
  },
  {
    id: 'custom',
    label: 'Custom Layout',
    group: 'Custom',
    promptFragment: 'Use the layout described in the project context. Define panel widths, responsive behavior, and navigation placement based on the project requirements.',
    responsiveBehavior: 'Defined by project context.',
  },
];

export const LAYOUT_GROUPS = [
  'Simple',
  'Workspaces',
  'Marketing',
  'Content Grids',
  'App Layouts',
  'Forms & Flows',
  'Mobile',
  'Specialized',
  'Iconic Web',
  'Canvas & Editors',
  'Service & Field',
  'Classic Website Templates',
  'Clone-Inspired Patterns',
  'Custom',
];

// ─── Navigation Patterns ──────────────────────────────────────────────────────

export const NAVIGATION_PATTERNS: NavigationPatternConfig[] = [
  {
    id: 'none',
    label: 'No Navigation',
    promptFragment: 'This screen has no navigation — it is a focused, standalone view (modal, landing page, or dedicated flow). Do not add navigation elements.',
  },
  {
    id: 'top-nav',
    label: 'Top Nav Bar',
    promptFragment: 'Use a top navigation bar: logo on the left, nav links in the center or right, CTA and user account on the far right. On mobile, collapse nav links to a hamburger menu. Keep nav items to 5 or fewer. Current page must be indicated.',
  },
  {
    id: 'sidebar-nav',
    label: 'Sidebar Navigation',
    promptFragment: 'Use a sidebar navigation: fixed left sidebar with nav groups, icons + labels, active state highlight. Group related navigation items under labeled sections. Sidebar can be collapsible. On mobile, sidebar becomes a drawer triggered by a hamburger button.',
  },
  {
    id: 'collapsible-sidebar',
    label: 'Collapsible Sidebar',
    promptFragment: 'Use a collapsible sidebar: expands to show icon + label, collapses to icon-only rail. Collapse trigger should be a clear toggle button. Tooltips must appear on hover in collapsed state. The content area adjusts width when the sidebar collapses.',
  },
  {
    id: 'bottom-tabs',
    label: 'Bottom Mobile Tabs',
    promptFragment: 'Use bottom tab navigation: 3–5 tabs with icon + label, fixed to the bottom of the viewport. Active tab has a clear selected state. Tab labels must always be visible (do not hide them on small screens). Touch targets for each tab must be at least 44px.',
  },
  {
    id: 'breadcrumbs',
    label: 'Breadcrumbs',
    promptFragment: 'Use breadcrumb navigation as a secondary wayfinding element. Show the path from root to current page. The current page is the last item and is not a link. Breadcrumbs truncate on mobile (show only parent and current, with ellipsis for deeper paths).',
  },
  {
    id: 'stepper',
    label: 'Stepper / Progress Nav',
    promptFragment: 'Use a stepper navigation for multi-step flows: shows all steps, highlights the current step, marks completed steps. Clicking completed steps navigates back if data is preserved. Do not allow navigating forward past the current step without completing it.',
  },
  {
    id: 'command-palette',
    label: 'Command Palette',
    promptFragment: 'Use a command palette as the primary navigation aid: accessible via Cmd+K or Ctrl+K, searchable list of actions and navigation targets, supports keyboard-only interaction. Secondary navigation may still exist, but the command palette should surface everything discoverable.',
  },
  {
    id: 'contextual-tabs',
    label: 'Contextual Tabs',
    promptFragment: 'Use contextual tabs within a page section: horizontal tab strip (not top-level nav), tab content panel below. Active tab has a clear indicator (underline or background). Tabs scroll horizontally on mobile when they overflow. Maximum 6–7 tabs before considering a dropdown overflow.',
  },
  {
    id: 'dashboard-rail',
    label: 'Dashboard Icon Rail',
    promptFragment: 'Use an icon-only nav rail on the left: icons only, no labels, tooltips on hover. Active icon has a highlighted state. This pattern suits dense desktop applications where horizontal space matters. Must always have tooltip labels for accessibility.',
  },
  {
    id: 'wizard-nav',
    label: 'Wizard Navigation',
    promptFragment: 'Use wizard step navigation: displayed as a horizontal or vertical step list. Current step is highlighted. Completed steps show a checkmark. Future steps are dimmed but visible. Back navigation must preserve form data.',
  },
  {
    id: 'floating-toolbar',
    label: 'Floating Toolbar',
    promptFragment: 'Use a floating toolbar for contextual in-canvas actions: appears when content is selected or a context requires inline controls. The toolbar should not obscure the primary content it is controlling. It should dismiss when the context is cleared.',
  },
  {
    id: 'mega-menu',
    label: 'Mega Menu',
    promptFragment: 'Use a mega menu for broad product/category navigation: grouped columns with clear headings, limited featured links, optional visual thumbnails, and keyboard-accessible open/close behavior. On mobile, convert to an accordion drawer rather than hover-only menus.',
  },
  {
    id: 'global-search-first',
    label: 'Global Search First',
    promptFragment: 'Use global search as the primary navigation model: the search input is prominent, supports suggestions, recent queries, keyboard navigation, and result grouping. Secondary nav exists but is visually quieter. Empty, loading, and no-result search states must be designed.',
  },
  {
    id: 'algorithmic-feed-nav',
    label: 'Algorithmic Feed Nav',
    promptFragment: 'Use algorithmic feed navigation: primary navigation is feed tabs or content modes (For You, Following, Latest) paired with gesture or infinite-scroll behavior. Active mode must be obvious. Users need a clear path back to chronological or followed content when relevant.',
  },
  {
    id: 'table-of-contents',
    label: 'Table of Contents',
    promptFragment: 'Use a table-of-contents navigation pattern for long-form content: section anchors, active section highlight while scrolling, deep links, and mobile collapse to a sticky dropdown. TOC labels must match visible headings exactly.',
  },
  {
    id: 'spatial-canvas-controls',
    label: 'Spatial Canvas Controls',
    promptFragment: 'Use spatial canvas controls: pan/zoom controls, minimap, contextual object toolbar, selection breadcrumbs, and keyboard shortcuts. Navigation is spatial rather than page-based. Controls must not cover important canvas content.',
  },
  {
    id: 'gamepad-radial-menu',
    label: 'Gamepad / Radial Menu',
    promptFragment: 'Use a gamepad-friendly radial or focus-ring navigation model: large directional targets, clear focused state, controller hints, and no hover-only interactions. Actions should be reachable with a small number of directional inputs.',
  },
  {
    id: 'custom',
    label: 'Custom Navigation',
    promptFragment: 'Define the navigation pattern based on the project context and app category requirements.',
  },
];

export function getLayoutPattern(id: string): LayoutPatternConfig | undefined {
  return LAYOUT_PATTERNS.find((l) => l.id === id);
}

export function getNavigationPattern(id: string): NavigationPatternConfig | undefined {
  return NAVIGATION_PATTERNS.find((n) => n.id === id);
}
