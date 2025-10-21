import type { WidgetProps, WidgetSettings } from "./types";

import "./styles/main.css";
import { WIDGET_SETTINGS } from "./settings";
// Import Happeo Widget SDK (optional, for advanced features)
import widgetSdk from "@happeo/widget-sdk";
import widgetApi from "@happeo/widget-sdk/src/api";
import type { User } from "@happeo/widget-sdk/dist/interfaces";

/**
 * Main Widget class for Happeo custom widgets
 *
 * This class provides the core functionality for interacting with the Happeo platform,
 * managing widget settings, and rendering the widget UI.
 */
export class Widget {
  private container: HTMLElement;
  private props: WidgetProps;

  // @ts-ignore - Reserved for future Happeo Widget SDK integration
  private _api?: widgetApi;
  private settings: WidgetSettings = {};
  private user?: User;

  constructor(container: HTMLElement, props: WidgetProps) {
    this.container = container;
    this.props = props;

    // Initialize widget API if available
    this.initializeAPI(props.uniqueId);

    // Initialize the widget
    this.init();
  }

  /**
   * Initialize the Happeo Widget API (optional)
   * Uncomment and configure if you need advanced platform features
   */
  private async initializeAPI(id: string): Promise<void> {
    try {
      // Uncomment to use Happeo Widget SDK
      const widgetApi = await widgetSdk.api.init(id);
      this._api = widgetApi as unknown as widgetApi;
      await widgetApi.declareSettings(
        WIDGET_SETTINGS,
        (settings: WidgetSettings) => (
          (this.settings = settings), this.render()
        ),
      );
      this.user = await widgetApi.getCurrentUser();

      this.render();
    } catch (error) {
      console.warn("Failed to initialize widget AP:", error);
    }
  }

  /**
   * Initialize the widget
   */
  private init(): void {
    // Apply base styles
    this.applyStyles();

    // Render the widget
    this.render();
  }

  /**
   * Apply base styles using Happeo design tokens
   */
  private applyStyles(): void {
    this.container.style.cssText = `
      color: var(--pages-v2-body-lightColor, var(--color-gray900, #2b313b));
      background: var(--pages-v2-widget-background-color, var(--color-surface, #ffffff));
      border-radius: var(--pages-v2-widget-border-radius, var(--radius-lg, 6px));
      padding: var(--pages-v2-widget-padding, var(--space-md, 16px));
      box-shadow: var(--box-shadow-shadow100, 0px 1px 4px rgba(0, 0, 0, 0.12));
    `;
  }

  /**
   * Render the widget content
   */
  private render(): void {
    const isEditMode = this.props.mode === "edit";

    this.container.innerHTML = `
      <div class="widget-container ${isEditMode ? "edit-mode" : ""}">
        <header class="widget-header">
          <h2 class="widget-title">${this.getTitle()}</h2>
          ${
            isEditMode
              ? '<div class="edit-indicator">Edit Mode - Configure via Settings Panel</div>'
              : ""
          }
        </header>
        
        <main class="widget-content">
          ${this.renderContent()}
        </main>
      </div>
    `;
  }

  /**
   * Get widget title from settings or default
   */
  private getTitle(): string {
    return this.settings.title || "Happeo Custom Widget";
  }

  /**
   * Render main widget content
   */
  private renderContent(): string {
    // Example content - replace with your widget logic
    const user = this.user;
    const welcomeMessage = user
      ? `Hello, ${user.name.fullName}!`
      : "Hello, Guest!";

    return `
      <div class="welcome-section">
        <p class="welcome-message">${welcomeMessage}</p>
        <p class="description">${
          this.settings.title ||
          "This is a custom Happeo widget built with TypeScript and Vite."
        }</p>
        
        ${this.renderExample()}
      </div>
    `;
  }

  /**
   * Render example content
   */
  private renderExample(): string {
    return `
      <div class="example-content">
        <h3>Widget Features1:</h3>
        <ul>
          <li>✅ TypeScript support with type safety</li>
          <li>✅ Happeo design token integration</li>
          <li>✅ Edit mode support</li>
          <li>✅ Settings management</li>
          <li>✅ User context access</li>
          <li>✅ Modern build system with Vite</li>
        </ul>
        
        <div class="stats">
          <div class="stat-item">
            <span class="stat-label">Widget ID:</span>
            <span class="stat-value">${this.props.uniqueId}</span>
          </div>
          <div class="stat-item">
            <span class="stat-label">Mode:</span>
            <span class="stat-value">${this.props.mode}</span>
          </div>
        </div>
      </div>
    `;
  }

  /**
   * Update widget with new props
   */
  public updateProps(newProps: WidgetProps): void {
    this.props = { ...this.props, ...newProps };
    this.render();
  }

  /**
   * Clean up widget resources
   */
  public destroy(): void {
    // Clear container
    this.container.innerHTML = "";

    // Widget cleanup completed
  }
}
