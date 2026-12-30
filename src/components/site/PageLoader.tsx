import { useEffect, useState } from "react";

/**
 * Premium page loader.
 * Fades out and unmounts automatically after initial mount.
 */
export function PageLoader() {
  const [hidden, setHidden] = useState(false);
  const [removed, setRemoved] = useState(false);

  useEffect(() => {
    const t1 = window.setTimeout(() => setHidden(true), 400);
    const t2 = window.setTimeout(() => setRemoved(true), 900);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  if (removed) return null;

  return (
    <div
      id="page-loader"
      aria-hidden
      className={`page-loader ${hidden ? "is-hidden" : ""}`}
    >
      <div className="page-loader__noise" />

      <div className="page-loader__inner">
        {/* Brand mark */}
        <div className="page-loader__mark">
          <span className="page-loader__mark-bg" />
          <span className="page-loader__mark-text">S</span>
          <span className="page-loader__mark-shimmer" />
        </div>

        {/* Wordmark */}
        <div className="page-loader__wordmark">
          <span>SamX</span>
          <span className="page-loader__wordmark-muted">Studio</span>
        </div>

        {/* Sublabel */}
        <p className="page-loader__sublabel">
          Crafting digital experiences
        </p>

        {/* Progress bar */}
        <div className="page-loader__progress">
          <span className="page-loader__progress-fill" />
        </div>
      </div>

      {/* Cinematic veil that lifts away */}
      <span className="page-loader__veil" />
    </div>
  );
}
