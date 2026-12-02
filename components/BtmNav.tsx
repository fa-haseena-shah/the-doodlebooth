import React from 'react'
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navLinks = [
  { name: 'about', href: '/about' },
  { name: 'contact', href: '/contact' },
  { name: 'help', href: '/help' },
];

export default function BtmNav() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col items-center justify-between p-4 text-stone-800 font-inter font-semibold tracking-[2px]">
        <div>
            <div>
                <span>
                    <ul className="flex gap-6">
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
