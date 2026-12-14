import type { Stack } from './types';

type StackGroup =
  | 'language'
  | 'frontend'
  | 'data'
  | 'backend'
  | 'tooling'
  | 'design';

// group order on project and package cards
const groupOrder: StackGroup[] = [
  'language',
  'frontend',
  'data',
  'backend',
  'tooling',
  'design',
];

const stackGroups = {
  typescript: 'language',
  javascript: 'language',

  reactjs: 'frontend',
  nextjs: 'frontend',
  tanstack: 'frontend',
  astro: 'frontend',
  expo: 'frontend',
  electron: 'frontend',
  svelte: 'frontend',
  tailwindcss: 'frontend',
  'shadcn-ui': 'frontend',
  'tanstack-query': 'frontend',
  'framer-motion': 'frontend',
  'radix-ui': 'frontend',
  zustand: 'frontend',

  convex: 'data',
  supabase: 'data',
  firebase: 'data',
  clerk: 'data',
  neondb: 'data',
  postgresql: 'data',
  mongodb: 'data',
  redis: 'data',
  prisma: 'data',
  drizzle: 'data',
  workos: 'data',
  'better-auth': 'data',

  trpc: 'backend',
  hono: 'backend',
  nodejs: 'backend',
  express: 'backend',
  graphql: 'backend',
  'cloudflare-workers': 'backend',

  vite: 'tooling',
  docker: 'tooling',
  aws: 'tooling',
  vercel: 'tooling',
  zod: 'tooling',
} satisfies Record<Stack, StackGroup>;

/** Orders a stack as language, frontend, data & services, backend, tooling, design. */
export const sortStack = (stack: Stack[]): Stack[] =>
  [...stack].sort(
    (a, b) =>
      groupOrder.indexOf(stackGroups[a]) - groupOrder.indexOf(stackGroups[b]),
  );
