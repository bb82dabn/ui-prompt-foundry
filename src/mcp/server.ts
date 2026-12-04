#!/usr/bin/env node
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import {
  generateFoundryPrompt,
  listOptionSections,
  listOptions,
  listPresets,
  recommendPresets,
  type GenerateFoundryPromptInput,
  type OptionSection,
} from '../engine/foundryApi';

const StringOrBoolean = z.union([z.string(), z.boolean()]);
const PromptOverrides = z.record(z.string(), StringOrBoolean).describe('PromptSettings overrides. Values must be strings or booleans.');

const server = new McpServer({
  name: 'ui-prompt-foundry',
  version: '1.0.0',
});

function jsonResult(value: unknown) {
  return {
    content: [
      {
        type: 'text' as const,
        text: JSON.stringify(value, null, 2),
      },
    ],
  };
}

server.registerTool(
  'generate_prompt',
  {
    title: 'Generate UI Design Prompt',
    description:
      'Generate a high-specificity UI/UX design-direction prompt. Use this before UI implementation, visual redesign, polish, landing page, dashboard, mobile, accessibility, or anti-AI-slop work.',
    inputSchema: {
      presetId: z
        .string()
        .optional()
        .describe('Optional built-in preset id from list_presets or recommend_presets.'),
      projectContext: z
        .string()
        .optional()
        .describe('Concrete context about the current project, product, audience, stack, or screen.'),
      task: z
        .string()
        .optional()
        .describe('The requested UI/design task. This is appended to project context.'),
      overrides: PromptOverrides.optional(),
      outputMode: z
        .enum(['paragraph', 'structured', 'both'])
        .optional()
        .describe('Prompt output format. Use paragraph by default; structured is useful for planning.'),
    },
    annotations: {
      readOnlyHint: true,
      openWorldHint: false,
    },
  },
  async (args) => {
    const result = generateFoundryPrompt(args as GenerateFoundryPromptInput);
    return jsonResult({
      usage:
        'Apply this generated prompt as design direction before editing UI code. Preserve the target project behavior unless the prompt explicitly allows otherwise.',
      ...result,
    });
  },
);

server.registerTool(
  'list_presets',
  {
    title: 'List UI Prompt Presets',
    description:
      'Search UI Prompt Foundry presets by query and tags. Use this to discover a good preset id before calling generate_prompt.',
    inputSchema: {
      query: z.string().optional().describe('Search text such as "premium landing", "real estate", "admin table", or "mobile app".'),
      tags: z.array(z.string()).optional().describe('Optional tag filters or keywords.'),
      limit: z.number().int().min(1).max(100).optional().describe('Maximum number of presets to return.'),
    },
    annotations: {
      readOnlyHint: true,
      openWorldHint: false,
    },
  },
  async (args) => jsonResult(listPresets(args)),
);

server.registerTool(
  'recommend_presets',
  {
    title: 'Recommend UI Prompt Presets',
    description:
      'Recommend the best UI Prompt Foundry presets for a natural-language UI/design task. Call generate_prompt with one of the returned preset ids.',
    inputSchema: {
      task: z.string().describe('The natural-language UI task or design request.'),
      limit: z.number().int().min(1).max(20).optional().describe('Maximum number of recommendations.'),
    },
    annotations: {
      readOnlyHint: true,
      openWorldHint: false,
    },
  },
  async (args) =>
    jsonResult({
      recommendations: recommendPresets(args),
      nextStep: 'Call generate_prompt with the best presetId plus projectContext/task before editing UI code.',
    }),
);

server.registerTool(
  'list_options',
  {
    title: 'List UI Prompt Options',
    description:
      'List valid option ids for generate_prompt overrides, such as appCategories, screenTypes, visualStyles, layoutPatterns, designGoals, and accessibilityPriority.',
    inputSchema: {
      section: z
        .string()
        .optional()
        .describe(`Optional section name. Valid sections: ${listOptionSections().join(', ')}`),
    },
    annotations: {
      readOnlyHint: true,
      openWorldHint: false,
    },
  },
  async (args) => {
    const section = args.section;
    if (section && !listOptionSections().includes(section)) {
      return jsonResult({
        error: `Unknown option section: ${section}`,
        validSections: listOptionSections(),
      });
    }

    return jsonResult(listOptions(section as OptionSection | undefined));
  },
);

const transport = new StdioServerTransport();
await server.connect(transport);
