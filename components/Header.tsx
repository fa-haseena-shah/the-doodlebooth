import type { ReactNode } from "react";

type HeaderProps = {
  title: string;
  align?: "left" | "center";
  icon?: ReactNode;
};

export const Header = ({ title, align = "center", icon }: HeaderProps) => {
  return (
    <div
      className={`mt-13 flex items-center gap-3 ${
        align === "left" ? "justify-start text-left" : "justify-center text-center"
      }`} style={{ filter: 'url(#boil)' }}
    >
      {icon}
      <h1 className="font-fa text-xl tracking-[1px] text-stone-800 [-webkit-text-stroke:0.8px_#292524] md:text-2xl lg:text-2xl">
        {title}
      </h1>
    </div>
  );
};
