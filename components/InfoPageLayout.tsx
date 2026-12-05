import type { ReactNode } from "react";
import { BoilFilter } from "@oreo-design/doodle-icons";
import { DbTitle } from "@/components/DbTitle";
import { Header } from "@/components/Header";
import BtmNav from "@/components/BtmNav";

type InfoPageLayoutProps = {
  children: ReactNode;
  title: string;
  titleAlign?: "left" | "center";
  titleIcon?: ReactNode;
};

export default function InfoPageLayout({
  children,
  title,
  titleAlign = "center",
  titleIcon,
}: InfoPageLayoutProps) {
  return (
    <div className="flex min-h-screen w-full flex-col items-center justify-start font-inter">
      <BoilFilter id="boil" />
      <header className="flex justify-center pt-4 sm:pt-6">
        <DbTitle size="small" />
      </header>
      <main className="mx-auto flex w-full max-w-[390px] flex-1 flex-col px-4 pb-2 sm:max-w-2xl sm:px-6 md:max-w-3xl lg:max-w-4xl lg:px-8">
        <div className="mx-auto flex w-full max-w-[280px] flex-1 flex-col sm:max-w-[440px] md:max-w-[520px] lg:max-w-[600px]">
          <Header title={title} align={titleAlign} icon={titleIcon} />
          <div className="mt-5 flex-1 sm:mt-8">{children}</div>
        </div>
        <BtmNav />
      </main>
    </div>
  );
}
