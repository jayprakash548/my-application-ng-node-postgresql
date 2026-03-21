# Enterprise Expense Tracker Application Structure

## Folder Structure

```
src/app/
├── features/                    # Feature modules
│   ├── home/                   # Home feature
│   │   └── home.component.ts
│   ├── expenses/               # Expenses feature
│   │   ├── add-expense.component.ts
│   │   └── expenses-history.component.ts
│   ├── reports/                # Reports & Analytics
│   │   └── reports.component.ts
│   ├── categories/             # Categories management
│   │   └── categories.component.ts
│   └── profile/                # Profile & Settings
│       └── profile.component.ts
├── shared/                      # Shared components
│   └── components/
│       ├── header/
│       │   ├── header.component.ts
│       │   ├── header.component.html
│       │   └── header.component.scss
│       └── footer/
│           ├── footer.component.ts
│           ├── footer.component.html
│           └── footer.component.scss
├── layout/                      # Layout component
│   ├── layout.component.ts
│   ├── layout.component.html
│   └── layout.component.scss
├── app.ts                       # Root component
├── app.html                     # Template
├── app.scss                     # Styles
└── app.routes.ts               # Routing configuration
```

## Header Navigation Items

The header component includes the following navigation items:
1. **Home** - Main dashboard
2. **Add Expense** - Create new expense entry
3. **Expenses History** - View past expenses
4. **Reports / Analytics** - Expense analysis
5. **Categories** - Manage expense categories
6. **Profile / Settings** - User profile and settings

## Component Hierarchy

```
App (Root)
└── LayoutComponent
    ├── HeaderComponent (with navigation)
    ├── RouterOutlet (Feature components)
    └── FooterComponent
```

## Available Routes

- `/` → Redirects to `/home`
- `/home` → Home component
- `/expenses/add` → Add Expense component
- `/expenses/history` → Expenses History component
- `/reports` → Reports component
- `/categories` → Categories component
- `/profile` → Profile component

## Styling

- **Header**: Dark theme (#2c3e50) with blue highlights (#3498db)
- **Footer**: Matches header styling
- **Responsive**: Mobile-friendly with breakpoints at 768px
- **Typography**: System fonts for better performance

## Features

✅ Enterprise-level folder structure  
✅ Standalone Angular components  
✅ Lazy-loaded routing  
✅ Responsive design  
✅ SCSS styling  
✅ Shared component architecture  
✅ Type-safe routing  
