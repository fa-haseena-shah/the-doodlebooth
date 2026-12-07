"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const ART = { width: 1080, height: 1900 };
const FRAMES = ["/assets/animation-1.png", "/assets/animation-2.png"];
const FRAME_INTERVAL_MS = 350;

export function HeroIllustration() {
  const [frameIndex, setFrameIndex] = useState(0);

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");

    if (query.matches) return;

    const intervalId = window.setInterval(() => {
      setFrameIndex((currentIndex) => (currentIndex + 1) % FRAMES.length);
    }, FRAME_INTERVAL_MS);

    return () => window.clearInterval(intervalId);
  }, []);

  return (
    <div
      role="img"
      aria-label="A photo strip and a polaroid that fade between real photos and hand-drawn doodles"
      className="mx-auto w-full max-w-[380px]"
      style={{ aspectRatio: `${ART.width} / ${ART.height}` }}
    >
      <Image
        key={FRAMES[frameIndex]}
        src={FRAMES[frameIndex]}
        alt=""
        width={ART.width}
        height={ART.height}
        priority
        unoptimized
        className="size-full object-fill"
      />
    </div>
  );
}