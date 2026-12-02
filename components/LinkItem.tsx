import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function LinkItem() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col items-center justify-between p-4 text-stone-800 font-inter underline font-light tracking-[2px]">
        <div>
            <span>
                <ul className="flex gap-6">
                    <Link href="/policy">privacy policy </Link>
                </ul>
            </span>
        </div>
    </nav>
  );
}
