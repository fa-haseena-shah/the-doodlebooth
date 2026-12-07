"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import type { MouseEvent } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { BoilFilter, DoodleIcon } from "@oreo-design/doodle-icons";
import Button from "@/components/Button";
import { FRAMES } from "./composeStrip";
import DoodleCaptionBorder from "./DoodleCaptionBorder";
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

function DoodleCircleIcon({ name }: { name: "pencil" | "at-sign" }) {
  return (
    <span className="relative flex h-12 w-12 items-center justify-center">
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full"
        viewBox="0 0 26 25"
        fill="none"
        style={{ filter: "url(#boil)" }}
      >
        <circle cx="12.6573" cy="12.4938" r="11.544" fill="#F5F4EC" />
        <path
          d="M5.77809 3.25734L5.8174 3.22433C6.6648 2.51273 7.62814 2.04615 8.70743 1.82458L8.7575 1.8143L8.80757 1.80403C9.88685 1.58246 10.9663 1.37051 12.0459 1.16817L12.096 1.15879L12.1461 1.1494C13.2257 0.947059 14.3162 0.950266 15.4174 1.15902L15.4685 1.1687L15.5196 1.17839C16.6209 1.38714 17.6189 1.82592 18.5136 2.49474L18.5551 2.52577L18.5966 2.5568C19.4913 3.22561 20.3053 3.96535 21.0386 4.77602L21.0726 4.81363L21.1067 4.85124C21.8399 5.66191 22.4938 6.54406 23.0681 7.4977L23.0948 7.54194L23.1214 7.58618C23.6958 8.53982 24.0456 9.57237 24.1707 10.6839L24.1765 10.7354L24.1824 10.787C24.3075 11.8985 24.2048 12.9785 23.8741 14.0272L23.8587 14.0758L23.8434 14.1245C23.5127 15.1732 23.2265 16.2457 22.9849 17.3421L22.9737 17.393L22.9625 17.4438C22.7208 18.5403 22.1956 19.478 21.3867 20.2571L21.3491 20.2933L21.3116 20.3294C20.5027 21.1086 19.6432 21.8307 18.7331 22.496L18.6909 22.5268L18.6486 22.5577C17.7385 23.2229 16.7228 23.6031 15.6014 23.6981L15.5494 23.7026L15.4974 23.707C14.376 23.802 13.2695 23.8494 12.1779 23.8491L12.1273 23.8491L12.0766 23.8491C10.985 23.8488 9.91022 23.6874 8.85231 23.3649L8.80323 23.35L8.75415 23.335C7.69624 23.0125 6.68657 22.5546 5.72514 21.9613L5.68053 21.9338L5.63593 21.9062C4.6745 21.3129 3.97041 20.4963 3.52367 19.4563L3.50295 19.408L3.48222 19.3598C3.03548 18.3198 2.5014 17.3273 1.87996 16.3822L1.85113 16.3384L1.8223 16.2945C1.20087 15.3494 0.931577 14.3149 1.01443 13.1909L1.01827 13.1388L1.02211 13.0866C1.10496 11.9626 1.23947 10.8524 1.42564 9.7559L1.43428 9.70503L1.44292 9.65416C1.62909 8.55767 2.09314 7.5964 2.83509 6.77035L2.86951 6.73203L2.90393 6.6937C3.64588 5.86765 4.08973 5.2773 4.2355 4.92264L4.24226 4.90619L4.24903 4.88973C4.39479 4.53508 4.89138 4.00195 5.73877 3.29035L5.77809 3.25734Z"
          strokeWidth="1.5"
          stroke="#2A2525"
        />
      </svg>
      <span className="relative z-10">
        <DoodleIcon name={name} boilId="boil" draw size={32} />
      </span>
    </span>
  );
}

export default function Voila() {
  const router = useRouter();
  const [caption, setCaption] = useState("");
  const [captionSize, setCaptionSize] = useState(36);
  const [showCaptionForm, setShowCaptionForm] = useState(false);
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
    event.preventDefault();
    setDownloadError(null);
    if (!frame || !stripUrl) return;

    try {
      let imageBlob: Blob;

      if (captionText) {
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

        imageBlob = await new Promise<Blob>((resolve, reject) => {
          canvas.toBlob(
            (blob) => {
              if (blob) resolve(blob);
              else reject(new Error("Could not encode the photo strip."));
            },
            "image/jpeg",
            0.92,
          );
        });
      } else {
        const response = await fetch(stripUrl);
        if (!response.ok) throw new Error("Could not load the photo strip.");
        imageBlob = await response.blob();
      }

      if (imageBlob.type !== "image/jpeg" || imageBlob.size === 0) {
        throw new Error("The photo strip is not a valid JPEG.");
      }

      const file = new File([imageBlob], "doodlebooth-strip.jpg", {
        type: "image/jpeg",
      });
      const canShareFile =
        window.matchMedia("(pointer: coarse)").matches &&
        typeof navigator.share === "function" &&
        typeof navigator.canShare === "function" &&
        navigator.canShare({ files: [file] });

      if (canShareFile) {
        try {
          await navigator.share({ files: [file], title: "Do you think I should get this doodled?" });
          return;
        } catch (error) {
          if (error instanceof Error && error.name === "AbortError") return;
          console.error("Could not open the photo sharing options.", error);
        }
      }

      const objectUrl = URL.createObjectURL(imageBlob);
      const downloadLink = document.createElement("a");
      downloadLink.href = objectUrl;
      downloadLink.download = "doodlebooth-strip.jpg";
      document.body.appendChild(downloadLink);
      downloadLink.click();
      downloadLink.remove();
      window.setTimeout(() => URL.revokeObjectURL(objectUrl), 60_000);
    } catch (error) {
      console.error("Could not download the photo strip.", error);
      setDownloadError("couldn't download the strip. please try again.");
    }
  }

  if (!stripUrl || !frame) return null;

  return (
    <div className="mx-auto w-full max-w-[680px] px-4">
      <BoilFilter id="boil" />
      <div className="flex justify-center">
        <div className="mx-auto grid w-full max-w-[480px] grid-cols-1 justify-items-center lg:grid-cols-[minmax(48px,1fr)_minmax(0,360px)_minmax(48px,1fr)] lg:items-center">
          <div
            className="relative isolate w-full max-w-[360px] lg:col-start-2 lg:row-start-1"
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
              unoptimized
              className="pointer-events-none absolute inset-x-0 top-0 z-0 h-auto w-full"
              style={{ zIndex: 0, filter: "url(#boil)" }}
            />
          </div>
          <div className="mt-4 flex flex-row justify-center gap-8 lg:col-start-3 lg:row-start-1 lg:mt-0 lg:flex-col">
            <button
              type="button"
              onClick={() => setShowCaptionForm((visible) => !visible)}
              aria-label="Toggle strip caption editor"
              aria-expanded={showCaptionForm}
              aria-controls="strip-caption-form"
              className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800"
            >
              <DoodleCircleIcon name="pencil" />
            </button>
            <a
              href="https://haseenashah.carrd.co/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Haseena Shah's website"
              className="rounded-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800"
            >
              <DoodleCircleIcon name="at-sign" />
            </a>
          </div>
        </div>
      </div>

      <div
        id="strip-caption-form"
        hidden={!showCaptionForm}
        className="relative mx-auto mt-14 w-full max-w-2xl px-3.5 py-3.5 text-stone-800"
      >
        <DoodleCaptionBorder />
        <div className="relative z-10 flex flex-col gap-6 px-5 py-5 sm:gap-8 sm:px-8 sm:py-8">
          <div className="grid grid-cols-[minmax(0,3fr)_minmax(0,2fr)] items-end gap-4 sm:gap-8">
            <div className="space-y-3">
              <label
                htmlFor="strip-caption"
                className="block font-inter text-m font-semibold sm:text-l"
              >
                Caption your strip
              </label>
              <input
                id="strip-caption"
                type="text"
                maxLength={15}
                value={caption}
                onChange={(event) => {
                  setCaption(event.target.value);
                  setDownloadError(null);
                }}
                placeholder=""
                className="w-full border-2 border-stone-800 bg-transparent px-3 py-2 font-inter text-l sm:text-lg"
              />
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-x-2">
                <label
                  htmlFor="caption-size"
                  className="block font-inter text-sm font-semibold sm:text-l"
                >
                  Text size
                </label>
                <output
                  htmlFor="caption-size"
                  className="font-inter text-sm sm:text-lg"
                >
                  {captionSize}px
                </output>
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
                style={{ filter: "url(#boil)" }}
              />
            </div>
          </div>
          {downloadError && (
            <p role="alert" className="font-inter text-sm">
              {downloadError}
            </p>
          )}
        </div>
      </div>

      <div className="mt-20 flex flex-wrap justify-center gap-4">
        <button
          type="button"
          onClick={startOver}
          aria-label="Start another photo strip"
          className="cursor-pointer"
        >
          <DoodleIcon name="undo" boilId="boil" draw size={40} />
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
          <DoodleIcon name="download" boilId="boil" draw size={40} />
        </a>
      </div>
    </div>
  );
}
