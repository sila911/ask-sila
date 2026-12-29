import { useState } from "react";

export default function AnonymousAvatar({ size = "md", className = "" }) {
  const [imgError, setImgError] = useState(false);

  const sizeClasses =
    size === "sm"
      ? "w-8 h-8 border border-white/70 dark:border-white/15 shadow-sm text-sm"
      : "w-10 h-10 border border-white/80 dark:border-white/20 shadow-md text-lg";

  return (
    <div
      className={`${sizeClasses} rounded-full shrink-0 overflow-hidden bg-gradient-to-br from-slate-100 to-slate-200 dark:from-white/15 dark:to-white/5 flex items-center justify-center select-none ${className}`}
    >
      {imgError ? (
        <span>👻</span>
      ) : (
        <img
          src="/icons/3d/anonymous_avatar_3d.png"
          alt="Anonymous"
          loading="lazy"
          decoding="async"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover pointer-events-none"
        />
      )}
    </div>
  );
}
