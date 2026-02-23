# Primary Items Management

A modern React application for managing primary items with labor unit rates. Built with TypeScript, Zustand for state management, and shadcn/ui for components.

## ✨ Features

- ✅ **Add items** with name, unit type, and labor unit rate
- ✅ **View items** in a clean, accessible table format
- ✅ **Remove items** with confirmation dialog to prevent accidental deletion
- ✅ **Form validation** with real-time error display using Zod schemas
- ✅ **Responsive design** that works on all screen sizes
- ✅ **TypeScript** for complete type safety
- ✅ **Accessible UI** with ARIA labels and semantic HTML
- ✅ **Toast notifications** for user feedback
- ✅ **Modern React patterns** with hooks and functional components

## 🛠 Tech Stack

- **React 19** - Latest React with modern hooks and concurrent features
- **TypeScript** - Static type checking for reliability
- **Zustand** - Lightweight, scalable state management
- **Zod** - Schema validation with excellent TypeScript integration
- **shadcn/ui** - Modern, accessible UI components built on Radix UI
- **Tailwind CSS** - Utility-first CSS framework
- **React Toastify** - Beautiful toast notifications
- **Lucide React** - Modern icon library
- **Vitest** - Fast, modern testing framework
- **React Testing Library** - Component testing utilities

## 🏗 Architecture

```
src/
├── app/                    # Main application entry point
│   ├── App.tsx            # Root component with layout
│   └── app.css            # Global styles and Tailwind imports
├── features/              # Feature-based organization
│   └── items/             # Items management domain
│       ├── components/    # UI components (ItemForm, ItemsList, ItemRow)
│       ├── store/         # State management (Zustand store)
│       ├── types/         # TypeScript type definitions
│       ├── schemas/       # Validation schemas (Zod)
│       ├── constants/     # Application constants
│       └── utils/         # Utility functions
├── shared/                # Shared, reusable code
│   ├── lib/               # Core utilities (cn function, etc.)
│   └── ui/                # Reusable UI components (Button, Input, etc.)
└── test/                  # Test configuration and setup
```

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ and npm
- Modern web browser

### Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start development server**
   ```bash
   npm run dev
   ```

3. **Open your browser**
   Navigate to `http://localhost:5173`

## 📋 Available Scripts

```bash
# Development
npm run dev          # Start development server
npm run build        # Build for production

# Testing
npm test             # Run all tests
npm run test:ui      # Run tests with UI
npm run test:coverage # Run tests with coverage report

# Code Quality
npm run lint         # Run ESLint
```

## 🧪 Testing

The application includes comprehensive test coverage:

### Test Structure

- **Unit tests** for utility functions and business logic
- **Integration tests** for component interactions
- **Validation tests** for form schemas

### Running Tests

```bash
# Run all tests
npm test

# Run tests in watch mode
npm test -- --watch

# Run tests with coverage
npm run test:coverage

# Run tests with UI (if @vitest/ui is installed)
npm run test:ui
```

## 🎨 Design System

The application uses **shadcn/ui** components with a custom design system:

### Color Palette
- **Primary**: Professional blue tones
- **Success**: Green (#22c55e) for positive actions
- **Destructive**: Red (#ef4444) for errors and deletions
- **Muted**: Subtle grays for secondary content

### Typography
- **Headings**: Bold, clear hierarchy
- **Body**: Clean, readable text
- **Labels**: Consistent spacing and alignment

### Components
- **Form Fields**: Consistent error states and validation
- **Buttons**: Clear action hierarchy with hover states
- **Tables**: Accessible data display with proper spacing

## 🔧 Development Guidelines

### Code Style

- **TypeScript**: Strict mode enabled
- **ESLint**: Airbnb config with React and TypeScript rules
- **Prettier**: Consistent code formatting
- **Imports**: Grouped and sorted (React, third-party, local)

### Component Patterns

- **Functional components** with hooks
- **TypeScript interfaces** for all props
- **Memoization** where appropriate (React.memo, useMemo)
- **Accessibility** built-in (ARIA labels, semantic HTML)

### State Management

- **Zustand stores** for global state
- **Local component state** for UI concerns
- **Immutable updates** for predictable state changes
- **Type-safe actions** and selectors

### Testing Strategy

- **Unit tests** for pure functions and utilities
- **Component tests** for user interactions
- **Integration tests** for complex workflows
- **Accessibility tests** for inclusive design

## 🌐 Browser Support

- **Chrome** 90+
- **Firefox** 88+
- **Safari** 14+
- **Edge** 90+

## 📱 Responsive Design

The application is fully responsive:

- **Desktop**: Full layout with all features
- **Tablet**: Optimized spacing and touch targets
- **Mobile**: Stacked layout with accessible navigation