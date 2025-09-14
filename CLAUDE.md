# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

- **Development server**: `pnpm dev` or `npm run dev`
- **Build**: `pnpm build` or `npm run build`
- **Lint**: `pnpm lint` or `npm run lint`
- **Production server**: `pnpm start` or `npm run start`

## Architecture Overview

This is a Next.js 14 household inventory management application using the App Router, built with React 18, TypeScript, and Tailwind CSS.

### Key Architecture Patterns

- **Client/Server Component Split**: Each route uses a pattern where `page.tsx` (Server Component) imports and renders a corresponding `*PageClient.tsx` (Client Component)
- **Mobile-First Design**: Built as a mobile-first PWA with bottom navigation and floating action buttons
- **Component Organization**: Uses shadcn/ui component library with custom components organized by feature

### Directory Structure

- **`app/`**: Next.js App Router pages and layouts
  - Each route (kitchen, health, meal-planning, recipes, tasks, wardrobe) follows the same pattern
  - `clientpage.tsx`: Main dashboard client component
  - `layout.tsx`: Root layout with Geist fonts and Vercel Analytics
- **`components/`**: React components organized by feature + shared UI components
  - `ui/`: shadcn/ui components (accordion, alert, badge, button, card, etc.)
  - Feature-specific components in subdirectories matching app routes
  - `header.tsx`, `bottom-navigation.tsx`, `floating-action-button.tsx`: Core layout components
- **`lib/`**: Utilities (currently only `utils.ts` with `cn()` helper)
- **`hooks/`**: Custom React hooks (`use-mobile.ts`, `use-toast.ts`)

### Styling and UI

- **Tailwind CSS 4.x**: Primary styling framework
- **shadcn/ui**: Component library configured in `components.json`
- **CSS Variables**: Theme system using CSS custom properties
- **Geist Font**: Sans and mono variants from Vercel
- **Responsive Design**: Mobile-first with `max-w-md mx-auto` containers

### Key Technologies

- **Form Handling**: React Hook Form with Zod validation
- **Icons**: Lucide React
- **Charts**: Recharts for data visualization
- **State Management**: React built-in state (no external state management)
- **Notifications**: Sonner for toast notifications
- **Theme**: next-themes for dark mode support

### Import Aliases

- `@/*`: Root directory
- `@/components`: Components directory
- `@/lib`: Lib directory
- `@/hooks`: Hooks directory
- `@/components/ui`: UI components

### Development Notes

- TypeScript errors and ESLint are ignored during builds (configured in `next.config.mjs`)
- Images are unoptimized for deployment flexibility
- Uses pnpm as the preferred package manager
- No backend - purely frontend application with mock data

## UI Modernization Guidelines

### Modern Flat Design System

The application has been modernized with a **flat design system** that eliminates heavy card-based layouts in favor of clean, modern interfaces. Follow these patterns when updating components:

#### Core Design Principles

1. **Remove Card Components**: Replace `<Card>` and `<CardContent>` with flat div elements
2. **Use Rounded Corners**: Apply `rounded-2xl` for primary containers and `rounded-xl` for smaller elements
3. **Subtle Background Colors**: Use `bg-muted/20` or `bg-muted/30` instead of bordered cards
4. **Smooth Animations**: Add hover effects with `hover:scale-[1.02]` and transitions
5. **Enhanced Typography**: Use proper text hierarchy with appropriate font weights

#### Standard Modernization Patterns

**Replace Card-based Layouts:**
```tsx
// OLD - Card-based design
<Card>
  <CardContent className="p-4">
    <h3>Title</h3>
    <p>Content</p>
  </CardContent>
</Card>

// NEW - Flat design
<div className="bg-muted/20 rounded-2xl p-6">
  <h3 className="font-semibold">Title</h3>
  <p className="text-sm text-muted-foreground">Content</p>
</div>
```

**List Items with Hover Effects:**
```tsx
<div className="group cursor-pointer">
  <div className="flex gap-4 p-4 rounded-2xl hover:bg-muted/50 transition-all duration-200 hover:scale-[1.02]">
    {/* Content with hover animations */}
  </div>
</div>
```

**Info Cards/Stats:**
```tsx
<div className="bg-muted/20 rounded-2xl p-4 text-center">
  <Icon className="h-5 w-5 mx-auto mb-2 text-muted-foreground" />
  <div className="text-lg font-semibold">{value}</div>
  <div className="text-xs text-muted-foreground">{label}</div>
</div>
```

**Category/Action Cards:**
```tsx
<div className="group cursor-pointer">
  <div className="p-6 rounded-2xl hover:bg-muted/50 transition-all duration-300 hover:scale-[1.02]">
    <div className="w-14 h-14 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300">
      <Icon className="h-7 w-7 text-white" />
    </div>
    <h3 className="font-semibold text-base group-hover:text-primary transition-colors">{title}</h3>
  </div>
</div>
```

#### Image Integration

**Real Images**: Use Unsplash for food/recipe images with proper sizing:
```tsx
<img
  src="https://images.unsplash.com/photo-XXXX?w=400&h=300&fit=crop&crop=center"
  alt={alt}
  className="w-full h-full object-cover"
  loading="lazy"
/>
```

**Image Containers:**
```tsx
<div className="relative w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 bg-muted">
  {/* Image */}
  <div className="absolute inset-0 bg-black/10 group-hover:bg-black/0 transition-colors" />
</div>
```

#### Animation Patterns

- **Container Hover**: `hover:bg-muted/50 transition-all duration-200 hover:scale-[1.02]`
- **Icon Scaling**: `group-hover:scale-110 transition-transform duration-300`
- **Text Color Change**: `group-hover:text-primary transition-colors`
- **Longer Animations**: `transition-all duration-300` for more noticeable effects

#### Button Styling

- **Rounded Buttons**: Use `rounded-2xl` for primary buttons, `rounded-xl` for smaller buttons
- **Icon Buttons**: Apply rounded styling to icon-only buttons
- **Floating Action**: Already styled with modern rounded design

#### Tag/Badge Styling

```tsx
<Badge variant="outline" className="text-sm px-3 py-1.5 rounded-full">
  {tag}
</Badge>
```

#### Modal/Dialog Updates

- **Remove Card Components**: Replace with flat containers using `bg-muted/20 rounded-2xl`
- **Enhanced Spacing**: Use `p-6` for generous padding
- **Consistent Borders**: Apply `rounded-2xl` to all major containers

### Implementation Checklist

When modernizing a component:

1. ✅ **Remove Card imports** from component files
2. ✅ **Replace Card components** with div elements using flat design classes
3. ✅ **Add hover animations** to interactive elements with scale and background transitions
4. ✅ **Update border radius** to use `rounded-2xl` or `rounded-xl`
5. ✅ **Apply background colors** using `bg-muted/20` or `bg-muted/30`
6. ✅ **Enhance typography** with proper font weights and text hierarchy
7. ✅ **Add real images** where appropriate using Unsplash URLs
8. ✅ **Test interactions** to ensure smooth animations and responsive design

### Completed Modernizations

The following sections have been fully modernized:

- ✅ **Recipes Section**: All pages and components use modern flat design
  - Main landing page with simplified sections
  - Category browsing with modern cards
  - Individual recipe details with hero images (removed tab interface)
  - Recipe lists with real food photography
  - Search, favorites, and popular pages
  - ✅ **Interactive Cooking Mode**: Full-featured cooking experience at `/recipes/[id]/cook`
    - Step-by-step cooking instructions with progress tracking
    - Interactive ingredient checklist with toggle functionality
    - Built-in timer system with audio notifications
    - Mobile-optimized layout with collapsible sections
    - Automatic parsing of cooking times and temperatures from instructions

- ✅ **Kitchen Section**: Complete overhaul with user-friendly dashboard approach
  - ✅ **Kitchen Dashboard**: New welcoming landing page (`components/kitchen/kitchen-dashboard.tsx`)
    - Quick action buttons for common tasks
    - Storage location overview with item counts
    - Recent activity feed
    - Alert summaries with navigation to detailed views
  - ✅ **Kitchen Inventory**: Moved to sub-route with enhanced functionality
    - Accordion-based alerts section with quick counts
    - Low stock and expiration warnings
    - Comprehensive item management interface

- ✅ **Application-Wide**: Complete removal of Card components
  - All sections converted to flat design system
  - Consistent use of `bg-muted/20` backgrounds and `rounded-2xl` borders
  - Smooth hover animations and transitions throughout
  - Enhanced typography hierarchy and spacing

### Key Features Implemented

- **Progressive Disclosure**: Complex functionality moved to dedicated routes and collapsible sections
- **Mobile-First Optimization**: All interfaces optimized for mobile touch interaction
- **Interactive Timers**: Smart parsing of cooking instructions to create contextual timers
- **Real-time Audio Feedback**: Timer completion notifications with sound toggle
- **Intelligent Navigation**: Context-aware routing and back navigation
- **Accordion UI**: shadcn/ui accordion components for organizing complex information

### Route Structure Updates

- `app/kitchen/` - Main kitchen dashboard (friendly UX)
- `app/kitchen/inventory/` - Detailed inventory management
- `app/recipes/[id]/cook/` - Interactive cooking mode (step-by-step)
- All other routes maintained existing structure with modernized UI

### Future Modernization Targets

Apply the same patterns to:

- **Health Tracking**: Modernize charts and metric displays
- **Meal Planning**: Update calendar and meal card designs
- **Tasks**: Improve task lists and category organization
- **Wardrobe**: Update clothing item displays

### Testing Guidelines

Always test modernized components by:

1. **Running development server**: `npm run dev`
2. **Checking responsiveness**: Ensure mobile-first design works properly
3. **Testing animations**: Verify hover effects and transitions are smooth
4. **Validating images**: Confirm real images load properly with lazy loading
5. **Navigation flow**: Test that routing between modernized pages works correctly