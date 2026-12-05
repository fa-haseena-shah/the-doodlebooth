"use client";

import React from 'react'
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'about', href: '/about' },
  { name: 'help', href: '/help' },
  { name: 'privacy policy', href: '/policy' },
];

export default function BtmNav() {
  const pathname = usePathname();

  return (
    <nav className="mt-5 flex w-full justify-center px-2 py-4 font-inter text-[11px] font-semibold tracking-[1px] text-stone-800 sm:text-xs sm:tracking-[1.5px] md:text-sm md:tracking-[2px]">
        <div>
            <div>
                <span>
                    <ul className="flex flex-wrap justify-center gap-x-4 gap-y-2 text-center sm:gap-x-6">
                        {navLinks.map((link) => {
                        const isActive = pathname === link.href;

                        return (
                            <li key={link.name}>
                            <Link
                                href={link.href}
                                className={`hover:text-blue-300 transition-colors ${
                                isActive ? 'text-blue-400 font-semibold underline' : ''
                                }`}
                            >
                                {link.name}
                            </Link>
                            </li>
                        );
                        })}
                    </ul>
                </span>
            </div>
        </div>
    </nav>
  );
}
