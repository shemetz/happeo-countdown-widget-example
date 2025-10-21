import { SETTING } from "@happeo/widget-sdk/dist/interfaces";

enum SETTINGS_ITEM_TYPE {
  CHECKBOX = "checkbox",
  COLOR = "color",
  DROPDOWN = "dropdown",
  LINK = "help-link",
  NUMBER = "number",
  PARAGRAPH = "paragraph",
  TEXT = "text",
  TOGGLE = "toggle",
  UPLOAD = "upload",
  URL = "url",
}

export const WIDGET_SETTINGS: SETTING[] = [
  {
    placeholder: "title",
    key: "title",
    value: "Placeholder title",
    // @typescript-ignore: Export type item from widget-sdk
    type: SETTINGS_ITEM_TYPE.TEXT,
  },
];
