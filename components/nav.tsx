"use client";

import { useState } from "react";
import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { navItems } from "@/lib/nav";

export function Nav() {
  const t = useTranslations("nav");
  const common = useTranslations("common");
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  function isActive(href: string) {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  }

  const links = navItems.map((item) => {
    const active = isActive(item.href);
    return (
      <li key={item.key}>
        <Link
          href={item.href}
          aria-current={active ? "page" : undefined}
          onClick={() => setOpen(false)}
          className={`block whitespace-nowrap px-1 py-2 text-sm xl:py-1 ${
            active
              ? "font-semibold text-navy shadow-[inset_0_-2px_0_0_var(--pr-gold)]"
              : "text-ink"
          }`}
        >
          {t(item.key)}
        </Link>
      </li>
    );
  });

  return (
    <div className="flex flex-1 items-center justify-end xl:justify-center">
      <button
        type="button"
        className="border border-line px-3 py-1.5 text-sm text-navy xl:hidden"
        aria-expanded={open}
        aria-controls="site-nav"
        onClick={() => setOpen((value) => !value)}
      >
        {open ? common("close") : common("menu")}
      </button>
      <ul
        id="site-nav"
        className={`${
          open ? "absolute inset-x-0 top-full z-20 border-b border-line bg-white px-4 py-2" : "hidden"
        } xl:static xl:flex xl:gap-4 xl:border-0 xl:bg-transparent xl:p-0`}
      >
        {links}
      </ul>
    </div>
  );
}
