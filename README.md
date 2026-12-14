# portfolio

This project was created with [Better-T-Stack](https://github.com/AmanVarshney01/create-better-t-stack), a modern TypeScript stack that combines Astro, and more.

## Features

- **TypeScript** - For type safety and improved developer experience
- **Astro** - The web framework for content-driven websites
- **TailwindCSS** - Utility-first CSS for rapid UI development
- **Vite+** - Vite, Oxlint, Oxfmt, tsrs and Vite Task in one toolchain

## Getting Started

Install [Vite+](https://viteplus.dev/guide) once, then install the dependencies:

```bash
vp install
```

Then, run the development server:

```bash
vp run dev
```

Open [http://localhost:4321](http://localhost:4321) in your browser to see the web application.

## Git Hooks and Formatting

- Format: `vp run format`
- Check formatting, lint and types: `vp run check`

## Project Structure

```
portfolio/
├── apps/
│   ├── web/         # Frontend application (Astro)
```

## Available Scripts

- `vp run dev`: Start all applications in development mode
- `vp run build`: Build all applications
- `vp run dev:web`: Start only the web application
- `vp run check`: Format, lint and type check the repo
- `vp run check-types`: Type check across all packages
- `vp run format`: Format the repo with Oxfmt
- `vp run format:check`: Check formatting without writing
- `vp run deploy`: Deploy the site with alchemy
- `vp run destroy`: Tear down the deployed stack
