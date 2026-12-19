"use client";

import { useState } from "react";

export default function SafeImage({
  src,
  alt,
  style,
  className,
  priority = false,
  fallbackSrc,
  ...imageProps
}) {
  const [failure, setFailure] = useState(null);
  const failed = failure?.src === src && failure.failed;
  const showingFallback = failure?.src === src && failure.fallback;
  const imageSrc = showingFallback ? fallbackSrc : src;

  if (failed || !src || !imageSrc) {
    return (
      <div
        role="img"
        aria-label={alt || undefined}
        aria-hidden={!alt ? "true" : undefined}
        className={className}
        style={{
          ...style,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "linear-gradient(135deg,#10201C,#0B0C0E)",
          color: "#E2CB94",
        }}
      >
        {alt ? <span>{alt}</span> : null}
      </div>
    );
  }

  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      {...imageProps}
      src={imageSrc}
      alt={alt}
      loading={priority ? "eager" : "lazy"}
      fetchPriority={priority ? "high" : "auto"}
      decoding="async"
      onError={() => setFailure(showingFallback ? { src, failed: true } : { src, fallback: true })}
      style={style}
      className={className}
    />
  );
}