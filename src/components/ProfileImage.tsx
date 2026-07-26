import React, { useState } from "react";
interface ProfileImageProps {
  src: string;
  alt: string;
  className?: string;
  isHero?: boolean;
  transparent?: boolean;
  objectFit?: "cover" | "contain";
}

export const ProfileImage: React.FC<ProfileImageProps> = ({
  src,
  alt,
  className = "",
  isHero = false,
  transparent = false,
  objectFit = "cover",
}) => {
  const [hasError, setHasError] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <div
      className={`relative overflow-hidden ${transparent ? "" : "bg-zinc-900"} ${className}`}
    >
      {!isLoaded && !hasError && !transparent && (
        <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900 via-zinc-800 to-zinc-900 animate-pulse flex items-center justify-center">
          <span className="text-xs font-mono text-zinc-500">
            Loading image...
          </span>
        </div>
      )}

      {hasError ? (
        // Minimalist Monochromatic AI Vision Avatar Fallback
        <div className="w-full h-full min-h-[220px] flex flex-col items-center justify-center bg-gradient-to-br from-zinc-900 via-zinc-950 to-black p-6 text-center border border-zinc-800 relative group">
          <div className="w-20 h-20 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-3 text-2xl font-bold text-zinc-200 shadow-inner">
            KA
          </div>
          <p className="font-semibold text-zinc-200 text-sm tracking-wide">
            Kashan Abid Magasi
          </p>
          <span className="text-xs font-mono text-teal-400 mt-1 px-2.5 py-0.5 rounded-full bg-teal-950/40 border border-teal-800/40">
            AI/ML Engineer
          </span>
          <div className="absolute top-2 right-2 flex items-center gap-1.5 font-mono text-[10px] text-zinc-500">
            <span className="w-1.5 h-1.5 rounded-full bg-teal-500 animate-ping" />
            CV_SCAN
          </div>
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={isHero ? "eager" : "lazy"}
          decoding="async"
          onLoad={() => setIsLoaded(true)}
          onError={() => setHasError(true)}
          className={`w-full h-full ${objectFit === "contain" ? "object-contain" : "object-cover"} transition-opacity duration-500 ${
            isLoaded ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
    </div>
  );
};
