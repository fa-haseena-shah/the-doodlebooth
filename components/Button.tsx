import React from 'react'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "default" | "secondary";
};

export default function Button({
  className = "",
  children,
  variant = "default",
  ...props
}: ButtonProps) {
  const variantClass =
    variant === "secondary" ? "bg-stone-800 text-eggshell" : "bg-eggshell";
  const labelClass = variant === "secondary" ? "text-eggshell" : "";

  return (
    <button
      className={`${variantClass} border-2 rounded-sm border-stone-800 p-3 cursor-pointer object-contain md:object-cover ${className}`}
      {...props}>
      <div
        style={{
          filter: "url(#boil)",
          WebkitTextStroke:
            variant === "secondary" ? "1.3px" : "1.5px #292524",
        }}
        className={`font-fa text-[12px] tracking-[4px] lg:text-[13px] ${labelClass}`}
      >
        {children}
      </div>
    </button>
  );
}
