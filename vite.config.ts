import { defineConfig } from 'vite-plus';

export default defineConfig({
  staged: {
    '*': 'vp check --fix',
  },
  lint: {
    plugins: ['typescript', 'unicorn', 'oxc'],
    categories: {
      correctness: 'error',
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
    env: {
      builtin: true,
    },
  },
  fmt: {
    printWidth: 80,
    singleQuote: true,
    jsxSingleQuote: true,
    sortPackageJson: false,
    astro: true,
    sortTailwindcss: {
      stylesheet: 'apps/web/src/styles/global.css',
    },
  },
});
