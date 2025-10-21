<!--
Sync Impact Report:
Version change: 1.1.1 → 1.2.0
Modified principles:
- I. Component-First Architecture (unchanged)
- II. Modern Build System (unchanged)
- III. Platform Integration Standards → Updated to mandate Happeo settings interface usage, prohibit custom settings views in edit mode
- IV. Development Workflow (unchanged)
- V. Performance & Accessibility (unchanged)
Added sections:
- Settings Interface Standards - mandatory use of Happeo platform settings interface
- Edit Mode Restrictions - prohibition of custom settings UI in edit mode
Removed sections: None
Templates requiring updates:
✅ .specify/templates/spec-template.md - updated edit mode section
✅ .specify/templates/tasks-template.md - reviewed and aligned
✅ .specify/templates/plan-template.md - reviewed and aligned
Root template project updates:
✅ src/Widget.ts - removed custom settings UI rendering in edit mode, updated design tokens
✅ src/styles/main.css - updated to use correct Happeo design tokens (pages-v2 preferred)
✅ index.html - updated development environment to reflect settings interface standards
✅ README.md - updated to reflect new settings approach and correct design tokens
✅ .specify/templates/spec-template.md - updated with comprehensive design token reference
Follow-up TODOs: None
-->

# Happeo Custom Widget Template Constitution

## Core Principles

### I. Component-First Architecture

Every widget MUST be implemented as a self-contained web component using Custom Elements API. Components MUST be independently testable, documented, and follow web standards. Widget implementations MUST have a clear, single purpose - no monolithic components allowed. Prefer composition over inheritance for extensibility.

### II. Modern Build System with Library Development Mode (NON-NEGOTIABLE)

Vite 5+ as the standard build system for all widgets with TypeScript strict mode enabled. Hot module replacement and fast development cycles MUST be supported in both local and library development modes. Bundle optimization for production deployment with IIFE format for Happeo platform compatibility. Library development mode MUST support hot reloading with CORS headers for cross-origin integration testing.

### III. Platform Integration Standards with Mandatory Settings Interface

MUST utilize Happeo design tokens via CSS custom properties (prefer `--pages-v2-*` tokens for pages development, e.g., `--pages-v2-widgetheader-lightColor`, `--pages-v2-widget-padding`, core tokens like `--space-md`, `--color-gray900`) - never bundle platform styles. @happeo/widget-sdk integration REQUIRED for settings persistence and platform API access. MUST support both edit and view modes, but widgets SHALL NOT implement custom settings views in edit mode - all settings MUST be managed through Happeo's platform settings interface via `widgetApi.declareSettings()`. MUST respect uniqueId and mode props from platform, implementing proper web component attribute observation. Edit mode behavior MUST be limited to visual indicators only (e.g., edit borders, placeholder content) without interactive settings controls.

### IV. Development Workflow

Comprehensive development environment with live widget demos in both view and edit modes. Library development mode for Happeo platform integration testing with dual-port setup (library dev on 8080, local dev on 8081). Settings management with real-time updates and persistence. Version control with reproducible builds and proper TypeScript configuration.

### V. Performance & Accessibility

Bundle size monitoring with target <100KB gzipped. MUST implement responsive design using Happeo platform breakpoints and design tokens. Accessibility MUST be implemented by default - support screen readers, keyboard navigation, and focus management. Support for Happeo dark theme via CSS custom properties.

## Technology Stack Requirements

### Mandatory Stack

- **Build System**: Vite 5+ with comprehensive TypeScript configuration (strict mode, ES2020 target)
- **Styling**: CSS with Happeo design tokens via CSS custom properties - specific token format required
- **Widget Format**: Web Components (Custom Elements) with proper attribute observation
- **Development**: Dual development modes (local SPA + library IIFE with hot reload)
- **Widget SDK**: @happeo/widget-sdk for settings management and platform integration

### Testing & Quality Stack

- **Testing**: Vitest for unit tests (configured but implementation required)
- **Code Quality**: ESLint with TypeScript parser (@typescript-eslint/eslint-plugin)
- **Type Safety**: TypeScript strict mode with comprehensive interfaces for widget props and settings

### Optional Dependencies

- **State Management**: Minimal, component-scoped state preferred
- **Utilities**: External libraries only when necessary, prefer platform-provided dependencies

## Development Standards

### Code Quality Gates

- TypeScript strict mode MUST be enabled with comprehensive type definitions
- ESLint configuration implemented with widget-specific rules and accessibility guidelines
- Bundle size monitoring with Vite build analysis
- Web component registration following Happeo platform conventions

### Testing Infrastructure

- Vitest testing environment with jsdom for DOM testing
- Widget SDK mocking for isolated testing
- Test coverage monitoring and reporting
- Automated testing for both unit and integration scenarios

### Widget SDK Integration Requirements

- Settings persistence via `widgetApi.declareSettings()` with callback-based updates (MANDATORY)
- Settings management MUST use Happeo platform interface - no custom settings UI in widgets
- User context access through widget SDK when available
- Platform API integration for advanced features
- Proper error handling and user notifications

### Settings Interface Standards (NON-NEGOTIABLE)

- All widget configuration MUST be handled through Happeo's platform settings interface
- Widgets SHALL NOT render custom settings forms, inputs, or configuration UI in edit mode
- Edit mode visual treatment limited to: borders, overlays, placeholder content, edit indicators
- Settings schema MUST be declared via `widgetApi.declareSettings()` using Happeo SDK settings types
- Real-time settings updates handled through SDK callback functions only

### Development Environment Requirements

- Interactive development interface with live demos (`public/index.html`)
- Theme toggle for light/dark mode testing
- Error simulation and API mocking capabilities
- Settings export/import for testing different configurations
- Mobile and desktop viewport testing tools

### Security & Compliance

- No direct DOM manipulation outside component scope
- CSP-compliant code (no inline scripts/styles)
- Input sanitization for all user-provided content
- Follow Happeo platform security guidelines for widget development

## Governance

Constitution supersedes all other development practices. Amendments require version bumping, documentation updates, and migration plan for existing widgets. Template updates MUST maintain backward compatibility when possible.

### Enforcement

- All widget implementations MUST verify platform integration in library development mode
- Performance MUST be validated in both development modes before production deployment
- Use AI agents with widget-specific guidance for development assistance
- Regular template updates to reflect Happeo platform changes and design token updates

**Version**: 1.2.0 | **Ratified**: 2025-01-20 | **Last Amended**: 2025-10-21
