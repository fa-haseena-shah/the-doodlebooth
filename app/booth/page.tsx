'use client';

import Booth from "@/components/Booth";
import Button from "@/components/Button";
import { DbTitle } from "@/components/DbTitle";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-start font-sans">
      <main className="w-full overflow-hidden">
        <header className="flex justify-center pt-4">
          <DbTitle size="small" />
        </header>
          <div className="py-6">
            <Booth />
          </div>
      </main>
    </div>
  );
}
