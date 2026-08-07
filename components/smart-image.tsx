"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";
import PlaceholderTile from "@/components/placeholder-tile";

// Renders a real photo when one exists at `src`, and falls back to the
// styled placeholder if it 404s — so properties can go from placeholder to
// real photography one at a time as Tomi uploads photos, no code changes.
export default function SmartImage({
  placeholderLabel,
  placeholderCaption,
  className,
  ...imageProps
}: ImageProps & { placeholderLabel?: string; placeholderCaption?: string }) {
  const [errored, setErrored] = useState(false);

  if (errored) {
    return <PlaceholderTile label={placeholderLabel} caption={placeholderCaption} className={className} />;
  }

  // eslint-disable-next-line jsx-a11y/alt-text -- `alt` is required by ImageProps and spread via imageProps
  return <Image {...imageProps} className={className} onError={() => setErrored(true)} />;
}
