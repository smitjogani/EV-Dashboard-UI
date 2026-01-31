# EV Analytics Dashboard

A professional, responsive analytics dashboard for visualizing Electric Vehicle population data with glassmorphism design aesthetics.

## 📁 Project Structure

```
ev-dashboard/
├── public/
│   ├── data/                    # CSV data files
│   └── logo.png                 # Application logo
├── src/
│   ├── components/
│   │   ├── charts/              # Chart components
│   │   │   ├── AdoptionTrendChart.jsx
│   │   │   ├── DistributionChart.jsx
│   │   │   ├── TopMakesChart.jsx
│   │   │   ├── ChartTooltip.jsx
│   │   │   └── index.js
│   │   ├── common/              # Reusable components
│   │   │   ├── DataTable.jsx
│   │   │   ├── StatsCard.jsx
│   │   │   └── index.js
│   │   └── layout/              # Layout components
│   │       ├── Header.jsx
│   │       ├── Sidebar.jsx
│   │       ├── MainLayout.jsx
│   │       └── layout.css
│   ├── pages/                   # Page components
│   │   └── Dashboard.jsx
│   ├── hooks/                   # Custom React hooks
│   │   └── useEVData.js
│   ├── constants/               # Application constants
│   │   └── index.js
│   ├── utils/                   # Utility functions
│   │   ├── formatters.js
│   │   └── index.js
│   ├── App.jsx                  # Main app component
│   ├── App.css
│   ├── index.css                # Global styles
│   └── main.jsx                 # Entry point
├── index.html
├── package.json
└── vite.config.js
```

## 🏗️ Architecture Principles

### Component Organization
- **`/components/charts`**: Isolated chart components using Recharts
- **`/components/common`**: Reusable UI components (tables, cards, etc.)
- **`/components/layout`**: Layout structure components
- **`/pages`**: Page-level components that compose smaller components
- **`/hooks`**: Custom React hooks for data fetching and state management
- **`/constants`**: Centralized constants and configuration
- **`/utils`**: Pure utility functions for formatting, calculations, etc.

### Design Patterns
- **Component Composition**: Small, focused components composed into larger features
- **Separation of Concerns**: Business logic separated from presentation
- **Single Responsibility**: Each component has one clear purpose
- **DRY Principle**: Reusable components and utilities to avoid duplication

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation
```bash
npm install
```

### Development
```bash
npm run dev
```

### Build
```bash
npm run build
```

## 🎨 Features

- **Glassmorphism UI**: Modern, aesthetic design with blur effects
- **Responsive Layout**: Mobile-first design that works on all devices
- **Interactive Charts**: Dynamic visualizations using Recharts
- **Data Table**: Sortable, searchable, paginated table with 50,000+ records
- **Performance Optimized**: Lazy loading, memoization, and efficient rendering

## 🛠️ Tech Stack

- **React 18**: UI library
- **Vite**: Build tool and dev server
- **Recharts**: Charting library
- **Lucide React**: Icon library
- **PapaParse**: CSV parsing
- **CSS Variables**: Theme management

## 📝 Code Standards

- **ES6+ JavaScript**: Modern syntax and features
- **Functional Components**: React hooks-based components
- **PropTypes/TypeScript**: Type safety (can be added)
- **Modular CSS**: Component-scoped and global styles
- **Consistent Naming**: camelCase for variables, PascalCase for components

## 🔧 Scalability Considerations

1. **Modular Structure**: Easy to add new features without affecting existing code
2. **Index Files**: Simplified imports and better tree-shaking
3. **Lazy Loading**: Code splitting for better performance
4. **Utility Functions**: Centralized logic for easy maintenance
5. **Constants**: Single source of truth for configuration
6. **Custom Hooks**: Reusable data fetching and state logic