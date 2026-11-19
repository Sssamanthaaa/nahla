import { useState } from "react";
import content from "../content.js";

// A photo plate. Shows the real image once content.js names a file that exists in public/images,
// and the numbered placeholder until then.
export default function Photo({ id, alt, label, className = "", style }) {
  const file = content.images[id];
  const [loaded, setLoaded] = useState(false);
  const src = file ? `${import.meta.env.BASE_URL}images/${file}` : null;
  const cls = ["photo", className, loaded ? "has-img" : ""].filter(Boolean).join(" ");
  return (
    <div className={cls} style={style}>
      {src && (
        <img
          src={src}
          alt={alt}
          onLoad={() => setLoaded(true)}
          onError={() => setLoaded(false)}
          style={loaded ? undefined : { display: "none" }}
        />
      )}
      <span className="ph mono">{label}</span>
    </div>
  );
}
