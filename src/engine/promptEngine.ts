import type { PromptSettings } from '../types';
import { getAppCategory } from '../config/appCategories';
import { getScreenType } from '../config/screenTypes';
import { getVisualStyle, getIndustryTone, getBrandPersonality } from '../config/styleOptions';
import { getLayoutPattern, getNavigationPattern } from '../config/layoutOptions';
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
} from '../config/controlOptions';

function findFragment(
  options: { id: string; promptFragment: string }[],
  id: string,
): string {
  return options.find((o) => o.id === id)?.promptFragment ?? '';
}

function clean(s: string): string {
  return s.replace(/\s+/g, ' ').trim();
}

function sentence(s: string): string {
  const t = clean(s);
  if (!t) return '';
  return t.endsWith('.') || t.endsWith('!') ? t : t + '.';
}

function sentenceList(items: (string | null | undefined | false)[]): string {
  return items
    .filter(Boolean)
    .map((item) => sentence(item as string))
    .join(' ');
}

// ─── Preserve / Constraint Sentences ─────────────────────────────────────────

function buildConstraintBlock(s: PromptSettings): string {
  const constraints: string[] = [];

  if (s.noFullRebuild) {
    constraints.push('This is NOT a full rebuild — do not replace entire screens, do not restructure working functionality, and do not rewrite code that is not directly related to the stated design goal.');
  }
  if (s.requireDesignBrief) {
    constraints.push('Before writing any code, produce a written design brief: describe the screen purpose, primary user action, secondary actions, component hierarchy, empty/loading/error state plan, and responsive strategy. Only proceed after confirming the brief.');
  }
  if (s.preserveBehavior) {
    constraints.push('Preserve all existing behavior: routes, navigation, data flow, authentication, state management, and all user-facing features must work identically after this change.');
  }
  if (s.preserveRoutes) {
    constraints.push('Do not change any routes or URL structure.');
  }
  if (s.preserveAPIcalls) {
    constraints.push('Do not change any API calls, endpoints, request shapes, or response handling.');
  }
  if (s.preserveStateManagement) {
    constraints.push('Do not change any state management logic, store structure, or data models.');
  }
  if (s.preserveAuth) {
    constraints.push('Do not touch authentication, authorization, session management, or permission logic.');
  }
  if (s.preserveCopyText) {
    constraints.push('Do not change UI copy text unless it is directly required by the design goal.');
  }
  if (s.preserveComponentNames) {
    constraints.push('Do not rename components, files, or functions.');
  }
  if (s.noNewDependencies) {
    constraints.push('Do not introduce any new dependencies or libraries.');
  }
  if (s.noRouteChanges) {
    constraints.push('No route changes of any kind.');
  }
  if (s.noAPIchanges) {
    constraints.push('No API changes of any kind.');
  }
  if (s.noStateManagementChanges) {
    constraints.push('No changes to state management architecture.');
  }

  if (constraints.length === 0) return '';
  return 'Implementation constraints: ' + constraints.join(' ') + '.';
}

// ─── Avoid Block ──────────────────────────────────────────────────────────────

function buildAvoidBlock(s: PromptSettings): string {
  const avoid: string[] = [];

  if (s.strictAntiSlop) {
    avoid.push(
      'Do not use any of the following AI-generated UI clichés: purple-to-blue gradient hero sections, random metric cards that have no meaningful connection to the app\'s purpose, oversized decorative icons that communicate nothing, SVG blob backgrounds or decorative wave dividers, excessive rounded corners applied uniformly to everything, generic SaaS dashboard grid layouts applied to non-dashboard screens, emojis used as UI icons or in navigation labels, inconsistent spacing values that do not follow a scale, muted gray text that fails the 4.5:1 contrast requirement, wholesale rewrites of functionality that was not in the design goal, and animations that play for decoration with no functional purpose.',
    );
  }
  if (s.avoidGradients) {
    avoid.push('Do not use gradients on backgrounds, cards, or buttons. Flat colors only, except for charts and data visualizations where gradients serve a data purpose.');
  }
  if (s.avoidEmojis) {
    avoid.push('Do not use emojis anywhere in the UI — not in navigation, headings, cards, or copy. Use proper icons from the existing icon system if visual indicators are needed.');
  }
  if (s.avoidGlassmorphism) {
    avoid.push('Do not use glassmorphism effects (backdrop-filter blur, translucent panels). Use opaque surfaces with borders instead.');
  }
  if (s.avoidExcessiveShadows) {
    avoid.push('Do not use large or dramatic box shadows. If shadows are used, limit to 2–4px blur at 8–10% opacity. Prefer borders over shadows to define regions.');
  }
  if (s.avoidGenericDashboard) {
    avoid.push('Do not default to a generic multi-column metric card dashboard aesthetic unless the app type explicitly calls for it. Apply design decisions that are specific to the stated app category and screen type.');
  }
  if (s.avoidOverAnimation) {
    avoid.push('Do not add animations for decoration. No entrance animations, hover float effects, ambient motion, or novelty transitions. Motion only serves state changes and feedback.');
  }
  if (s.avoidLowContrast) {
    avoid.push('Do not use light gray text on white backgrounds, muted colors for important labels, or any text-on-background combination that falls below 4.5:1 contrast ratio. All text must be readable.');
  }
  if (s.avoidBrokenMobile) {
    avoid.push('Do not leave any content cut off, overflowing, or inaccessible on mobile viewports. Every screen must be tested at 375px width.');
  }
  if (s.thingsToAvoid && s.thingsToAvoid.trim()) {
    avoid.push('Additionally avoid: ' + s.thingsToAvoid.trim() + '.');
  }

  if (avoid.length === 0) return '';
  return avoid.join(' ');
}

// ─── Prompt Anatomy ───────────────────────────────────────────────────────────

function buildPromptAnatomyBlock(s: PromptSettings): string {
  return sentenceList([
    'Write the response in a teachable order: first define the screen purpose, primary action, secondary actions, and the content hierarchy before styling details',
    'Name the token system explicitly: semantic color roles for accent, primary and secondary surfaces, text, border, focus, and status; a disciplined type scale; a spacing rhythm; and a radius approach that stays consistent across components',
    'Specify the concrete UI patterns needed for this screen instead of broad taste words: identify the shell, navigation, forms, tables, charts, empty states, overlays, and status surfaces that belong here',
    s.mobilePriority !== 'desktop-first'
      ? 'State how the layout adapts across mobile, tablet, and desktop, including safe-area-aware placement, navigation changes, minimum 44px touch targets where touch is primary, and which content stays visible first on small screens'
      : 'State how the desktop layout resizes gracefully, what collapses first, and how secondary content recedes without breaking the primary task',
    'Keep implementation guidance specific enough that an engineer can build from it without guessing, but avoid copying named products, templates, or libraries',
  ]);
}

// ─── State Guidance ───────────────────────────────────────────────────────────

function buildStateGuidanceBlock(): string {
  return sentenceList([
    'All interactive elements must have the following states implemented and visually distinct: hover, focus-visible with a visible keyboard focus ring, active/pressed, disabled, loading, empty, error, and success or confirmation where the action warrants feedback',
    'Loading feedback must match the wait time: acknowledge the action immediately, use local spinners for short waits, use skeletons that preserve the final layout footprint when geometry is predictable, and use labeled progress or step status for longer or measurable waits',
    'Status messaging must explain what is happening and what the user can do next; do not rely on color alone, and keep cancel, retry, undo, or continue-context actions visible when the flow allows recovery',
    'Empty states must be recoverable task surfaces with a clear title, concise explanation, and next action rather than a blank area',
    'Do not hide critical instructions in placeholders or tooltips; labels and essential guidance must remain visible',
  ]);
}

function buildDataDisplayGuidanceBlock(dataDisplayStyle: string): string {
  switch (dataDisplayStyle) {
    case 'metric-cards':
      return sentenceList([
        'For metric cards, require a clear label, the time range or comparison basis, tabular numeric alignment where values compare side by side, and a delta or trend treatment that explains whether change is good, bad, or neutral without relying on color alone',
        'Do not invent decorative KPI cards with no operational purpose; each card must support a real monitoring or decision task and keep loading placeholders the same size as the final cards',
      ]);
    case 'tables':
      return sentenceList([
        'For tables, specify which columns are sortable, filterable, pinnable, or hideable, define row-level actions and selection behavior explicitly, and require distinct empty, no-result, loading, and error states',
        'State the mobile or tablet degradation plan clearly: horizontal scroll with preserved key columns, row expansion, or a card/list fallback, with destructive actions kept safe and discoverable',
      ]);
    case 'charts':
      return sentenceList([
        'For charts, define semantic chart token roles for primary series, comparison series, grid, tooltip, and threshold or status colors so the palette remains accessible and reusable across themes',
        'Require readable axes, legends, and tooltips, name the fallback summary or table for small screens or dense datasets, and ensure empty, loading, and error states preserve the chart container footprint',
      ]);
    case 'status-panels':
      return sentenceList([
        'For status panels, pair every health state with text labels, timestamps, and severity-aware escalation copy so operational meaning survives without color perception',
        'State how incident history, retry or refresh actions, and long-running checks report progress without hiding the current service state',
      ]);
    default:
      return '';
  }
}

function buildWorkflowGuidanceBlock(screenTypeId: string, layoutPatternId: string, navigationPatternId: string): string {
  const isWizardFlow =
    screenTypeId === 'multi-step-wizard' ||
    layoutPatternId === 'wizard-flow' ||
    navigationPatternId === 'wizard-nav';

  if (!isWizardFlow) return '';

  return sentenceList([
    'For multistep flows, keep the current step, total step count, and what happens next visible at all times, with one primary task per step and step labels that remain understandable out of context',
    'Require back navigation that preserves entered data, save or resume behavior when the flow is long or interruptible, and descriptive next, back, cancel, and review actions instead of generic button copy',
  ]);
}

function buildFormGuidanceBlock(screenTypeId: string): string {
  const formHeavyScreens = new Set([
    'login-page',
    'signup-page',
    'submission-form',
    'service-booking-flow',
    'enterprise-auth-page',
  ]);

  if (screenTypeId !== 'settings-page' && !formHeavyScreens.has(screenTypeId)) {
    return '';
  }

  return sentenceList([
    'For form-heavy screens, keep labels persistent and adjacent to their fields, place helper text where it prevents mistakes, preserve entered values after validation failures, and never rely on placeholder text as the only instruction',
    'Use a logical single-column progression unless fields are short and tightly related, mark required versus optional inputs consistently, and state when validation appears so users are not surprised by errors on blur, submit, or typing',
    screenTypeId === 'login-page' || screenTypeId === 'signup-page' || screenTypeId === 'enterprise-auth-page'
      ? 'For authentication flows, keep security or verification guidance visible without impersonating third-party brands, explain password or code requirements inline, and make retry, resend, recovery, and alternate sign-in paths easy to find'
      : null,
    screenTypeId === 'service-booking-flow'
      ? 'For booking flows, make timezone handling, availability changes, price or policy confirmation, and reschedule or cancel consequences explicit before commitment'
      : null,
    screenTypeId === 'settings-page'
      ? 'For settings forms, keep current values visible, choose either autosave or explicit save per setting group, and isolate destructive changes from routine preferences with severity-appropriate confirmation'
      : null,
  ]);
}

function buildDateTimeGuidanceBlock(screenTypeId: string, layoutPatternId: string): string {
  const dateHeavyFlow =
    screenTypeId === 'calendar-view' ||
    screenTypeId === 'service-booking-flow' ||
    layoutPatternId === 'calendar-grid';

  if (!dateHeavyFlow) return '';

  return sentenceList([
    'For date and time flows, state whether the user is choosing a single date, a range, or a date-plus-time combination, and keep the current selection, unavailable slots, and timezone context visible before confirmation',
    'Specify whether users can type values, pick from a calendar, or do both; if both exist, make the relationship clear and keep mobile behavior predictable with touch-friendly cells and non-overlapping popovers or sheets',
  ]);
}

function buildSelectionGuidanceBlock(screenTypeId: string): string {
  const searchableSelectionScreens = new Set([
    'search-home',
    'search-results',
    'product-grid-listing',
    'report-builder',
    'settings-page',
    'submission-form',
    'service-booking-flow',
    'admin-queue',
  ]);

  if (!searchableSelectionScreens.has(screenTypeId)) {
    return '';
  }

  return sentenceList([
    'When users choose from long or unfamiliar option sets, prefer a searchable selection pattern over an oversized native dropdown and keep the current value, clear action, and field label visible at all times',
    'Require grouped results or recent suggestions when they reduce scanning effort, define empty and no-result behavior explicitly, and let touch-first layouts turn popovers into drawers or sheets when that improves reach and readability',
  ]);
}

// ─── QA Block ─────────────────────────────────────────────────────────────────

function buildQABlock(s: PromptSettings): string {
  const steps = sentenceList([
    'Verify that all stated design goals were achieved and are visible in the output',
    s.preserveBehavior ? 'Verify that no functionality was changed, broken, or removed' : null,
    'Confirm the visual hierarchy is obvious at a glance: primary, secondary, and tertiary information should be distinguishable without reading every word',
    'Confirm all interactive states are handled with the required loading, empty, error, success, and focus behavior',
    'Confirm the token decisions are semantic and reusable: accent, surface tiers, text, border, focus, and status roles stay coherent across the screen and across light or dark contexts if both exist',
    'Check forms and flows for recovery: visible labels, preserved input on validation errors, severity-appropriate confirmations for destructive actions, and visible undo or retry paths where appropriate',
    s.mobilePriority !== 'desktop-first'
      ? 'Confirm the layout works at 375px mobile, 768px tablet, and 1280px desktop, including safe areas, touch-target sizing, navigation changes, and no hidden essential content'
      : 'Confirm the layout works at 1280px and handles window resizing gracefully without breaking hierarchy or discoverability',
    s.accessibilityPriority !== 'standard' ? 'Run a contrast check and confirm no text-on-background combination falls below 4.5:1, with no state communicated by color alone' : null,
    'Perform an originality check: do not ship a derivative clone of a named product, template, or component gallery; call out the specific design decisions that make the result fit this product and task',
    'Report what files changed, what visual decisions were made, what was explicitly preserved, and what tradeoffs or risks remain',
  ]);

  return 'After completing all changes, perform a final UI QA pass: ' + steps;
}

// ─── Core Prompt Assembly ─────────────────────────────────────────────────────

export function generatePrompt(settings: PromptSettings): string {
  const s = settings;

  const category = getAppCategory(s.appCategory);
  const screenType = getScreenType(s.screenType);
  const visualStyle = getVisualStyle(s.visualStyle);
  const industryTone = getIndustryTone(s.industryTone);
  const brandPersonality = getBrandPersonality(s.brandPersonality);
  const layoutPattern = getLayoutPattern(s.layoutPattern);
  const navPattern = getNavigationPattern(s.navigationPattern);

  const designGoalFrag = findFragment(DESIGN_GOALS, s.designGoal);
  const scopeFrag = findFragment(REDESIGN_SCOPES, s.redesignScope);
  const complexityFrag = findFragment(UX_COMPLEXITY_OPTIONS, s.uxComplexity);
  const densityFrag = findFragment(CONTENT_DENSITY_OPTIONS, s.contentDensity);
  const colorFrag = findFragment(COLOR_DIRECTION_OPTIONS, s.colorDirection);
  const typographyFrag = findFragment(TYPOGRAPHY_DIRECTION_OPTIONS, s.typographyDirection);
  const componentFrag = findFragment(COMPONENT_STYLE_OPTIONS, s.componentStyle);
  const motionFrag = findFragment(MOTION_LEVEL_OPTIONS, s.motionLevel);
  const accessibilityFrag = findFragment(ACCESSIBILITY_PRIORITY_OPTIONS, s.accessibilityPriority);
  const strictnessFrag = findFragment(IMPLEMENTATION_STRICTNESS_OPTIONS, s.implementationStrictness);
  const agentFrag = findFragment(AGENT_BEHAVIOR_OPTIONS, s.agentBehavior);
  const dataDisplayFrag = findFragment(DATA_DISPLAY_STYLES, s.dataDisplayStyle);
  const mobileFrag = findFragment(MOBILE_PRIORITY_OPTIONS, s.mobilePriority);
  const userGoalFrag = findFragment(USER_GOALS, s.userGoal);

  const parts: string[] = [];

  // ── 1. Opening: scope + agent behavior ──────────────────────────────────────
  if (scopeFrag) parts.push(sentence(scopeFrag));
  if (agentFrag) parts.push(sentence(agentFrag));

  // ── 2. Project context ───────────────────────────────────────────────────────
  if (s.projectContext && s.projectContext.trim()) {
    parts.push('Project context: ' + sentence(s.projectContext.trim()));
  }

  // ── 2b. Prompt anatomy ───────────────────────────────────────────────────────
  parts.push(buildPromptAnatomyBlock(s));

  // ── 3. App category ──────────────────────────────────────────────────────────
  if (category) {
    parts.push(sentence(category.promptFragment));
    if (category.promptProfile.accessibilityNote) {
      parts.push(sentence(category.promptProfile.accessibilityNote));
    }
    if (category.promptProfile.colorNote) {
      parts.push(sentence(category.promptProfile.colorNote));
    }
  }

  // ── 4. Screen type ───────────────────────────────────────────────────────────
  if (screenType) {
    parts.push(sentence(screenType.promptFragment));
    if (screenType.conversionNotes) {
      parts.push(sentence(screenType.conversionNotes));
    }
  }

  // ── 5. User goal ─────────────────────────────────────────────────────────────
  if (userGoalFrag) parts.push(sentence(userGoalFrag));

  // ── 6. Design goal ───────────────────────────────────────────────────────────
  if (designGoalFrag) parts.push(sentence(designGoalFrag));

  // ── 7. Visual style ──────────────────────────────────────────────────────────
  if (visualStyle) {
    parts.push(sentence(visualStyle.promptFragment));
    if (visualStyle.warningNote) {
      parts.push(sentence(visualStyle.warningNote));
    }
  }

  // ── 8. Industry tone + brand personality ────────────────────────────────────
  if (industryTone && industryTone.promptFragment) {
    parts.push(sentence(industryTone.promptFragment));
  }
  if (brandPersonality && brandPersonality.promptFragment) {
    parts.push(sentence(brandPersonality.promptFragment));
  }

  // ── 9. Layout + navigation ───────────────────────────────────────────────────
  if (layoutPattern) {
    parts.push(sentence(layoutPattern.promptFragment));
    if (layoutPattern.responsiveBehavior) {
      parts.push(sentence('Responsive behavior: ' + layoutPattern.responsiveBehavior));
    }
  }
  if (navPattern && navPattern.promptFragment) {
    parts.push(sentence(navPattern.promptFragment));
  }

  // ── 10. Content density + mobile ────────────────────────────────────────────
  if (densityFrag) parts.push(sentence(densityFrag));
  if (mobileFrag) parts.push(sentence(mobileFrag));

  // ── 11. Color + typography ───────────────────────────────────────────────────
  if (colorFrag) parts.push(sentence(colorFrag));
  if (typographyFrag) parts.push(sentence(typographyFrag));

  // ── 12. Components ───────────────────────────────────────────────────────────
  if (componentFrag) parts.push(sentence(componentFrag));
  if (complexityFrag) parts.push(sentence(complexityFrag));

  // ── 13. Data display ─────────────────────────────────────────────────────────
  if (dataDisplayFrag) parts.push(sentence(dataDisplayFrag));
  const dataDisplayGuidanceBlock = buildDataDisplayGuidanceBlock(s.dataDisplayStyle);
  if (dataDisplayGuidanceBlock) parts.push(dataDisplayGuidanceBlock);
  const workflowGuidanceBlock = buildWorkflowGuidanceBlock(
    s.screenType,
    s.layoutPattern,
    s.navigationPattern,
  );
  if (workflowGuidanceBlock) parts.push(workflowGuidanceBlock);
  const formGuidanceBlock = buildFormGuidanceBlock(s.screenType);
  if (formGuidanceBlock) parts.push(formGuidanceBlock);
  const dateTimeGuidanceBlock = buildDateTimeGuidanceBlock(s.screenType, s.layoutPattern);
  if (dateTimeGuidanceBlock) parts.push(dateTimeGuidanceBlock);
  const selectionGuidanceBlock = buildSelectionGuidanceBlock(s.screenType);
  if (selectionGuidanceBlock) parts.push(selectionGuidanceBlock);

  // ── 14. States (always required) ────────────────────────────────────────────
  parts.push(buildStateGuidanceBlock());

  // ── 15. Motion ───────────────────────────────────────────────────────────────
  if (motionFrag) parts.push(sentence(motionFrag));

  // ── 16. Accessibility ────────────────────────────────────────────────────────
  if (accessibilityFrag) parts.push(sentence(accessibilityFrag));

  // ── 17. Implementation strictness ───────────────────────────────────────────
  if (strictnessFrag) parts.push(sentence(strictnessFrag));

  // ── 18. Preserve / constraints ───────────────────────────────────────────────
  const constraintBlock = buildConstraintBlock(s);
  if (constraintBlock) parts.push(constraintBlock);

  // ── 19. Avoid ────────────────────────────────────────────────────────────────
  const avoidBlock = buildAvoidBlock(s);
  if (avoidBlock) parts.push(avoidBlock);

  // ── 20. QA ───────────────────────────────────────────────────────────────────
  parts.push(buildQABlock(s));

  // ── Assemble ──────────────────────────────────────────────────────────────────
  const full = parts
    .filter(Boolean)
    .join(' ')
    .replace(/\s{2,}/g, ' ')
    .trim();

  return full;
}

// ─── Structured Mode Output ────────────────────────────────────────────────────

export interface StructuredSection {
  title: string;
  content: string;
}

export function generateStructuredPrompt(settings: PromptSettings): StructuredSection[] {
  const s = settings;

  const category = getAppCategory(s.appCategory);
  const screenType = getScreenType(s.screenType);
  const visualStyle = getVisualStyle(s.visualStyle);
  const industryTone = getIndustryTone(s.industryTone);
  const brandPersonality = getBrandPersonality(s.brandPersonality);
  const layoutPattern = getLayoutPattern(s.layoutPattern);
  const navPattern = getNavigationPattern(s.navigationPattern);

  const designGoalFrag = findFragment(DESIGN_GOALS, s.designGoal);
  const scopeFrag = findFragment(REDESIGN_SCOPES, s.redesignScope);
  const densityFrag = findFragment(CONTENT_DENSITY_OPTIONS, s.contentDensity);
  const colorFrag = findFragment(COLOR_DIRECTION_OPTIONS, s.colorDirection);
  const typographyFrag = findFragment(TYPOGRAPHY_DIRECTION_OPTIONS, s.typographyDirection);
  const componentFrag = findFragment(COMPONENT_STYLE_OPTIONS, s.componentStyle);
  const motionFrag = findFragment(MOTION_LEVEL_OPTIONS, s.motionLevel);
  const accessibilityFrag = findFragment(ACCESSIBILITY_PRIORITY_OPTIONS, s.accessibilityPriority);
  const agentFrag = findFragment(AGENT_BEHAVIOR_OPTIONS, s.agentBehavior);
  const mobileFrag = findFragment(MOBILE_PRIORITY_OPTIONS, s.mobilePriority);
  const userGoalFrag = findFragment(USER_GOALS, s.userGoal);

  const sections: StructuredSection[] = [];

  const addSection = (title: string, parts: (string | undefined | null | false)[]) => {
    const content = parts
      .filter(Boolean)
      .map((p) => sentence(p as string))
      .join(' ');
    if (content.trim()) {
      sections.push({ title, content });
    }
  };

  addSection('Scope & Agent Behavior', [scopeFrag, agentFrag]);

  if (s.projectContext?.trim()) {
    sections.push({ title: 'Project Context', content: sentence(s.projectContext.trim()) });
  }

  sections.push({ title: 'Prompt Anatomy', content: buildPromptAnatomyBlock(s) });

  addSection('App Category & Screen', [
    category?.promptFragment,
    category?.promptProfile.accessibilityNote,
    category?.promptProfile.colorNote,
    screenType?.promptFragment,
    screenType?.conversionNotes,
    userGoalFrag,
  ]);

  addSection('Design Goal', [designGoalFrag]);

  addSection('Visual Direction', [
    visualStyle?.promptFragment,
    visualStyle?.warningNote,
    industryTone?.promptFragment,
    brandPersonality?.promptFragment,
  ]);

  addSection('Layout & Navigation', [
    layoutPattern?.promptFragment,
    layoutPattern?.responsiveBehavior ? 'Responsive behavior: ' + layoutPattern.responsiveBehavior : null,
    navPattern?.promptFragment,
    mobileFrag,
  ]);

  addSection('Color & Typography', [colorFrag, typographyFrag]);

  addSection('Components & Density', [
    componentFrag,
    densityFrag,
    findFragment(UX_COMPLEXITY_OPTIONS, s.uxComplexity),
    findFragment(DATA_DISPLAY_STYLES, s.dataDisplayStyle),
  ]);

  const dataDisplayGuidanceBlock = buildDataDisplayGuidanceBlock(s.dataDisplayStyle);
  if (dataDisplayGuidanceBlock) {
    sections.push({ title: 'Data Display Details', content: dataDisplayGuidanceBlock });
  }

  const workflowGuidanceBlock = buildWorkflowGuidanceBlock(
    s.screenType,
    s.layoutPattern,
    s.navigationPattern,
  );
  if (workflowGuidanceBlock) {
    sections.push({ title: 'Workflow Details', content: workflowGuidanceBlock });
  }

  const formGuidanceBlock = buildFormGuidanceBlock(s.screenType);
  if (formGuidanceBlock) {
    sections.push({ title: 'Form Details', content: formGuidanceBlock });
  }

  const dateTimeGuidanceBlock = buildDateTimeGuidanceBlock(s.screenType, s.layoutPattern);
  if (dateTimeGuidanceBlock) {
    sections.push({ title: 'Date & Time Details', content: dateTimeGuidanceBlock });
  }

  const selectionGuidanceBlock = buildSelectionGuidanceBlock(s.screenType);
  if (selectionGuidanceBlock) {
    sections.push({ title: 'Selection Patterns', content: selectionGuidanceBlock });
  }

  addSection('Interaction States', [buildStateGuidanceBlock(), motionFrag]);

  addSection('Accessibility', [accessibilityFrag]);

  const constraintBlock = buildConstraintBlock(s);
  const avoidBlock = buildAvoidBlock(s);
  addSection('Implementation Constraints & Preserve Rules', [
    findFragment(IMPLEMENTATION_STRICTNESS_OPTIONS, s.implementationStrictness),
    constraintBlock,
  ]);

  if (avoidBlock) {
    sections.push({ title: 'Things To Avoid', content: avoidBlock });
  }

  sections.push({ title: 'Final QA', content: buildQABlock(s) });

  return sections;
}
