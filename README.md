# portfolio

This project was created with [Better-T-Stack](https://github.com/AmanVarshney01/create-better-t-stack), a modern TypeScript stack that combines Astro, and more.

## Features

- **TypeScript** - For type safety and improved developer experience
- **Astro** - The web framework for content-driven websites
- **TailwindCSS** - Utility-first CSS for rapid UI development
- **Vite+** - Vite, Oxlint, Oxfmt, tsrs and Vite Task in one toolchain

## Getting Started

First, install the dependencies:

```bash
bun install
```

Then, run the development server:

```bash
bun run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser to see the web application.

## Git Hooks and Formatting

- Format: `bun run format`
- Check formatting, lint and types: `bun run check`

## Project Structure

```
portfolio/
├── apps/
│   ├── web/         # Frontend application (Astro)
```

## Available Scripts

- `bun run dev`: Start all applications in development mode
- `bun run build`: Build all applications
- `bun run dev:web`: Start only the web application
- `bun run check`: Format, lint and type check the repo
- `bun run check-types`: Type check across all packages
- `bun run format`: Format the repo with Oxfmt
- `bun run format:check`: Check formatting without writing
- `bun run deploy`: Deploy the site with alchemy
- `bun run destroy`: Tear down the deployed stack
