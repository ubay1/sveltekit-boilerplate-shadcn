# 🚀 SvelteKit Enterprise Starter

A modern, feature-rich SvelteKit starter template equipped with everything you need to build scalable, production-ready web applications. Powered by Svelte 5, Tailwind CSS v4, and a carefully curated selection of the best tools in the Svelte ecosystem.

## ✨ Features

- **Framework**: [SvelteKit](https://kit.svelte.dev/) with Svelte 5 capabilities.
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/) bundled with `tailwind-merge`, `tailwind-variants`, `clsx`, and `tw-animate-css`.
- **UI Architecture**: Headless components via [Bits UI](https://www.bits-ui.com/) and pre-configured for [shadcn-svelte](https://shadcn-svelte.com/).
- **Data Fetching & State**: [TanStack Query](https://tanstack.com/query/latest) (`@tanstack/svelte-query`) for powerful asynchronous state management.
- **Form Handling**: Formidable combination of [SvelteKit Superforms](https://superforms.rocks/), [Formsnap](https://formsnap.dev/), and [Zod](https://zod.dev/) for validation.
- **Icons**: Beautiful UI icons powered by [Hugeicons](https://hugeicons.com/) (`@hugeicons/svelte`).
- **Typography**: Beautiful defaults with the Inter variable font (`@fontsource-variable/inter`).
- **DevTools**: Built-in `@tanstack/svelte-query-devtools` and `@ubay182/sveltekit-redux-devtools` to supercharge your debugging experience.
- **Code Quality**: Pre-configured ESLint (enhanced with `sonarjs` and `security` plugins), Prettier, and TypeScript.

## 📦 Getting Started

### Prerequisites

Ensure you have [Node.js](https://nodejs.org/) installed (version 18+ is recommended). We recommend using `pnpm` as your package manager.

### Installation

1. Clone this repository to your local machine.
2. Install the project dependencies:

```bash
# Using pnpm (recommended)
pnpm install

# Using npm
npm install

# Using yarn
yarn
```

### Development Server

Start the Vite development server with Hot Module Replacement (HMR):

```bash
npm run dev

# Or start the server and automatically open the app in your default browser:
npm run dev -- --open
```

## 🛠️ Available Scripts

- `npm run dev`: Starts the development server.
- `npm run build`: Builds the application for production.
- `npm run preview`: Previews the production build locally.
- `npm run svelte-check`: Runs TypeScript checks across your Svelte components.
- `npm run lint`: Runs ESLint and checks Prettier formatting to ensure code quality.
- `npm run format`: Automatically formats your code using Prettier.

## 📂 Project Structure Overview

```text
sveltekit-starter/
├── src/
│   ├── lib/          # Reusable functions, stores, and UI components
│   ├── routes/       # SvelteKit file-based routing directory
│   ├── app.html      # The base HTML template
│   └── app.css       # Global stylesheet (includes Tailwind CSS imports)
├── static/           # Static assets like images, favicons, etc.
├── .agents/          # AI agent specific context, workflows, and rules
├── eslint.config.js  # ESLint flat config
├── svelte.config.js  # SvelteKit and Svelte compiler configuration
├── vite.config.ts    # Vite configuration
└── package.json      # Dependencies, scripts, and project metadata
```

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page if you want to contribute.

## 📄 License

This project is licensed under the MIT License.
