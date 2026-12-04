"use client";

import { useEffect, useSyncExternalStore } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { BoilFilter, DoodleIcon } from "@oreo-design/doodle-icons";
import Button from "@/components/Button";
import {
  clearStrip,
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

const getServerStripSnapshot = () => null;

export default function Voila() {
  const router = useRouter();
  const stripUrl = useSyncExternalStore(
    subscribeToStrip,
    getStripSnapshot,
    getServerStripSnapshot,
  );

  useEffect(() => {
    if (!stripUrl) router.replace("/booth");
  }, [router, stripUrl]);

  function startOver() {
    clearStrip();
  }

  if (!stripUrl) return null;

  return (
    <div className="mx-auto w-full max-w-[560px] px-4">
      <BoilFilter id="boil" />
      <div className="relative mx-auto w-full" style={{ aspectRatio: "401 / 420" }}>
        <div className="absolute left-[20.4%] top-[11.9%] z-0 flex h-[77%] w-[61.7%] items-center justify-center overflow-hidden bg-[#ebe9e4]">
          <Image
            src={stripUrl}
            fill
            unoptimized
            alt="Your finished photo strip"
            className="z-10 object-contain p-2"
          />
        </div>
      </div>

      <div className="mt-8 flex flex-wrap justify-center gap-4">
        <a
          href={stripUrl}
          download="doodlebooth-strip.jpg"
          aria-label="Download your photo strip"
          className="px-4 py-3 text-sm tracking-[4px] text-stone-800 transition-transform active:translate-y-[3px] active:shadow-none"
        >
          <DoodleIcon name="download" boilId="boil" draw size={32} />
        </a>
        <Button onClick={() => router.push("/doodleme")}>
          doodle it
        </Button>
        <button
          type="button"
          onClick={startOver}
          aria-label="Start another photo strip"
          className="cursor-pointer"
        >
          <DoodleIcon name="undo" boilId="boil" draw size={32} />
        </button>
      </div>
    </div>
  );
}
