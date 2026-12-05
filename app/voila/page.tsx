"use client";

import { DbTitle } from "@/components/DbTitle";
import { Header } from "@/components/Header";
import Voila from "@/components/Voila";

export default function Page() {
  return (
    <div className="flex flex-col flex-1 items-center justify-start font-sans">
      <main className="w-full min-h-screen bg-[#EBE9E2] overflow-hidden">
        <header className="flex justify-center pt-4">
          <DbTitle size="small" />
        </header>
        <div className="mt-5 mb-10">
          <Header title="nice snap!"/>
        </div>
        <div className="py-6">
          <Voila />
        </div>
      </main>
    </div>
  );
}
