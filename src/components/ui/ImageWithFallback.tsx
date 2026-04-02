"use client";

import { useState } from "react";
import Image, { ImageProps } from "next/image";

interface ImageWithFallbackProps extends Omit<ImageProps, "src"> {
  src: string | null | undefined;
  fallbackSrc?: string;
}

// Simple SVG placeholder as data URL to avoid external network requests
const DEFAULT_FALLBACK = `data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300' viewBox='0 0 300 300'%3E%3Crect fill='%23f0f0f0' width='300' height='300'/%3E%3Ctext x='50%25' y='50%25' font-family='sans-serif' font-size='14' fill='%23999' text-anchor='middle' dy='.3em'%3ENo Image%3C/text%3E%3C/svg%3E`;

/**
 * Image component with graceful fallback
 * Shows a placeholder when the image fails to load
 */
const ImageWithFallback = ({
  src,
  alt,
  fallbackSrc = DEFAULT_FALLBACK,
  ...props
}: ImageWithFallbackProps) => {
  const [hasError, setHasError] = useState(false);

  const handleError = () => {
    setHasError(true);
  };

  // If no src provided or error occurred, use fallback
  const finalSrc = hasError || !src ? fallbackSrc : src;

  return <Image {...props} src={finalSrc} alt={alt} onError={handleError} />;
};

export default ImageWithFallback;
