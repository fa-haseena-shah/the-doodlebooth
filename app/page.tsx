'use client';

import Image from "next/image";
import Link from 'next/link';
import { DbTitle } from "@/components/DbTitle";
import Button from "@/components/Button";
import BtmNav from "@/components/BtmNav";
import { HeroIllustration } from "@/components/HeroIllustration";
import LinkItem from "@/components/LinkItem";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center font-sans">
      <main className="overflow-hidden">
        <DbTitle />
        <Link href="/take"><Button>take</Button></Link>
        <Link href="/upload"><Button>upload</Button></Link>
        <HeroIllustration />
        <BtmNav />
        <LinkItem />
      </main>
    </div>
  );
}
