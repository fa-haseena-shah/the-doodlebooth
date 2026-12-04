import type { ColorMode } from "./composeStrip";
import { DoodleIcon, BoilFilter } from '@oreo-design/doodle-icons'

type Props = {
  stripCount: number;
  onStripCount: (n: number) => void;
  colorMode: ColorMode;
  onColorMode: (m: ColorMode) => void;
  canStart: boolean;
  onStart: () => void;
  disabled?: boolean;
};

const NEEDLE_ANGLE: Record<number, number> = { 1: 35, 2: 0, 3: -35 };

export default function BoothControls({ stripCount, onStripCount, colorMode, onColorMode, canStart, onStart, disabled }: Props) {
  const label = "text-[10px] tracking-wide sm:text-xs";

  return (
    <div className="mt-8 grid grid-cols-3 items-start justify-items-center gap-2 sm:gap-4">
      <div className="flex flex-col items-center gap-5">
        <div className="relative flex h-20 items-center justify-center">
          <span className="absolute -left-4 -top-1 text-xs font-mono font-bold sm:text-sm">1</span>
          <span className="absolute -left-5 top-1/2 -translate-y-1/2 text-xs font-mono font-bold sm:text-sm">2</span>
          <span className="absolute -bottom-1 -left-4 text-xs font-mono font-bold sm:text-sm">3</span>
          <button
            type="button"
            style={{ filter: 'url(#boil)' }}
            disabled={disabled}
            onClick={() => onStripCount(stripCount === 3 ? 1 : stripCount + 1)}
            aria-label={`Photos per strip: ${stripCount}. Press to change.`}
            className="relative size-16 -rotate-[1deg] cursor-pointer rounded-[49%_51%_50%_48%] border-4 border-stone-800 bg-eggshell shadow-[2px_3px_0_#292524] transition-transform hover:rotate-0 disabled:cursor-not-allowed disabled:opacity-50 sm:size-[78px]"
          >
            <span
              className="absolute right-1/2 top-1/2 h-[3px] w-[40%] origin-right rounded bg-stone-800 transition-transform duration-200"
              style={{ transform: `translateY(-50%) rotate(${NEEDLE_ANGLE[stripCount]}deg)` }}
            />
          </button>
        </div>
        <span className={label}>choose no. of photos</span>
      </div>

      <div className="flex flex-col items-center gap-5">
        <div className="flex h-20 items-center justify-center">
          <button
            type="button"
            style={{ filter: 'url(#boil)' }}
            role="switch"
            aria-checked={colorMode === "bw"}
            aria-label="Black and white color mode"
            disabled={disabled}
            onClick={() => onColorMode(colorMode === "bw" ? "color" : "bw")}
            className={`relative h-11 w-[88px] -rotate-[0.5deg] cursor-pointer rounded-[5px_3px_6px_4px] border-3 border-stone-800 shadow-[4px_4px_0_#292524] transition-transform hover:rotate-0 disabled:cursor-not-allowed disabled:opacity-50 sm:h-[52px] sm:w-[112px]`}
          >
            <span
              className={`absolute left-[6px] top-[5px] size-8 rounded-[4px_6px_3px_5px] border-3 border-stone-800 bg-white shadow-[1px_1px_0_#292524] transition-transform duration-200 sm:top-[6px] sm:size-[36px] ${
                colorMode === "bw" ? "translate-x-[44px] sm:translate-x-[60px]" : ""
              }`}
              style={{
                background:
                  colorMode === "color"
                    ? "linear-gradient(135deg, #f8c7d8 0%, #f9e6a8 25%, #cde9d2 50%, #c9def8 75%, #e2d0f4 100%)"
                    : undefined,
              }}
            />
          </button>
        </div>
        <span className={label}>color mode</span>
      </div>

      <div className="flex flex-col items-center gap-5">
        <div className="flex h-20 items-center justify-center">
          <button
            type="button"
            disabled={!canStart}
            onClick={onStart}
            aria-label="Start capturing"
            className="grid size-20 shrink-0 cursor-pointer place-items-center p-0 transition-transform active:translate-y-[3px] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <DoodleIcon name="camera" boilId="boil" size={70} />
          </button>
        </div>
        <span className={label}>start capturing</span>
      </div>
    </div>
  );
}