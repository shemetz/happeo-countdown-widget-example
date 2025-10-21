/**
 * TypeScript type definitions for Happeo custom widgets
 *
 * These interfaces provide type safety and IntelliSense support
 * for developing custom widgets within the Happeo platform.
 */

/**
 * Props passed to the widget from the Happeo platform
 */
export interface WidgetProps {
  /** Unique identifier for this widget instance */
  uniqueId: string;

  /** Current widget mode - 'view' for display, 'edit' for configuration */
  mode: "view" | "edit";
}

/**
 * Widget settings/configuration object
 */
export interface WidgetSettings {
  /** Example setting: title */
  title?: string;
}

export {};
