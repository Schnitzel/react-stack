# React + TypeScript + Tailwind + shadcn Stack

A modern React stack with TypeScript, Tailwind CSS, and shadcn/ui for building beautiful web applications.

## Features

- ⚡ **Vite** - Lightning-fast build tool and dev server
- ⚛️ **React 18+** - Modern React with hooks and concurrent features
- 📘 **TypeScript** - Full type safety and enhanced developer experience
- 🎨 **Tailwind CSS** - Utility-first CSS framework
- 🧩 **shadcn/ui** - High-quality, accessible React components
- 🔧 **ESLint** - Code linting and quality checks
- 🎯 **Path Aliases** - Clean imports with `@/` prefix

## Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Adding Components

Add shadcn/ui components using the CLI:

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog
```

## Project Structure

```
src/
├── components/     # React components
│   └── ui/        # shadcn/ui components
├── lib/           # Utility functions
├── App.tsx        # Main application component
└── main.tsx       # Application entry point
```

## Documentation

See [CONTEXT.md](./CONTEXT.md) for detailed documentation and best practices.

## License

MIT
