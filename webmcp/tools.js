/** The tools of webmcpify.at. facts.json is written by build.mjs from src/facts.mjs. */
import facts from './facts.js';

const nothing = { type: 'object', properties: {}, additionalProperties: false };

export const TOOLS = [
  {
    name: 'get_install_command',
    naturalLanguageProperties: {
      description: 'Returns the commands that install the webmcpify skill in a coding agent, and how to start it.',
      inputSchema: {
        type: 'object',
        properties: {
          route: {
            type: 'string',
            enum: Object.keys(facts.install),
            description: 'npx works with every coding agent that loads skills. plugin is for Claude Code only.',
          },
        },
        required: ['route'],
        additionalProperties: false,
      },
      outputSchema: {},
      annotations: { effectHint: 'none', outputTrustHint: 'trusted' },
    },
    execute: ({ route }) => ({ commands: facts.install[route], then: 'Open the web app’s repository in the coding agent and type /webmcpify.', source: facts.repo }),
  },
  {
    name: 'get_webmcp_support',
    naturalLanguageProperties: {
      description: 'Returns which browsers and AI agents support WebMCP, with the date this was checked and a source for each.',
      inputSchema: nothing,
      outputSchema: {},
      annotations: { effectHint: 'none', outputTrustHint: 'trusted' },
    },
    execute: () => ({ checked: facts.checked, support: facts.support }),
  },
];
