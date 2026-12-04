"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { MouseEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { BoilFilter, DoodleIcon } from "@oreo-design/doodle-icons";
import Button from "@/components/Button";
import { FRAMES } from "./composeStrip";
import {
  clearStrip,
  STRIP_COUNT_STORAGE_KEY,
  STRIP_STORAGE_EVENT,
  STRIP_STORAGE_KEY,
} from "./stripStorage";

const subscribeToStrip = (onStoreChange: () => void) => {
  window.addEventListener(STRIP_STORAGE_EVENT, onStoreChange);
  return () => window.removeEventListener(STRIP_STORAGE_EVENT, onStoreChange);
};

function getStripSnapshot() {
  try {
    return window.sessionStorage.getItem(STRIP_STORAGE_KEY);
  } catch (error) {
    console.error("Could not load the saved photo strip.", error);
    return null;
  }
}

function getStripCountSnapshot() {
  try {
    return window.sessionStorage.getItem(STRIP_COUNT_STORAGE_KEY);
  } catch (error) {
    console.error("Could not load the saved strip size.", error);
    return null;
  }
}

const getServerStripSnapshot = () => null;

export default function Voila() {
  const router = useRouter();
  const [caption, setCaption] = useState("");
  const [captionSize, setCaptionSize] = useState(36);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const stripUrl = useSyncExternalStore(
    subscribeToStrip,
    getStripSnapshot,
    getServerStripSnapshot,
  );
  const storedStripCount = useSyncExternalStore(
    subscribeToStrip,
    getStripCountSnapshot,
    getServerStripSnapshot,
  );
  const frame = FRAMES[Number(storedStripCount)];
  const captionText = caption.trim();
  const lastSlot = frame?.slots[frame.slots.length - 1];
  const footerY = lastSlot
    ? lastSlot.y + lastSlot.h + (frame.height - lastSlot.y - lastSlot.h) / 2
    : 0;
  const maxCaptionWidth = frame ? frame.width * 0.82 : 0;
  const captionNeedsFit =
    frame !== undefined &&
    captionText.length * captionSize * 0.55 > maxCaptionWidth;
  const printerSlotHeightRatio = 695 / 2362;
  const stripWidthRatio = 0.72;
  const stripTopRatio = printerSlotHeightRatio / 2;
  const stripHeightRatio = frame
    ? stripWidthRatio * (frame.height / frame.width)
    : 0;
  const printerStageHeightRatio = Math.max(
    printerSlotHeightRatio,
    stripTopRatio + stripHeightRatio * 1.02,
  );
  const stripTopPercent = (stripTopRatio / printerStageHeightRatio) * 100;

  useEffect(() => {
    if (!stripUrl || !frame) router.replace("/booth");
  }, [frame, router, stripUrl]);

  function startOver() {
    clearStrip();
  }

  async function downloadStrip(event: MouseEvent<HTMLAnchorElement>) {
    if (!captionText || !frame || !stripUrl) return;
    event.preventDefault();
    setDownloadError(null);

    try {
      const sourceImage = new window.Image();
      sourceImage.src = stripUrl;
      await sourceImage.decode();

      const canvas = document.createElement("canvas");
      canvas.width = frame.width;
      canvas.height = frame.height;
      const context = canvas.getContext("2d");
      if (!context) throw new Error("Canvas not supported");

      context.drawImage(sourceImage, 0, 0, frame.width, frame.height);
      const fontFamily =
        getComputedStyle(document.documentElement)
          .getPropertyValue("--font-family-fa")
          .trim() || "cursive";
      await document.fonts.load(`${captionSize}px ${fontFamily}`);
      context.font = `${captionSize}px ${fontFamily}`;
      context.textAlign = "center";
      context.textBaseline = "middle";
      context.fillStyle = "#292524";
      context.fillText(captionText, frame.width / 2, footerY, maxCaptionWidth);

      const downloadLink = document.createElement("a");
      downloadLink.href = canvas.toDataURL("image/jpeg", 0.92);
      downloadLink.download = "doodlebooth-strip.jpg";
      downloadLink.click();
    } catch (error) {
      console.error("Could not export the captioned photo strip.", error);
      setDownloadError("couldn't prepare the captioned strip. please try again.");
    }
  }

  if (!stripUrl || !frame) return null;

  return (
    <div className="mx-auto w-full max-w-[560px] px-4">
      <BoilFilter id="boil" />
      <div
        className="relative isolate mx-auto w-full max-w-[360px]"
        style={{ aspectRatio: `1 / ${printerStageHeightRatio}` }}
      >
        <div
          className="absolute left-1/2 z-10 -translate-x-1/2"
          style={{
            top: `${stripTopPercent}%`,
            width: `${stripWidthRatio * 100}%`,
            aspectRatio: `${frame.width} / ${frame.height}`,
            zIndex: 1,
          }}
        >
          <svg
            key={stripUrl}
            className="block h-full w-full"
            viewBox={`0 0 ${frame.width} ${frame.height}`}
            preserveAspectRatio="xMidYMid meet"
            role="img"
            data-twe-animation-init=""
            data-twe-animation="[slide-down-in-out]"
            aria-label={
              captionText
                ? `Finished photo strip with caption: ${captionText}`
                : "Your finished photo strip"
            }
          >
            <image href={stripUrl} width={frame.width} height={frame.height} />
            {captionText && (
              <text
                x={frame.width / 2}
                y={footerY}
                textAnchor="middle"
                dominantBaseline="middle"
                fontSize={captionSize}
                textLength={captionNeedsFit ? maxCaptionWidth : undefined}
                lengthAdjust={captionNeedsFit ? "spacingAndGlyphs" : undefined}
                fill="#292524"
                style={{
                  filter: "url(#boil)",
                  fontFamily: "var(--font-family-fa)",
                }}
              >
                {captionText}
              </text>
            )}
          </svg>
        </div>
        <Image
          src="/assets/print-slot.png"
          width={2362}
          height={695}
          alt=""
          className="pointer-events-none absolute inset-x-0 top-0 z-0 h-auto w-full"
          style={{ zIndex: 0 }}
        />
      </div>

      <div className="mt-4 space-y-3 border-2 border-stone-800 bg-eggshell p-3">
        <label htmlFor="strip-caption" className="block text-sm font-semibold">
          add text to your strip
        </label>
        <input
          id="strip-caption"
          type="text"
          maxLength={24}
          value={caption}
          onChange={(event) => {
            setCaption(event.target.value);
            setDownloadError(null);
          }}
          placeholder="write a little note"
          className="w-full border-2 border-stone-800 bg-transparent px-3 py-2"
        />
        <div className="flex items-center justify-between text-sm">
          <label htmlFor="caption-size">text size</label>
          <output htmlFor="caption-size">{captionSize}px</output>
        </div>
        <input
          id="caption-size"
          type="range"
          min={20}
          max={64}
          step={2}
          value={captionSize}
          onChange={(event) => setCaptionSize(Number(event.target.value))}
          className="w-full accent-stone-800"
        />
        <p className="text-xs">your text will sit in the center of the strip footer.</p>
        {downloadError && <p role="alert" className="text-sm">{downloadError}</p>}
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={startOver}
          aria-label="Start another photo strip"
          className="cursor-pointer"
        >
          <DoodleIcon name="undo" boilId="boil" draw size={32} />
        </button>
        <Button onClick={() => router.push("/doodleme")}>
          doodle it
        </Button>

        <a
          href={stripUrl}
          download="doodlebooth-strip.jpg"
          onClick={downloadStrip}
          aria-label="Download your photo strip"
          className="px-4 py-3 text-sm tracking-[4px] text-stone-800 transition-transform active:translate-y-[3px] active:shadow-none"
        >
          <DoodleIcon name="download" boilId="boil" draw size={32} />
        </a>
      </div>
    </div>
  );
}
