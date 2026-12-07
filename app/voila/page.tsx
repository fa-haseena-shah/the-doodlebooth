"use client";

import { DbTitle } from "@/components/DbTitle";
import { Header } from "@/components/Header";
import Voila from "@/components/Voila";

export default function Page() {
  return (
    <div
      data-page="voila"
      className="flex min-h-dvh w-full flex-col items-center justify-start bg-[#EBE9E2] font-sans"
    >
      <main className="min-h-dvh w-full overflow-hidden bg-[#EBE9E2]">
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
