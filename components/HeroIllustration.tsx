"use client";

import { useEffect, useRef } from "react";

// Match your exported animation's proportions (width / height).
const ART = { width: 576, height: 1040 };

export function HeroIllustration() {
  const videoRef = useRef<HTMLVideoElement>(null);

  // Respect "reduce motion": show the still first frame instead of playing.
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const apply = () => {
      const video = videoRef.current;
      if (!video) return;
      if (query.matches) {
        video.pause();
        video.currentTime = 0;
      } else {
        video.play().catch(() => {});
      }
    };
    apply();
    query.addEventListener("change", apply);
    return () => query.removeEventListener("change", apply);
  }, []);

  return (
    <div
      role="img"
      aria-label="A photo strip and a polaroid that fade between real photos and hand-drawn doodles"
      className="mx-auto w-full max-w-[380px]"
      style={{ aspectRatio: `${ART.width} / ${ART.height}` }}
    >
      <video
        ref={videoRef}
        className="size-full"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        poster="/hero/illustration-poster.png"
        aria-hidden
      >
        <source src="/hero/illustration.webm" type="video/webm" />
        <source src="/hero/illustration.mp4" type="video/mp4" />
      </video>
    </div>
  );
}