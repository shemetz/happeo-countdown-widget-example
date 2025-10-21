# Happeo Widget Library Development Guide

This guide explains how to develop Happeo custom widgets with hot reloading and library serving, similar to the webpack-based approach in the old templates.

## 🔄 Development Modes

### 1. Local Development (`npm run dev`)

- **Purpose**: Widget development and testing in isolation
- **URL**: http://localhost:8080
- **Output**: Full SPA with test environment
- **Use Case**: Building and testing widget functionality

### 2. Library Development (`npm run dev:lib`)

- **Purpose**: Integration with Happeo platform development
- **URL**: http://localhost:8081/dist/bundle.iife.js
- **Output**: IIFE library bundle with hot reloading
- **Use Case**: Testing widget within Happeo platform

## 🚀 Quick Start for Library Development

### Step 1: Build and Serve Widget Library

**Terminal 1 - Build the library:**

```bash
npm run dev:lib
```

**Terminal 2 - Start development server:**

```bash
npm run dev:serve
```

This setup:

- Builds your widget as an IIFE library bundle in watch mode
- Serves the bundle at the correct URLs for Happeo platform
- Enables hot reloading when source files change
- Serves with proper CORS headers for cross-origin requests

### Step 2: Configure Happeo Development Environment

In your Happeo instance development settings:

1. **Navigate to**: Admin → Custom Widgets → Development Mode
2. **Set Widget Bundle URL**: `https://localhost:8080/bundle.js`
3. **Enable Development Mode**: Toggle on

> Note: Styles are automatically inlined into the bundle.js file - no separate CSS file needed!

### Step 3: Test and Iterate

1. **Make changes** to your widget code in `src/`
2. **Watch console** for rebuild notifications
3. **Refresh Happeo page** to see changes
4. **Use browser dev tools** for debugging

## 🛠 Library Development Workflow

### Development Loop

```
Edit Code → Auto Rebuild → Refresh Happeo → See Changes
    ↑                                           ↓
    └── Debug & Fix Issues ←← Test Functionality ←
```

### File Watching

The `dev:lib` command watches these files for changes:

- `src/**/*.ts` - TypeScript source files
- `src/**/*.css` - Style files
- `src/**/*.js` - JavaScript files

### Build Output

- **Bundle**: `dist/bundle.iife.js` - Self-contained widget library
- **Styles**: `dist/style.css` - Compiled CSS with design tokens
- **Source Maps**: `.map` files for debugging

## 🔧 Configuration Details

### Vite Configuration for Library Mode

```typescript
// vite.config.ts highlights for library development
export default defineConfig(({ mode }) => {
  const isLibDev = mode === "library-dev";

  return {
    build: {
      lib: isLibDev
        ? {
            entry: "src/index.ts",
            name: "HappeoWidget",
            formats: ["iife"],
          }
        : undefined,

      rollupOptions: isLibDev
        ? {
            external: ["react", "react-dom", "styled-components"],
            output: {
              globals: {
                react: "React",
                "react-dom": "ReactDOM",
              },
            },
          }
        : {},

      watch: isLibDev ? {} : null, // Enable file watching
    },

    server: {
      port: 8081,
      cors: {
        origin: ["https://*.happeo.com", "https://*.happeoapp.com"],
        credentials: true,
      },
    },
  };
});
```

### External Dependencies

The following dependencies are externalized and provided by Happeo:

- **React**: Available as global `React`
- **ReactDOM**: Available as global `ReactDOM`
- **Styled Components**: Available as global `styled`
- **@happeouikit/\***: Available as global modules

## 🧪 Testing Library Loading

### Using Test Page

Open `lib-dev.html` in your browser:

```bash
# Start library server
npm run dev:lib

# In another terminal, serve test page
npm run dev:serve

# Open http://localhost:8081/lib-dev.html
```

The test page:

- Loads React/ReactDOM from CDN
- Fetches your widget bundle
- Creates widget instances
- Shows loading states and errors

### Manual Testing

You can manually test library loading:

```html
<!-- Mock Happeo platform globals -->
<script src="https://unpkg.com/react@18/umd/react.development.js"></script>
<script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>

<!-- Load your widget -->
<link rel="stylesheet" href="http://localhost:8081/dist/style.css" />
<script src="http://localhost:8081/dist/bundle.iife.js"></script>

<!-- Use the widget -->
<happeo-custom-widget unique-id="test-001" mode="view"></happeo-custom-widget>
```

## 🐛 Troubleshooting

### Widget Not Loading

1. **Check console** for JavaScript errors
2. **Verify CORS** - ensure proper headers
3. **Check bundle URL** - confirm http://localhost:8081/dist/bundle.iife.js loads
4. **Restart dev server** - `Ctrl+C` and `npm run dev:lib` again

### Changes Not Updating

1. **Check file watching** - look for rebuild messages in terminal
2. **Clear browser cache** - hard refresh (Ctrl+Shift+R)
3. **Verify file paths** - ensure you're editing files in `src/`
4. **Check build errors** - look for TypeScript/build errors

### CORS Issues

If you see CORS errors:

1. **Check server config** - verify CORS headers in vite.config.ts
2. **Use proper protocol** - ensure http:// (not https://) for localhost
3. **Check Happeo settings** - confirm development URLs are correct

### Performance Issues

For better development performance:

1. **Use source maps** - enabled by default for debugging
2. **Minimize external deps** - leverage Happeo platform globals
3. **Watch specific files** - customize file watching patterns if needed

## 📝 Best Practices

### Development Workflow

1. **Start with local dev** (`npm run dev`) to build functionality
2. **Switch to library dev** (`npm run dev:lib`) for platform integration
3. **Test thoroughly** in both environments
4. **Use TypeScript** for better development experience

### Code Organization

1. **Keep business logic** in `src/Widget.ts`
2. **Define types** in `src/types.ts`
3. **Style with design tokens** in `src/styles/main.css`
4. **Register web component** in `src/index.ts`

### Performance Optimization

1. **Externalize dependencies** - use Happeo platform globals
2. **Tree shake unused code** - keep imports minimal
3. **Optimize bundle size** - check `dist/bundle.iife.js` size
4. **Use efficient CSS** - leverage design tokens for consistency

## 🚀 Production Deployment

When ready for production:

```bash
# Build optimized production bundle
npm run build

# Output will be in dist/
# - bundle.iife.js (optimized)
# - style.css (minified)
# - source maps for debugging
```

Upload these files to your CDN or hosting service and update the Happeo widget configuration with production URLs.
