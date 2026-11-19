import content from "../content.js";

// Wording from content.js wins; the draft wording is the fallback.
export const t = (key, fallback) => content.text[key] || fallback;
