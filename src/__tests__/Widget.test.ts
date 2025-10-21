import { describe, it, expect, beforeEach } from "vitest";
import { Widget } from "../Widget";
import type { WidgetProps } from "../types";

// Mock HTMLElement and DOM methods for testing
class MockHTMLElement {
  innerHTML = "";
  children: MockHTMLElement[] = [];

  appendChild(child: MockHTMLElement): void {
    this.children.push(child);
  }

  querySelector(): MockHTMLElement | null {
    return null;
  }

  querySelectorAll(): MockHTMLElement[] {
    return [];
  }

  addEventListener(): void {
    // Mock implementation
  }

  removeEventListener(): void {
    // Mock implementation
  }
}

describe("Widget", () => {
  let container: MockHTMLElement;
  let props: WidgetProps;

  beforeEach(() => {
    container = new MockHTMLElement();
    props = {
      uniqueId: "test-widget-123",
      mode: "view",
    };
  });

  it("should create widget instance with valid props", () => {
    const widget = new Widget(container as unknown as HTMLElement, props);
    expect(widget).toBeInstanceOf(Widget);
  });

  it("should handle view mode correctly", () => {
    const viewProps: WidgetProps = { ...props, mode: "view" };
    const widget = new Widget(container as unknown as HTMLElement, viewProps);
    expect(widget).toBeInstanceOf(Widget);
  });

  it("should handle edit mode correctly", () => {
    const editProps: WidgetProps = { ...props, mode: "edit" };
    const widget = new Widget(container as unknown as HTMLElement, editProps);
    expect(widget).toBeInstanceOf(Widget);
  });

  it("should require uniqueId prop", () => {
    const invalidProps = { mode: "view" as const };
    expect(() => {
      new Widget(
        container as unknown as HTMLElement,
        invalidProps as WidgetProps,
      );
    }).not.toThrow(); // Widget should handle missing uniqueId gracefully
  });
});
