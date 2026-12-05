import InfoPageLayout from "@/components/InfoPageLayout";
import { DoodleIcon } from "@oreo-design/doodle-icons";

export default function PolicyPage() {
  return (
    <InfoPageLayout
      title="POLICY"
      titleAlign="left"
      titleIcon={<DoodleIcon name="signature" boilId="boil" size={40} className="shrink-0" />}
    >
      <div className="space-y-5 text-justify text-xs leading-[1.5] tracking-[0.2px] text-stone-800 sm:space-y-7 sm:text-sm lg:text-base">
        <p>
          Any and all the photos you take are never stored on a database, only
          locally on your own device. Once you reload / leave the page, your
          photos cannot be recovered.
        </p>
        <p>
          *If you wish to receive a doodle, your consent is required to store
          the images.
        </p>
      </div>
    </InfoPageLayout>
  );
}
