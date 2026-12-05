import InfoPageLayout from "@/components/InfoPageLayout";
import { DoodleIcon } from "@oreo-design/doodle-icons";

const steps = [
  "Click ‘Start’.",
  "Choose between snapping a picture or uploading one of your own!",
  "Choose the number of pictures for the strip by toggling the dial and select between colour or greyscale.",
  "Start clicking your pictures or upload the specified amount of pictures.",
  "Once your photobooth strip is printed, retake it if you wish or download it.",
  "If you’d like to get the photos doodled, fill out the doodle request form.",
];

export default function HelpPage() {
  return (
    <InfoPageLayout title="HELP" titleAlign="left" titleIcon={<DoodleIcon name="circle-question-mark" boilId="boil" size={40} className="shrink-0" />}>
      <div className="space-y-5 text-xs leading-[1.5] tracking-[0.2px] text-stone-800 sm:space-y-7 sm:text-sm lg:text-base">
        <details
          name="help-faq"
          className="group border-b border-stone-800/25 pb-3 last:border-b-0"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800 [&::-webkit-details-marker]:hidden">
            <span>How do I use the website?</span>
            <span
              aria-hidden="true"
              className="shrink-0 text-lg font-normal leading-none transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <ol className="mt-3 list-decimal space-y-1 pl-4 text-justify">
            {steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </details>
        <details
          name="help-faq"
          className="group border-b border-stone-800/25 pb-3 last:border-b-0"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800 [&::-webkit-details-marker]:hidden">
            <span>How long will it take to get my doodle?</span>
            <span
              aria-hidden="true"
              className="shrink-0 text-lg font-normal leading-none transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3">2 days.</p>
        </details>
        <details
          name="help-faq"
          className="group border-b border-stone-800/25 pb-3 last:border-b-0"
        >
          <summary className="flex cursor-pointer list-none items-start justify-between gap-4 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-stone-800 [&::-webkit-details-marker]:hidden">
            <span>Can I select a doodle style?</span>
            <span
              aria-hidden="true"
              className="shrink-0 text-lg font-normal leading-none transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 text-justify">
            Yes! My usual style is black and white with eyes closed. If you want
            any other style, please specify it in the doodle form.
          </p>
        </details>
      </div>
    </InfoPageLayout>
  );
}
