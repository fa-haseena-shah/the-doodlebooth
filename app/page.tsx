'use client';

import Image from "next/image";
import Link from 'next/link';
import { DbTitle } from "@/components/DbTitle";
import Button from "@/components/Button";
import BtmNav from "@/components/BtmNav";
import { HeroIllustration } from "@/components/HeroIllustration";
import { useRouter } from "next/navigation";
import { BoilFilter } from "@oreo-design/doodle-icons";
import LinkItem from "@/components/LinkItem";

export default function Home() {
  const router = useRouter();


  return (
    <div className="flex flex-col flex-1 items-center justify-center ml-8 font-sans">
      <BoilFilter id="boil" />
      <main className="">
        <div className="mt-25 mb-8">
          <DbTitle />
        </div>
        <div className="relative mx-auto w-full max-w-[380px]">
          <HeroIllustration />

          <div className="absolute top-[9%] left-[-2%] z-10 flex w-[35%] flex-col gap-5">
            <Button className="w-full" onClick={() => router.push("/booth")}>
              start
            </Button>
          </div>
        </div>
      </main>
      <div className="mt-10">
        <BtmNav />
      </div>
      <LinkItem />
      <div className="flex gap-10 mb-5">
        <a href="https://github.com/fa-haseena-shah/the-doodlebooth">
          <svg xmlns="http://w3.org" width="20" height="20" viewBox="0 0 24 24" fill="#BDBDBD" aria-label="GitHub">
            <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0 0 24 12c0-6.63-5.37-12-12-12z"/>
          </svg>
        </a>
        <a href="https://x.com/haseena2d">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#BDBDBD" className="bi bi-twitter-x" viewBox="0 0 16 16">
            <path d="M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z"/>
          </svg>
        </a>
        <a href="https://x.com/haseena2d">
          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#BDBDBD" className="bi bi-linkedin" viewBox="0 0 16 16">
            <path d="M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z"/>
          </svg>
        </a>
      </div>
      
    </div>
  );
}
