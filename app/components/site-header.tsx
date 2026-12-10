"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav } from "@/app/site";

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="border-line mx-auto flex w-full max-w-5xl items-center justify-between gap-6 border-b px-6 py-4">
      <Link href="/" aria-label="Iridium">
        <Image src="/mark.svg" alt="" width={40} height={40} priority />
      </Link>
      <nav className="flex gap-5 text-sm">
        {nav.map((item) => {
          const active =
            item.href.startsWith("/") &&
            (pathname === item.href || pathname.startsWith(`${item.href}/`));
          const className = active
            ? "text-foreground"
            : "text-muted hover:text-foreground";

          return item.href.startsWith("/") ? (
            <Link key={item.href} href={item.href} className={className}>
              {item.label}
            </Link>
          ) : (
            <a key={item.href} href={item.href} className={className}>
              {item.label}
            </a>
          );
        })}
      </nav>
    </header>
  );
}
