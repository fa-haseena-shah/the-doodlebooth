'use client';

import Image from "next/image";
import Link from 'next/link';
import { DbTitle } from "@/components/DbTitle";
import Button from "@/components/Button";
import BtmNav from "@/components/BtmNav";
import { HeroIllustration } from "@/components/HeroIllustration";
import LinkItem from "@/components/LinkItem";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();


  return (
    <div className="flex flex-col flex-1 items-center justify-center ml-8 font-sans">
      <main className="">
        <div className="mt-25 mb-8">
          <DbTitle />
        </div>
        <div className="relative mx-auto w-full max-w-[380px]">
          <HeroIllustration />

          <div className="absolute top-[5%] -left-[5%] z-10 flex w-[35%] flex-col gap-5">
            <Button className="w-full" onClick={() => router.push("/booth")}>
              TAKE
            </Button>
            <Button className="w-full" onClick={() => router.push("/upload")}>
              UPLOAD
            </Button>
          </div>
        </div>
      </main>
      <div className="mt-10">
        <BtmNav />
      </div>
      <LinkItem />
    </div>
  );
}
