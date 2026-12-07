import Image from "next/image";
import InfoPageLayout from "@/components/InfoPageLayout";
import { DoodleIcon } from "@oreo-design/doodle-icons";

const credits = [
  {
    name: "rc-component/form",
    nameHref: "https://www.npmjs.com/package/@rc-component/form",
    detail: "by lia-jia-nan",
    detailHref: "https://github.com/li-jia-nan",
  },
  {
    name: "react-webcam",
    nameHref: "https://www.npmjs.com/package/react-webcam",
    detail: "by mozziemorris",
    detailHref: "https://github.com/mozmorris",
  },
  {
    name: "doodle-icon",
    nameHref: "https://github.com/oreo-design/doodle-icons",
    detail: "by nicole-tangnan",
    detailHref: "https://github.com/nicoletangnan",
  },
  {
    name: "tw-elements",
    nameHref: "https://tw-elements.com/docs/standard/content-styles/animations/",
  },
];

export default function AboutPage() {
  return (
    <InfoPageLayout title="ABOUT + CREDITS" titleIcon={<DoodleIcon name="hearts" boilId="boil" size={40} className="shrink-0" />}>
      <div className="mx-auto w-full mt-5 max-w-70 text-justify text-xs leading-normal tracking-[0.3px] text-stone-800 sm:max-w-[440px] sm:text-sm lg:max-w-[520px] lg:text-base">
        <p>
          Hey! I&apos;m Haseena. A fun-fact about me is that I love photobooths
          and even more, caricatures and doodles. They both feel like such a
          perfect souvenir to capture the memory of a special moment. So, I
          built this project combining the two things I love, with my
          professional interest in building software. I&apos;m still working
          on the filters and trying out new features in customizing the final
          strips. I hope you all love using this website as much as I enjoyed
          building it. Thank you for using DoodleBooth! <span aria-hidden="true">💘</span>&nbsp;<br /><br />
          Read the technical details <a href="https://github.com/fa-haseena-shah/the-doodlebooth"><strong>here</strong></a>.
        </p>
        <Image
          src="/assets/divider.png"
          width={300}
          height={58}
          alt="Divider"
          className="mx-auto my-20 block h-auto w-75"
          style={{ filter: 'url(#boil)' }}
        />
        
      </div>
      <section
        aria-label="Credits"
        className="grid w-full grid-cols-2 justify-items-center gap-x-4 gap-y-5 text-center mb-8 sm:gap-x-8 sm:gap-y-7 lg:grid-cols-4 lg:gap-x-5 lg:gap-y-0"
      >
        {credits.map(({ name, nameHref, detail, detailHref }) => (
          <div key={name}>
            <a
              href={nameHref}
              className="font-semibold text-xs leading-tight hover:underline focus-visible:underline"
            >
              {name}
            </a>
            <a
              href={detailHref}
              className="mt-1 block text-[9px] leading-tight text-stone-400 hover:underline focus-visible:underline sm:text-xs"
            >
              {detail}
            </a>
          </div>
        ))}
      </section>
    </InfoPageLayout>
  );
}
