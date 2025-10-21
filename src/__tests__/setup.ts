import { vi } from "vitest";

// Mock the @happeo/widget-sdk for testing
vi.mock("@happeo/widget-sdk", () => ({
  default: {
    api: {
      init: vi.fn().mockResolvedValue({
        declareSettings: vi.fn(),
        getUser: vi.fn().mockResolvedValue({
          id: "test-user",
          displayName: "Test User",
          email: "test@example.com",
        }),
      }),
    },
  },
}));

vi.mock("@happeo/widget-sdk/src/api", () => ({
  default: vi.fn(),
}));

// Mock DOM globals for testing environment
Object.defineProperty(window, "customElements", {
  value: {
    define: vi.fn(),
    get: vi.fn(),
    whenDefined: vi.fn().mockResolvedValue(undefined),
  },
  writable: true,
});

// Mock console methods but allow errors and warnings
const originalConsole = { ...console };
global.console = {
  ...originalConsole,
  log: vi.fn(),
  debug: vi.fn(),
  info: vi.fn(),
  warn: originalConsole.warn,
  error: originalConsole.error,
};
