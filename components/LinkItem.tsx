import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function LinkItem() {
  const pathname = usePathname();

  return (
    <nav className="flex flex-col items-center justify-between p-4 mb-5 text-stone-300 underline font-fa font-medium tracking-[1px]">
        <div>
            <span>
                <ul className="flex gap-2">
                    Done by: <Link href="https://www.linkedin.com/in/haseena-shah-1a0a11444/" target="_blank">Haseena Shah</Link>
                </ul>
            </span>
        </div>
    </nav>
  );
}
