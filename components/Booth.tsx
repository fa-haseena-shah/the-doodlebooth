"use client";

import { useRef, useState } from "react";
import type { ChangeEvent } from "react";
import Image from "next/image";
import Webcam from "react-webcam";
import { BoilFilter } from '@oreo-design/doodle-icons'
import Button from "@/components/Button";
import BoothControls from "./BoothControls";
import { useRouter } from "next/navigation";
import { composeWithFrame, FRAMES, type ColorMode } from "./composeStrip";
import { saveStrip } from "./stripStorage";

type Mode = "take" | "upload";
type Phase = "idle" | "setup" | "capturing" | "processing";

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export default function Booth() {
  const webcamRef = useRef<Webcam>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  const [mode, setMode] = useState<Mode>("take");
  const [phase, setPhase] = useState<Phase>("idle");
  const [stripCount, setStripCount] = useState(3);
  const [colorMode, setColorMode] = useState<ColorMode>("color");
  const [cameraReady, setCameraReady] = useState(false);
  const [count, setCount] = useState<number | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const showCamera =
    mode === "take" &&
    (phase === "setup" || phase === "capturing" || phase === "processing");
  const canStart = phase === "setup" && (mode === "upload" || cameraReady);

  function choose(next: Mode) {
    setMode(next);
    setPhase("setup");
    setMessage(null);
    setCameraReady(false);
  }

  function reset() {
    setMode("take");
    setPhase("idle");
    setMessage(null);
    setCameraReady(false);
    setCount(null);
  }

  async function finish(photos: string[]) {
    try {
      const result = await composeWithFrame(photos, FRAMES[stripCount], colorMode)
      saveStrip(result, stripCount);
      reset();
      router.push("/voila");
    } catch (error) {
      console.error("Could not create or save the photo strip.", error);
      setMessage("sorry, the machine broke went printing your strip. please try again (its free).");
      setPhase("setup");
    }
  }

  async function start() {
    if (!canStart) return;
    setMessage(null);

    if (mode === "upload") {
      const fileInput = fileInputRef.current;
      if (!fileInput) {
        setMessage("file picker is unavailable...please try again.");
        return;
      }
      fileInput.click();
      return;
    }

    setPhase("capturing");
    setCount(null);
    const shots: string[] = [];

    try {
      for (let photoIndex = 0; photoIndex < stripCount; photoIndex++) {
        for (let remaining = 3; remaining > 0; remaining--) {
          setCount(remaining);
          await wait(1000);
        }

        setCount(null);
        const shot = webcamRef.current?.getScreenshot();
        if (shot) shots.push(shot);

        if (photoIndex < stripCount - 1) {
          await wait(400);
        }
      }
    } catch (error) {
      console.error("Could not capture a photo.", error);
      setCount(null);
      setMessage("something went wrong with the camera.");
      setPhase("setup");
      return;
    }

    if (shots.length !== stripCount) {
      setMessage("camera could not capture you! please try again.");
      setPhase("setup");
      return;
    }
    setPhase("processing");
    await finish(shots);
  }

  async function handleFiles(event: ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    event.target.value = "";
    if (files.length === 0) return;

    if (files.length !== stripCount) {
      setMessage(`you can choose ${stripCount} photo${stripCount === 1 ? "" : "s"}.`);
      return;
    }

    const urls = files.map((file) => URL.createObjectURL(file));
    setPhase("processing");
    try {
      await finish(urls);
    } finally {
      urls.forEach((url) => URL.revokeObjectURL(url));
    }
  }

  return (
    <div className="mx-auto w-full max-w-[560px] px-4">
      <BoilFilter id="boil" />
      <div className="relative mx-auto w-full" style={{ aspectRatio: "401 / 420" }}>
        <div className="absolute left-[20.4%] top-[11.9%] z-0 flex h-[77%] w-[61.7%] items-center justify-center overflow-hidden bg-[#ebe9e4]">
          {showCamera && (
            <Webcam
              ref={webcamRef}
              audio={false}
              mirrored
              screenshotFormat="image/jpeg"
              screenshotQuality={0.92}
              videoConstraints={{
                facingMode: "user",
                width: { ideal: 1280 },
                height: { ideal: 960 },
              }}
              onUserMedia={() => {
                setCameraReady(true);
                setMessage(null);
              }}
              onUserMediaError={() => {
                setCameraReady(false);
                setCount(null);
                setMessage(
                  "you denied camera access? :p",
                );
                setPhase("idle");
              }}
              className={`absolute inset-0 h-full w-full object-cover ${
                colorMode === "bw" ? "grayscale" : ""
              }`}
            />
          )}

          {phase === "idle" && (
            <div className="relative z-10 flex flex-col gap-5">
              <Button variant="secondary"
                onClick={() => choose("take")}
                className="min-w-40"
              >
                TAKE
              </Button>
              <Button variant="secondary"
                onClick={() => choose("upload")}
                className="min-w-40"
              >
                UPLOAD
              </Button>
            </div>
          )}

          {phase === "setup" && mode === "take" && !cameraReady && (
            <p className="relative z-10 px-4 text-center">
              allow camera access to begin…
            </p>
          )}

          {phase === "setup" && mode === "upload" && (
            <p className="relative z-10 px-4 text-center">
              make your selections, then press start to choose {stripCount} photo
              {stripCount === 1 ? "" : "s"}.
            </p>
          )}

          {phase === "capturing" && count !== null && (
            <div
              aria-live="assertive"
              aria-atomic="true"
              className="relative z-10 text-7xl font-bold text-white drop-shadow-[0_2px_8px_#000]"
            >
              {count}
            </div>
          )}

          {phase === "processing" && (
            <p className="relative z-10 bg-eggshell/90 px-3 py-2 text-center">
              printing your photo strip…
            </p>
          )}

          {message && (
            <p
              role="alert"
              className="absolute inset-x-1 bottom-1 z-10 bg-eggshell/95 p-2 text-center text-xs"
            >
              {message}
            </p>
          )}
        </div>

        <Image
          src="/assets/camera-frame.png"
          width={1001}
          height={1020}
          alt=""
          className="pointer-events-none absolute inset-0 z-20 h-full w-full object-fill"
        />
      </div>

      <BoothControls
        stripCount={stripCount}
        onStripCount={setStripCount}
        colorMode={colorMode}
        onColorMode={setColorMode}
        canStart={canStart}
        onStart={start}
        disabled={phase === "capturing" || phase === "processing"}
      />

      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        multiple
        hidden
        onChange={handleFiles}
      />
    </div>
  );
}
