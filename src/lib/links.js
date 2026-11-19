import content from "../content.js";

// A link from content.js opens in a new tab; without one it falls back to the "Find me" panel.
export function linkProps(name) {
  const l = content.links[name];
  return l && l.url ? { href: l.url, target: "_blank", rel: "noopener" } : { href: "#find" };
}
