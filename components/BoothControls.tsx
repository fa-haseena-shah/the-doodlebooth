import type { ColorMode } from "./composeStrip";

type Props = {
  stripCount: number;
  onStripCount: (n: number) => void;
  colorMode: ColorMode;
  onColorMode: (m: ColorMode) => void;
  canStart: boolean;
  onStart: () => void;
  disabled?: boolean; // locks the dial and switch (e.g. during countdown)
};

// Needle points left; positive = rotates up, negative = rotates down
const NEEDLE_ANGLE: Record<number, number> = { 1: 35, 2: 0, 3: -35 };

export default function BoothControls({ stripCount, onStripCount, colorMode, onColorMode, canStart, onStart, disabled }: Props) {
  const label = "text-sm tracking-wide";

  return (
    <div className="mt-8 grid grid-cols-3 items-start justify-items-center gap-4">
      {/* dial: click to cycle 1 -> 2 -> 3 */}
      <div className="flex flex-col items-center gap-5">
        <div className="relative">
          <span className="absolute -left-4 -top-1 text-sm font-bold">1</span>
          <span className="absolute -left-5 top-1/2 -translate-y-1/2 text-sm font-bold">2</span>
          <span className="absolute -bottom-1 -left-4 text-sm font-bold">3</span>
          <button
            type="button"
            disabled={disabled}
            onClick={() => onStripCount(stripCount === 3 ? 1 : stripCount + 1)}
            aria-label={`Photos per strip: ${stripCount}. Press to change.`}
            className="relative size-[78px] cursor-pointer rounded-full border-2 border-stone-800 bg-eggshell disabled:opacity-50"
          >
            <span
              className="absolute right-1/2 top-1/2 h-[3px] w-[40%] origin-right rounded bg-stone-800 transition-transform duration-200"
              style={{ transform: `translateY(-50%) rotate(${NEEDLE_ANGLE[stripCount]}deg)` }}
            />
          </button>
        </div>
        <span className={label}>choose strip</span>
      </div>

      {/* switch: left = color, right = black & white */}
      <div className="flex flex-col items-center gap-5">
        <button
          type="button"
          role="switch"
          aria-checked={colorMode === "bw"}
          aria-label="Black and white"
          disabled={disabled}
          onClick={() => onColorMode(colorMode === "bw" ? "color" : "bw")}
          className="relative h-[52px] w-[112px] cursor-pointer border-2 border-stone-800 bg-white shadow-[4px_4px_0_0_#292524] disabled:opacity-50"
        >
          <span
            className={`absolute left-[6px] top-[6px] size-[36px] border-2 border-stone-800 bg-eggshell transition-transform duration-200 ${
              colorMode === "bw" ? "translate-x-[60px]" : ""
            }`}
          />
        </button>
        <span className={label}>color mode</span>
      </div>

      {/* push to start (two buttons like a real booth; both start) */}
      <div className="flex flex-col items-center gap-5">
        <div className="flex gap-2">
          {[0, 1].map((i) => (
            <button
              key={i}
              type="button"
              disabled={!canStart}
              onClick={onStart}
              aria-label="Start"
              aria-hidden={i === 1}
              tabIndex={i === 1 ? -1 : 0}
              className="size-[42px] cursor-pointer border-2 border-stone-800 bg-eggshell shadow-[0_4px_0_0_#292524] active:translate-y-[3px] active:shadow-none disabled:opacity-50"
            />
          ))}
        </div>
        <span className={label}>push to start</span>
      </div>
    </div>
  );
}