'use client';

import BtmNav from "@/components/BtmNav";
import { DbTitle } from "@/components/DbTitle";
import DoodleRequestForm from "@/components/DoodleRequestForm";
import { Header } from "@/components/Header";
import LinkItem from "@/components/LinkItem";
import { BoilFilter } from "@oreo-design/doodle-icons";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-start font-sans">
      <BoilFilter id="boil" /> 
      <main className="w-full overflow-hidden">
        <header className="flex justify-center pt-4">
          <DbTitle size="small" />
        </header>
        <section className="mx-auto w-full max-w-xl px-4">
          <Header title="happy to doodle for you!" />
          <div className="my-5 space-y-6 text-center">
            <p>
              kindly fill out this form if you’d like to get your photobooth strip doodled!
              it can take up to <strong>2 days for your strip to be delivered</strong> (via email) ♥
            </p>
          </div>
        </section>
        <DoodleRequestForm />
        <BtmNav />
        <LinkItem />
      </main>
    </div>
  );
}
