import React from 'react'

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement>;

export default function Button({className = '', children, ...props}: ButtonProps) {
  return (
    <button
      className={`bg-eggshell border-2 rounded-sm border-stone-800 p-3 cursor-pointer object-contain md:object-cover ${className}`}
      {...props}>
      <div style={{ filter: 'url(#boil)' }} className='font-fa text-[12px] [-webkit-text-stroke:1px_#292524] tracking-[4px] lg:text-[13px]'>
        {children}
      </div>
    </button>
  );
}
