"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Webcam from "react-webcam";
import Button from "@/components/Button";
import BoothControls from "./BoothControls";
import { composeStrip, type ColorMode } from "./composeStrip";

type Mode = "take" | "upload";
// idle -> setup -> (capturing) -> result
type Phase = "idle" | "setup" | "capturing" | "result";

const wait = (ms: number) => new Promise((r) => setTimeout(r, ms));

export default function Booth() {
  const webcamRef = useRef<Webcam>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [mode, setMode] = useState<Mode>("take");
  const [phase, setPhase] = useState<Phase>("idle");
  const [stripCount, setStripCount] = useState(3);
  const [colorMode, setColorMode] = useState<ColorMode>("color");
  const [cameraReady, setCameraReady] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [stripUrl, setStripUrl] = useState<string | null>(null);

  const showCamera = mode === "take" && (phase === "setup" || phase === "capturing");
  const canStart = phase === "setup" && (mode === "upload" || cameraReady);

  function choose(next: Mode) {
    setMode(next);
    setPhase("setup");
    setMessage(null);
    setCameraReady(false);
  }

  function reset() {
    setPhase("idle");
    setStripUrl(null);
    setMessage(null);
    setCameraReady(false);
  }

  async function finish(photos: string[]) {
    try {
      setStripUrl(await composeStrip(photos, colorMode));
      setPhase("result");
    } catch {
      setMessage("Something went wrong making your strip. Please try again.");
      setPhase("setup");
    }
  }

  async function start() {
    if (!canStart) return;
    setMessage(null);

    // Upload: the file picker must open from a click, so we open it right here
    if (mode === "upload") {
      fileInputRef.current?.click();
      return;
    }

    // Take: countdown + snap for each frame
    setPhase("capturing");
    const shots: string[] = [];
    for (let i = 0; i < stripCount; i++) {
      for (let n = 3; n > 0; n--) {
        setCount(n);
        await wait(1000);
      }
      setCount(null);
      const shot = webcamRef.current?.getScreenshot();
      if (shot) shots.push(shot);
      await wait(400); // beat to change pose
    }

    if (shots.length < stripCount) {
      setMessage("The camera hiccuped. Please try again.");
      setPhase("setup");
      return;
    }
    await finish(shots);
  }

  async function handleFiles(e: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(e.target.files ?? []);
    e.target.value = ""; // lets the same files be picked again later
    if (files.length === 0) return;

    if (files.length !== stripCount) {
      setMessage(`Please pick exactly ${stripCount} photo${stripCount > 1 ? "s" : ""}.`);
      return;
    }
    const urls = files.map((f) => URL.createObjectURL(f));
    await finish(urls);
    urls.forEach((u) => URL.revokeObjectURL(u));
  }

  return (
    <div className="mx-auto w-full max-w-[440px] px-4">
      {/* frame: sized like your drawing so the percentages below line up */}
      <div className="relative w-full" style={{ aspectRatio: "430 / 542" }}>
        <div className="flex justify-center align-middle relative m-auto w-100%">
            <div className="absolute top-screen-top left-screen-left overflow-hidden z-10 ">
            </div>
            <div id="countdown" className="countdown" aria-live="polite"></div>
            <Image className="pointer-events-none object-fill" width={500} height={500} src="/assets/camera-frame.png" alt="Camera frame"></Image>
        </div>

        {/* the screen: everything that changes lives in here */}
        <div className="absolute left-[5.1%] top-[-5%] z-10 flex h-[93%] w-[90%] items-center justify-center overflow-hidden">
          {phase === "idle" && (
            <div className="flex flex-col gap-4">
              <Button onClick={() => choose("take")}>START</Button>
              <Button onClick={() => choose("upload")}>UPLOAD</Button>
            </div>
          )}

          {showCamera && (
            <>
              <Webcam
                ref={webcamRef}
                audio={false}
                mirrored
                screenshotFormat="image/jpeg"
                screenshotQuality={0.92}
                videoConstraints={{ facingMode: "user", width: { ideal: 1280 }, height: { ideal: 960 } }}
                onUserMedia={() => setCameraReady(true)}
                onUserMediaError={() => {
                  setMessage("Couldn't open the camera. Check permissions, or try Upload.");
                  reset();
                }}
                className={`absolute inset-0 size-full object-cover ${colorMode === "bw" ? "grayscale" : ""}`}
              />
              {!cameraReady && <p className="relative px-6 text-center">Allow camera access to begin…</p>}
              <div
                aria-live="polite"
                className="absolute inset-0 grid place-items-center text-9xl font-bold text-white drop-shadow-lg"
              >
                {count}
              </div>
            </>
          )}

          {phase === "setup" && mode === "upload" && (
            <p className="px-8 text-center">
              Choose your strip size and color mode, then push start to pick {stripCount} photo
              {stripCount > 1 ? "s" : ""}.
            </p>
          )}

          {phase === "result" && stripUrl && (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={stripUrl} alt="Your photo strip" className="max-h-full max-w-full object-contain p-3" />
          )}

          {message && (
            <p role="alert" className="absolute inset-x-4 bottom-3 bg-eggshell p-2 text-center text-sm">
              {message}
            </p>
          )}
        </div>
      </div>

      {phase === "result" && stripUrl ? (
        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href={stripUrl}
            download="doodlebooth-strip.jpg"
            className="cursor-pointer rounded-sm border-2 border-stone-800 bg-eggshell p-3 text-sm tracking-[4px]"
          >
            SAVE
          </a>
          <Button onClick={() => { /* TODO: go to the doodle request form */ }}>DOODLE IT</Button>
          <Button onClick={reset}>AGAIN</Button>
        </div>
      ) : (
        <BoothControls
          stripCount={stripCount}
          onStripCount={setStripCount}
          colorMode={colorMode}
          onColorMode={setColorMode}
          canStart={canStart}
          onStart={start}
          disabled={phase === "capturing"}
        />
      )}

      <input ref={fileInputRef} type="file" accept="image/*" multiple hidden onChange={handleFiles} />
    </div>
  );
}