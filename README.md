# Happeo Custom Widget Template

A modern TypeScript template for building custom Happeo widgets with Vite, featuring comprehensive type safety, design token integration, and a powerful development environment.

## 🚀 Features

- **TypeScript Support**: Full type safety with comprehensive interfaces for Happeo widget development
- **Modern Build System**: Vite-powered development with hot module replacement and optimized builds
- **Design System Integration**: Built-in Happeo design tokens and CSS variables for consistent styling
- **Edit Mode Support**: Visual indicators and platform settings integration via Happeo settings interface
- **Web Components Standard**: Standards-based widget registration compatible with Happeo platform
- **Development Tools**: Rich development environment with testing utilities and live preview
- **Responsive Design**: Mobile-first approach with accessibility and reduced motion support
- **Widget SDK Integration**: Optional @happeo/widget-sdk integration for advanced platform features

## 📁 Project Structure

```
widget-spec-template/
├── src/
│   ├── index.ts           # Widget entry point and web component registration
│   ├── Widget.ts          # Main widget implementation with Happeo SDK integration
│   ├── types.ts           # TypeScript interfaces and type definitions
│   └── styles/
│       └── main.css       # Happeo design tokens and component styles
├── public/
│   └── index.html         # Development environment with live testing
├── package.json           # Dependencies and scripts
├── tsconfig.json          # TypeScript configuration
├── vite.config.ts         # Vite build configuration
└── README.md             # This documentation
```

## 🛠 Quick Start

### Prerequisites

- Node.js 18+
- npm or yarn

### Installation

1. **Clone or download this template**

   ```bash
   git clone <repository-url>
   cd widget-spec-template
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   yarn install
   ```

3. **Start development server**

   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open development environment**

   Navigate to `http://localhost:8080` to see the interactive development environment with live widget demos.

### Development Commands

```bash
# Start local development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Type checking
npm run type-check

# Lint code
npm run lint
```

### 📦 Library Development Mode

For integration with Happeo platform development, the template supports library serving with hot reloading:

```bash
# Build widget as library with file watching
npm run dev:lib

# Start development server for library testing
npm run dev:serve
```

#### Library Mode Features

- **Hot Reloading**: Automatic rebuilds when source files change
- **CORS Headers**: Proper headers for cross-origin requests from Happeo platform
- **Library Bundle**: IIFE format compatible with Happeo widget loading
- **External Dependencies**: React, ReactDOM, and UI Kit externalized for platform integration

#### Usage with Happeo Platform

1. **Start library development server:**

   ```bash
   npm run dev:lib
   ```

2. **In your Happeo instance development settings, configure:**

   - **Widget Bundle URL**: `http://localhost:8081/dist/bundle.iife.js`
   - **Widget Styles URL**: `http://localhost:8081/dist/style.css`

3. **Test library loading:**
   Open `http://localhost:8081/lib-dev.html` to verify the widget loads correctly

4. **Development workflow:**
   - Make changes to your widget code
   - Files automatically rebuild with watch mode
   - Refresh Happeo development environment to see changes
   - Or use the test page for quick iteration

#### Library vs Local Development

| Mode            | Command           | Use Case                     | Port | Output                      |
| --------------- | ----------------- | ---------------------------- | ---- | --------------------------- |
| **Local Dev**   | `npm run dev`     | Widget development & testing | 8080 | SPA with test environment   |
| **Library Dev** | `npm run dev:lib` | Happeo platform integration  | 8081 | IIFE bundle with hot reload |
| **Production**  | `npm run build`   | Final deployment             | -    | Optimized library bundle    |

## 🏗 Widget Development

### Basic Widget Structure

Your widget is implemented in `src/Widget.ts`. The main class provides:

- **Settings Management**: Load and save widget configuration
- **Edit Mode Support**: Interactive controls for widget customization
- **User Context**: Access to current Happeo user information
- **Design Token Integration**: Automatic styling with Happeo design system
- **Event Handling**: User interaction and platform integration

### Example Widget Implementation

```typescript
import { Widget } from "./Widget";

// The widget automatically handles:
// - Web component registration
// - Props management (user, mode, settings)
// - Edit mode controls
// - Design token application
// - Error handling and notifications
```

### TypeScript Interfaces

The template includes comprehensive type definitions in `src/types.ts`:

```typescript
interface WidgetProps {
  uniqueId: string;
  mode: "view" | "edit";
  user?: HappeoUser;
  editMode?: EditModeConfig;
}

interface WidgetSettings {
  title?: string;
  description?: string;
  [key: string]: any;
}

interface HappeoUser {
  id: string;
  displayName: string;
  email: string;
}
```

## 🎨 Styling with Design Tokens

The template includes comprehensive Happeo design tokens. For pages development, prefer `--pages-v2-*` tokens:

### Using Design Tokens

```css
.my-widget {
  /* Pages V2 Tokens (Preferred for Pages) */
  font-family: var(--pages-v2-body-font-family);
  font-size: var(--pages-v2-body-font-size);
  color: var(--pages-v2-body-lightColor);
  background: var(--pages-v2-widget-background-color);
  padding: var(--pages-v2-widget-padding);
  border-radius: var(--pages-v2-widget-border-radius);

  /* Foundation Tokens (Core System) */
  margin: var(--space-md);
  box-shadow: var(--box-shadow-shadow100);
  transition: var(--transition-button);
  border: 1px solid var(--color-divider);
}

.my-widget-header {
  /* Widget Header Specific */
  font: var(--font-widget-header-branded);
  color: var(--pages-v2-widgetheader-lightColor);
  font-weight: var(--pages-v2-widgetheader-font-weight);
}
```

### Available Token Categories

#### Pages V2 Tokens (Pages Development)

- **Widget Tokens**: `--pages-v2-widget-padding`, `--pages-v2-widget-background-color`, `--pages-v2-widget-border-radius`
- **Typography**: `--pages-v2-widgetheader-font-family`, `--pages-v2-body-font-size`, `--font-widget-header-branded`
- **Colors**: `--pages-v2-widgetheader-lightColor/darkColor`, `--pages-v2-body-lightColor/darkColor`

#### Foundation Tokens (Core System)

- **Spacing**: `--space-xs` (4px), `--space-sm` (8px), `--space-md` (16px), `--space-lg` (24px), `--space-xl` (32px)
- **Colors**: `--color-gray900`, `--color-surface`, `--color-divider`, `--color-active-primary`
- **Border Radius**: `--radius-sm` (2px), `--radius-md` (4px), `--radius-lg` (6px), `--radius-xl` (8px)
- **Shadows**: `--box-shadow-shadow100`, `--box-shadow-shadow200`, `--box-shadow-shadow300`
- **Transitions**: `--transition-button`
- **Font Weights**: `--font-weight-regular` (400), `--font-weight-medium` (500), `--font-weight-bold` (700)

### Dark Theme Support

Happeo's design tokens automatically support dark theme through light-dark() CSS functions and theme-aware tokens:

```css
/* Tokens automatically switch based on theme */
color: var(--pages-v2-body-lightColor); /* Light theme color */
/* or */
color: var(--pages-v2-body-darkColor); /* Dark theme color */
```

## 🔧 Configuration

### Vite Configuration

The `vite.config.ts` handles external dependencies and build optimization:

```typescript
export default defineConfig({
  // External dependencies provided by Happeo platform
  build: {
    lib: {
      entry: resolve(__dirname, "src/index.ts"),
      name: "HappeoCustomWidget",
      format: "iife",
    },
    rollupOptions: {
      external: [
        "react",
        "react-dom",
        "@happeouikit/button",
        "@happeouikit/form",
        // ... other Happeo UI kit packages
      ],
    },
  },
});
```

### TypeScript Configuration

The `tsconfig.json` provides modern TypeScript configuration:

- **Strict Mode**: Full type checking enabled
- **ES2020 Target**: Modern JavaScript features
- **Path Mapping**: Clean imports with `@/*` aliases
- **DOM Types**: Web APIs and DOM manipulation support

## 📱 Edit Mode Integration

The template provides edit mode support following Happeo platform standards:

### Settings Interface Standards

**Important**: Widgets must NOT implement custom settings UI. All configuration is handled through Happeo's platform settings interface.

- **Visual Indicators**: Edit mode shows borders, overlays, and edit indicators only
- **Platform Settings**: Configuration managed via `widgetApi.declareSettings()`
- **Real-time Updates**: Settings changes applied through SDK callback functions
- **No Custom Forms**: Widgets shall not render settings inputs, forms, or controls

### Settings Management

```typescript
// Declare settings schema - handled by Happeo platform
await widgetApi.declareSettings(WIDGET_SETTINGS, (settings: WidgetSettings) => {
  this.settings = settings;
  this.render(); // Re-render with new settings
});
```

## 🌐 Happeo SDK Integration

### Optional SDK Usage

The template supports the @happeo/widget-sdk for advanced features:

```typescript
// Uncomment in Widget.ts to enable SDK features
import { getWidgetAPI } from '@happeo/widget-sdk';

private async initializeAPI(): Promise<void> {
  this.api = await getWidgetAPI();
  // Use SDK methods for enhanced platform integration
}
```

### SDK Capabilities

When enabled, the SDK provides:

- **Settings Persistence**: Save/load widget configuration
- **User Management**: Enhanced user context and permissions
- **Platform Integration**: Deep Happeo platform features
- **Analytics**: Widget usage tracking and insights

## 🧪 Development Environment

### Live Development Interface

The `public/index.html` provides a comprehensive development environment:

- **Live Widget Demos**: View and edit mode examples
- **Interactive Controls**: Test different props and settings
- **Theme Toggle**: Test light/dark mode compatibility
- **Development Tools**: Error testing, API simulation, settings export
- **Console Output**: Real-time logging and debugging

### Testing Features

- **Error Handling**: Test widget error scenarios
- **Notifications**: Test success/error user feedback
- **API Simulation**: Mock API calls with success/failure scenarios
- **Settings Export**: Export widget configuration for testing
- **Responsive Testing**: Mobile and desktop viewport testing

## 📦 Building for Production

### Build Process

```bash
# Create optimized production build
npm run build

# Output files in dist/
# - HappeoCustomWidget.iife.js (main bundle)
# - style.css (extracted styles)
```

### Deployment to Happeo

1. **Build the widget**

   ```bash
   npm run build
   ```

2. **Upload to Happeo Admin**

   - Navigate to Happeo Admin → Custom Widgets
   - Upload the generated JavaScript file from `dist/`
   - Configure widget settings and permissions

3. **Widget Registration**

   The widget automatically registers as `<happeo-custom-widget>` web component with these attributes:

   - `unique-id`: Widget instance identifier
   - `mode`: 'view' or 'edit' mode

## 🔍 Browser Compatibility

### Supported Browsers

- **Modern Browsers**: Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- **Web Components**: Uses standard Custom Elements API
- **ES Modules**: Modern JavaScript module system
- **CSS Custom Properties**: Full design token support

### Polyfills

The template uses modern web standards. For legacy browser support, consider:

- Web Components polyfill for older browsers
- CSS custom properties polyfill if needed

## 🤝 Contributing

### Code Style

- **TypeScript**: Strict type checking enabled
- **ESLint**: Configured for code quality
- **Prettier**: Consistent code formatting
- **Naming**: Use camelCase for variables, PascalCase for classes

### Development Workflow

1. Make changes to source files
2. Test in development environment (`npm run dev`)
3. Run type checking (`npm run type-check`)
4. Build and test production bundle (`npm run build && npm run preview`)
5. Update documentation as needed

## 📚 Examples and Recipes

### Adding New Settings

```typescript
// 1. Update types in src/types.ts
interface WidgetSettings {
  title?: string;
  description?: string;
  customSetting?: string; // Add new setting
}

// 2. Add UI in renderEditControls() method
private renderEditControls(): string {
  return `
    <!-- existing controls -->
    <div class="setting-group">
      <label for="custom-setting">Custom Setting:</label>
      <input
        type="text"
        id="custom-setting"
        value="${this.settings.customSetting || ''}"
        data-setting="customSetting"
      >
    </div>
  `;
}
```

### Custom API Integration

```typescript
// Add your API client
class MyApiClient {
  async fetchData(params: any) {
    // Your API implementation
  }
}

// Use in widget
private async loadData(): Promise<void> {
  try {
    const data = await this.apiClient.fetchData(this.settings);
    this.updateDisplay(data);
  } catch (error) {
    this.showNotification('Failed to load data', 'error');
  }
}
```

### Custom Styling

```css
/* Add to src/styles/main.css */
.my-custom-component {
  background: var(--happeo-color-primary);
  padding: var(--happeo-spacing-lg);
  border-radius: var(--happeo-border-radius-lg);

  /* Custom properties for your component */
  --my-component-border: 2px solid var(--happeo-color-border-primary);

  border: var(--my-component-border);
}
```

## 🆘 Troubleshooting

### Common Issues

**Build Errors**

- Ensure Node.js 18+ is installed
- Clear `node_modules` and reinstall dependencies
- Check for TypeScript errors with `npm run type-check`

**Widget Not Loading**

- Verify web component registration in browser developer tools
- Check for JavaScript errors in browser console
- Ensure all external dependencies are available in Happeo environment

**Styling Issues**

- Verify CSS custom properties are loaded
- Check for conflicting styles in browser developer tools
- Test with both light and dark themes

**TypeScript Errors**

- Update type definitions in `src/types.ts`
- Check import paths and module resolution
- Verify external dependencies are properly typed

### Getting Help

1. **Check Browser Console**: Look for JavaScript errors and warnings
2. **Development Environment**: Use the built-in testing tools in `public/index.html`
3. **TypeScript Checking**: Run `npm run type-check` for type issues
4. **Build Analysis**: Use `npm run build` to identify bundling problems

## 📋 License

This template is provided as-is for Happeo widget development. Customize according to your project needs and organizational requirements.

---

**Happy Widget Building! 🎉**

For questions and support, refer to the Happeo developer documentation or contact your Happeo administrator.
