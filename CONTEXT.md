# React + TypeScript + Tailwind + shadcn Stack

## Overview

This stack provides a modern React development environment with TypeScript for type safety, Tailwind CSS for utility-first styling, and shadcn/ui for beautiful, accessible UI components.

## Technologies

- **React 18+**: Modern React with hooks and concurrent features
- **TypeScript**: Full type safety and enhanced developer experience
- **Vite**: Lightning-fast build tool and dev server
- **Tailwind CSS**: Utility-first CSS framework for rapid UI development
- **shadcn/ui**: High-quality, accessible React components built with Radix UI

## Project Structure

```
.
├── src/
│   ├── components/     # React components
│   │   └── ui/        # shadcn/ui components
│   ├── lib/           # Utility functions
│   ├── App.tsx        # Main application component
│   └── main.tsx       # Application entry point
├── public/            # Static assets
├── index.html         # HTML entry point
├── package.json       # Dependencies and scripts
├── tsconfig.json      # TypeScript configuration
├── tailwind.config.js # Tailwind CSS configuration
├── postcss.config.js  # PostCSS configuration
└── vite.config.ts     # Vite configuration
```

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

This starts the Vite dev server at `http://localhost:5173` with hot module replacement.

### Building for Production

```bash
npm run build
```

Builds the app for production to the `dist/` directory.

### Preview Production Build

```bash
npm run preview
```

## Adding shadcn/ui Components

Use the shadcn CLI to add components:

```bash
npx shadcn@latest add button
npx shadcn@latest add card
npx shadcn@latest add dialog
```

Components will be added to `src/components/ui/` and can be customized as needed.

## TypeScript Configuration

The stack uses strict TypeScript settings for maximum type safety:
- Strict mode enabled
- No implicit any
- Strict null checks
- Path aliases configured (`@/` maps to `src/`)

## Tailwind CSS

Tailwind is configured with:
- Custom theme extensions in `tailwind.config.js`
- CSS variables for theming support
- Dark mode support (class-based)
- shadcn/ui color system integration

## Best Practices

1. **Component Organization**: Keep components small and focused
2. **Type Safety**: Define interfaces for all props and state
3. **Styling**: Use Tailwind utilities; extract repeated patterns into components
4. **Accessibility**: Use shadcn/ui components which are built with accessibility in mind
5. **Performance**: Use React.lazy() and Suspense for code splitting

## Common Tasks

### Adding a New Component

```tsx
// src/components/MyComponent.tsx
import { FC } from 'react';

interface MyComponentProps {
  title: string;
}

export const MyComponent: FC<MyComponentProps> = ({ title }) => {
  return (
    <div className="p-4 bg-white rounded-lg shadow">
      <h2 className="text-xl font-bold">{title}</h2>
    </div>
  );
};
```

### Using shadcn/ui Components

```tsx
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

export const Example = () => {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Hello World</CardTitle>
      </CardHeader>
      <CardContent>
        <Button>Click me</Button>
      </CardContent>
    </Card>
  );
};
```

## Environment Variables

Create a `.env` file for environment variables:

```env
VITE_API_URL=https://api.example.com
```

Access in code:

```tsx
const apiUrl = import.meta.env.VITE_API_URL;
```

## Troubleshooting

- **Port already in use**: Change the port in `vite.config.ts`
- **TypeScript errors**: Run `npm run type-check` to see all type errors
- **Tailwind classes not working**: Ensure files are listed in `tailwind.config.js` content array

## Resources

- [React Documentation](https://react.dev)
- [TypeScript Documentation](https://www.typescriptlang.org/docs/)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [shadcn/ui Documentation](https://ui.shadcn.com)
