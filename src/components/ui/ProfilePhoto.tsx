import Image from "next/image";
import { SITE_CONFIG } from "@/lib/constants";

type PhotoVariant = "circle" | "rounded";
type PhotoSize = "md" | "lg";

interface ProfilePhotoProps {
  size?: PhotoSize;
  variant?: PhotoVariant;
  src?: string;
  className?: string;
}

const sizes: Record<PhotoSize, string> = {
  md: "h-52 w-44 sm:h-56 sm:w-48",
  lg: "h-52 w-52 sm:h-60 sm:w-60 lg:h-72 lg:w-72",
};

const roundedSizes: Record<PhotoSize, string> = {
  md: "h-64 w-52 sm:h-72 sm:w-56",
  lg: "h-72 w-60 sm:h-80 sm:w-64",
};

export function ProfilePhoto({
  size = "lg",
  variant = "circle",
  src,
  className = "",
}: ProfilePhotoProps) {
  const imageSrc = src ?? SITE_CONFIG.profileImage;
  const dim = size === "lg" ? 320 : 240;
  const isRounded = variant === "rounded";

  if (isRounded) {
    return (
      <div className={`relative mx-auto shrink-0 ${className}`}>
        <div className={`profile-photo-rounded ${roundedSizes[size]}`}>
          <div className="profile-photo-rounded-inner">
            <Image
              src={imageSrc}
              alt={SITE_CONFIG.name}
              fill
              sizes="(max-width: 640px) 208px, 224px"
              className="object-cover object-top"
              unoptimized
            />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={`relative mx-auto shrink-0 ${className}`}>
      <div className="hero-photo-ring p-1 sm:p-1.5">
        <div
          className={`relative overflow-hidden rounded-full bg-background ${sizes[size]}`}
        >
          <Image
            src={imageSrc}
            alt={SITE_CONFIG.name}
            width={dim}
            height={dim}
            priority={size === "lg"}
            className="h-full w-full object-cover object-center"
            unoptimized
          />
        </div>
      </div>
    </div>
  );
}
