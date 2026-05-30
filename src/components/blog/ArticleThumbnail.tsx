"use client";

import { useState } from "react";
import Image from "next/image";
import { BookOpen } from "lucide-react";

interface ArticleThumbnailProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
}

export function ArticleThumbnail({
  src,
  alt,
  className = "object-cover transition-transform duration-500 group-hover:scale-105",
  sizes = "(max-width: 768px) 100vw, 33vw",
  priority = false,
}: ArticleThumbnailProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-accent/15 to-gold-muted">
        <BookOpen size={48} className="text-muted" />
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      className={className}
      sizes={sizes}
      unoptimized
      priority={priority}
      onError={() => setFailed(true)}
    />
  );
}
