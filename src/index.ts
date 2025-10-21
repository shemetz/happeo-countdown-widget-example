import { Widget } from "./Widget";
import type { WidgetProps } from "./types";

// This will be generate by the Happeo platform when the widget is registered
const CUSTOM_WIDGET_SLUG = "happeo-custom-widget-slug";
/**
 * Happeo Custom Widget Web Component
 *
 * This web component serves as the bridge between the Happeo platform
 * and your widget implementation. It receives props and renders the widget.
 */
class HappeoCustomWidget extends HTMLElement {
  private widget: Widget | null = null;
  private observer: MutationObserver | null = null;

  static get observedAttributes() {
    return ["uniqueid", "mode"];
  }

  /**
   * Called when the element is connected to the DOM
   */
  connectedCallback(): void {
    this.initializeWidget();
    this.setupAttributeObserver();
  }

  /**
   * Called when the element is disconnected from the DOM
   */
  disconnectedCallback(): void {
    this.cleanup();
  }

  /**
   * Called when observed attributes change
   */
  attributeChangedCallback(
    name: string,
    _oldValue: string,
    newValue: string,
  ): void {
    // Handle attribute changes if needed
    console.log(`Attribute ${name} changed to ${newValue}`);
  }

  /**
   * Initialize the widget with current props
   */
  private initializeWidget(): void {
    try {
      const props = this.getPropsFromAttributes();
      this.widget = new Widget(this, props);
    } catch (error) {
      console.error("Failed to initialize Happeo widget:", error);
      this.showError("Failed to initialize widget");
    }
  }

  /**
   * Update widget with new props
   */
  private updateWidget(): void {
    if (this.widget) {
      const props = this.getPropsFromAttributes();
      this.widget.updateProps(props);
    }
  }

  /**
   * Extract props from element attributes
   */
  private getPropsFromAttributes(): WidgetProps {
    const uniqueId = this.getAttribute("uniqueid") || "";
    const mode = (this.getAttribute("mode") as "view" | "edit") || "view";
    return {
      uniqueId,
      mode,
    };
  }

  /**
   * Setup mutation observer for dynamic attribute changes
   */
  private setupAttributeObserver(): void {
    this.observer = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        if (mutation.type === "attributes" && this.widget) {
          this.updateWidget();
        }
      });
    });

    this.observer.observe(this, {
      attributes: true,
      attributeFilter: HappeoCustomWidget.observedAttributes,
    });
  }

  /**
   * Show error message to user
   */
  private showError(message: string): void {
    this.innerHTML = `
      <div style="
        padding: 1rem;
        background: #fef2f2;
        border: 1px solid #fecaca;
        border-radius: 0.5rem;
        color: #dc2626;
        font-family: system-ui, sans-serif;
      ">
        <strong>Widget Error:</strong> ${message}
      </div>
    `;
  }

  /**
   * Clean up resources
   */
  private cleanup(): void {
    if (this.widget) {
      this.widget.destroy();
      this.widget = null;
    }

    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }

  // Public API methods for external control
  public updateProps(newProps: Partial<WidgetProps>): void {
    if (this.widget) {
      const currentProps = this.getPropsFromAttributes();
      this.widget.updateProps({ ...currentProps, ...newProps });
    }
  }

  public getSettings() {
    return this.widget?.getSettings() || {};
  }

  public setSettings(settings: Record<string, any>): void {
    this.widget?.setSettings(settings);
  }

  public refresh(): void {
    this.cleanup();
    this.initializeWidget();
  }
}

// Register the web component
if (!customElements.get(CUSTOM_WIDGET_SLUG)) {
  customElements.define(CUSTOM_WIDGET_SLUG, HappeoCustomWidget);
}

// Export for external use
export { HappeoCustomWidget };

// Log successful registration
console.log("Happeo Custom Widget registered successfully");
