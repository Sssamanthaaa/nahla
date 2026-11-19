// Turns a CSS declaration string ("grid-column:4/10;--ar:3/4") into a React style object.
// Layout on the collage boards is expressed per piece, so this keeps the markup readable.
export function st(decls) {
  const style = {};
  decls.split(";").forEach((d) => {
    const i = d.indexOf(":");
    if (i < 0) return;
    const key = d.slice(0, i).trim();
    const value = d.slice(i + 1).trim();
    if (!key) return;
    style[key.startsWith("--") ? key : key.replace(/-([a-z])/g, (_, c) => c.toUpperCase())] = value;
  });
  return style;
}
