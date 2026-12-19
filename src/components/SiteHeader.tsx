"use client";

import {useEffect, useRef, useState} from "react";
import NextLink from "next/link";
import {useLocale, useTranslations} from "next-intl";
import {Link, getPathname, usePathname} from "@/i18n/navigation";
import type {Locale} from "@/i18n/routing";
import {WhatsAppIcon} from "@/components/WhatsAppIcon";

type NavLink = {key: string; href: string};
type NavItem = NavLink & {children?: NavLink[]};

// Kohta, jolla on alasivuja, on nappi, joka avaa listan (työpöydällä pudotusvalikko,
// mobiilissa avautuva alalista). Listan viimeinen linkki vie kohdan pääsivulle.
const navItems: NavItem[] = [
  {key: "kutistepussit", href: "/kutistepussit"},
  {
    key: "palvelut",
    href: "/palvelut",
    children: [
      {key: "teollisuuskelmutus", href: "/teollisuuskelmutus"},
      {key: "venepaja", href: "/veneen-talvikatos"},
      {key: "paikanPaalla", href: "/palvelut#hinnat"},
      {key: "huollot", href: "/veneenhuollot"},
      {key: "kaikkiPalvelut", href: "/palvelut"}
    ]
  },
  {key: "tyomme", href: "/tyomme"},
  {key: "meista", href: "/meista"}
];

function Chevron({open, className = ""}: {open: boolean; className?: string}) {
  return (
    <svg
      viewBox="0 0 20 20"
      className={`h-3.5 w-3.5 opacity-70 transition ${open ? "rotate-180" : ""} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      aria-hidden="true"
    >
      <path d="M5 7.5l5 5 5-5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function SiteHeader() {
  const t = useTranslations("nav");
  const locale = useLocale();
  const pathname = usePathname();

  // Kielivalitsin linkittää suoraan lopullisiin osoitteisiin (fi ilman etuliitettä, en /en/...).
  // next-intl:n <Link locale="fi"> lisäisi /fi-etuliitteen, joka vain ohjautuisi uudelleen.
  const langHref = (l: Locale) => getPathname({locale: l, href: pathname || "/"});

  const [open, setOpen] = useState(false);
  const panelRef = useRef<HTMLDivElement | null>(null);
  const toggleRef = useRef<HTMLButtonElement | null>(null);

  // Työpöydän pudotusvalikko (avoimen kohdan key) ja mobiilivalikon avattu alalista
  const [dropdown, setDropdown] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLLIElement | null>(null);
  const [mobileSub, setMobileSub] = useState<string | null>(null);

  useEffect(() => {
    if (!dropdown) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDropdown(null);
    };
    const onMouseDown = (e: MouseEvent) => {
      const el = dropdownRef.current;
      if (el && !el.contains(e.target as Node)) setDropdown(null);
    };
    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [dropdown]);

  // Mobiilivalikon ollessa auki sivun taustaa ei voi vierittää
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    const onMouseDown = (e: MouseEvent) => {
      if (!open) return;
      const btn = toggleRef.current;
      if (btn && btn.contains(e.target as Node)) return;

      const el = panelRef.current;
      if (el && !el.contains(e.target as Node)) setOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("mousedown", onMouseDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("mousedown", onMouseDown);
    };
  }, [open]);

const langLinkClass = (l: string) =>
  [
    "inline-flex items-center gap-1 rounded-full px-2 py-1 text-[12px] leading-none transition",
    l === locale
      ? "bg-white/15 text-white font-semibold shadow-sm"
      : "text-white/75 hover:text-white hover:bg-white/10"
  ].join(" ");


  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="border-b border-white/30">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 relative">
          <Link
            href="/"
            className="font-serif text-[22px] tracking-wide text-white drop-shadow"
            aria-label={t("homeAria")}
            onClick={() => setOpen(false)}
          >
            KELMUTUS
          </Link>

          {/* DESKTOP: NAV + CTA + LANG */}
          <div className="hidden lg:flex items-center gap-6 xl:-mr-6">
            <nav className="block">
              <ul className="flex items-center gap-4 whitespace-nowrap font-serif text-[15px] text-white/95 drop-shadow sm:gap-6 sm:text-[16px]">
                {navItems.map((i) =>
                  i.children ? (
                    <li
                      key={i.key}
                      ref={dropdown === i.key ? dropdownRef : undefined}
                      className="group relative"
                    >
                      {/* Nappi avaa listan klikkaamalla (myös kosketusnäytöillä ja näppäimistöllä), hiirellä myös hoverilla */}
                      <button
                        type="button"
                        className="inline-flex cursor-pointer items-center gap-1 hover:text-white"
                        aria-expanded={dropdown === i.key}
                        aria-controls={`menu-${i.key}`}
                        onClick={() => setDropdown((d) => (d === i.key ? null : i.key))}
                      >
                        {t(i.key)}
                        <Chevron open={dropdown === i.key} className="group-hover:rotate-180" />
                      </button>

                      <div
                        id={`menu-${i.key}`}
                        className={`absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 ${
                          dropdown === i.key ? "visible" : "invisible group-hover:visible"
                        }`}
                      >
                        <ul className="min-w-[240px] rounded-xl border border-white/20 bg-slate-950/95 p-2 text-[15px] shadow-xl">
                          {i.children.map((c, n) => (
                            <li
                              key={c.key}
                              className={n === i.children!.length - 1 ? "mt-1 border-t border-white/15 pt-1" : undefined}
                            >
                              <Link
                                href={c.href}
                                className="block rounded-lg px-3 py-2 text-white/90 transition hover:bg-white/10 hover:text-white"
                                onClick={() => setDropdown(null)}
                              >
                                {t(c.key)}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </li>
                  ) : (
                    <li key={i.key}>
                      <Link href={i.href} className="hover:text-white">
                        {t(i.key)}
                      </Link>
                    </li>
                  )
                )}
              </ul>
            </nav>

            <Link
              href="/#yhteys"
              className="inline-flex items-center justify-center whitespace-nowrap rounded-md bg-[#f08a00] px-4 py-2 text-sm font-semibold text-white shadow hover:bg-[#e27f00]"
              onClick={() => setOpen(false)}
            >
              {t("cta")}
            </Link>

            {/* Kielenvaihdin */}
<div className="inline-flex items-center rounded-full border border-white/25 bg-black/20 p-0.5">
  <NextLink
    href={langHref("fi")}
    className={langLinkClass("fi")}
    aria-current={locale === "fi" ? "page" : undefined}
  >
    <span aria-hidden="true" className="inline-flex items-center">
      <svg viewBox="0 0 18 12" className="h-[10px] w-auto block" xmlns="http://www.w3.org/2000/svg">
        <rect width="18" height="12" fill="#ffffff" />
        <rect x="5" width="3" height="12" fill="#003580" />
        <rect y="4.5" width="18" height="3" fill="#003580" />
      </svg>
    </span>
    <span>FI</span>
  </NextLink>

  <NextLink
    href={langHref("en")}
    className={langLinkClass("en")}
    aria-current={locale === "en" ? "page" : undefined}
  >
    <span aria-hidden="true" className="inline-flex items-center">
      <svg viewBox="0 0 60 30" className="h-[10px] w-auto block" xmlns="http://www.w3.org/2000/svg">
        <rect width="60" height="30" fill="#012169" />
        <path d="M0 0 L60 30 M60 0 L0 30" stroke="#ffffff" strokeWidth="6" strokeLinecap="square" />
        <path d="M0 0 L60 30 M60 0 L0 30" stroke="#C8102E" strokeWidth="4" strokeLinecap="square" />
        <path d="M30 0 v30 M0 15 h60" stroke="#ffffff" strokeWidth="10" strokeLinecap="square" />
        <path d="M30 0 v30 M0 15 h60" stroke="#C8102E" strokeWidth="6" strokeLinecap="square" />
      </svg>
    </span>
    <span>EN</span>
  </NextLink>
</div>

          </div>

          {/* MOBILE HAMBURGER */}
          <button
            ref={toggleRef}
            type="button"
            className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-white/95 hover:text-white hover:bg-white/10 focus:outline-none focus-visible:ring-2 focus-visible:ring-white/60"
            aria-label={open ? t("closeMenu") : t("openMenu")}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
          >
            {open ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
              </svg>
            )}
          </button>

          {/* MOBILE: taustan himmennys valikon ollessa auki */}
          <div
            aria-hidden="true"
            className={[
              "lg:hidden fixed inset-0 -z-10 bg-slate-950/55 backdrop-blur-sm transition-opacity duration-300",
              open ? "opacity-100" : "pointer-events-none opacity-0"
            ].join(" ")}
          />

          {/* MOBILE DROPDOWN: leveä paneeli heti yläpalkin alla */}
          <div
            id="mobile-nav"
            ref={panelRef}
            className={[
              "lg:hidden absolute inset-x-3 top-full mt-2",
              "rounded-3xl border border-white/10 bg-slate-950/95 backdrop-blur-xl shadow-2xl shadow-black/50",
              "transition-[max-height,opacity,transform] duration-300 ease-out",
              open
                ? "max-h-[calc(100dvh-5.5rem)] overflow-y-auto overscroll-contain opacity-100 translate-y-0 pointer-events-auto"
                : "max-h-0 overflow-hidden opacity-0 -translate-y-2 pointer-events-none"
            ].join(" ")}
          >
            <div className="p-3">
              {/* Yläosa: otsikko + kielenvaihdin */}
              <div className="flex items-center justify-between px-3 pb-3 pt-2">
                <span className="text-[11px] font-semibold uppercase tracking-[0.25em] text-white/45">
                  {t("menuTitle")}
                </span>
                <div className="inline-flex items-center rounded-full border border-white/25 bg-black/20 p-0.5">
                  {(["fi", "en"] as const).map((l) => (
                    <NextLink
                      key={l}
                      href={langHref(l)}
                      className={langLinkClass(l)}
                      aria-current={locale === l ? "page" : undefined}
                      onClick={() => setOpen(false)}
                    >
                      <span aria-hidden="true" className="inline-flex items-center">
                        {l === "fi" ? (
                          <svg viewBox="0 0 18 12" className="h-[10px] w-auto block" xmlns="http://www.w3.org/2000/svg">
                            <rect width="18" height="12" fill="#ffffff" />
                            <rect x="5" width="3" height="12" fill="#003580" />
                            <rect y="4.5" width="18" height="3" fill="#003580" />
                          </svg>
                        ) : (
                          <svg viewBox="0 0 60 30" className="h-[10px] w-auto block" xmlns="http://www.w3.org/2000/svg">
                            <rect width="60" height="30" fill="#012169" />
                            <path d="M0 0 L60 30 M60 0 L0 30" stroke="#ffffff" strokeWidth="6" strokeLinecap="square" />
                            <path d="M0 0 L60 30 M60 0 L0 30" stroke="#C8102E" strokeWidth="4" strokeLinecap="square" />
                            <path d="M30 0 v30 M0 15 h60" stroke="#ffffff" strokeWidth="10" strokeLinecap="square" />
                            <path d="M30 0 v30 M0 15 h60" stroke="#C8102E" strokeWidth="6" strokeLinecap="square" />
                          </svg>
                        )}
                      </span>
                      <span>{l.toUpperCase()}</span>
                    </NextLink>
                  ))}
                </div>
              </div>

              <ul className="divide-y divide-white/10 border-y border-white/10 font-serif text-[21px] text-white">
                {navItems.map((i) => {
                  const active = !i.children && pathname === i.href;
                  return (
                    <li key={i.key}>
                      {i.children ? (
                        <>
                          <button
                            type="button"
                            className="flex w-full cursor-pointer items-center justify-between rounded-xl px-3 py-4 text-left transition hover:bg-white/5 active:bg-white/10"
                            aria-expanded={mobileSub === i.key}
                            aria-controls={`mobile-menu-${i.key}`}
                            onClick={() => setMobileSub((m) => (m === i.key ? null : i.key))}
                          >
                            {t(i.key)}
                            <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/10">
                              <Chevron open={mobileSub === i.key} className="opacity-90" />
                            </span>
                          </button>
                          {/* Linkit ovat HTML:ssä myös suljettuna (hakukoneet), näkyvissä kun lista avataan */}
                          <ul
                            id={`mobile-menu-${i.key}`}
                            className={mobileSub === i.key ? "mb-3 space-y-0.5 rounded-2xl bg-white/[0.04] p-1.5" : "hidden"}
                          >
                            {i.children.map((c) => (
                              <li key={c.key}>
                                <Link
                                  href={c.href}
                                  className="flex items-center justify-between rounded-xl px-4 py-3 font-sans text-[16px] text-white/85 transition hover:bg-white/10 hover:text-white active:bg-white/10"
                                  onClick={() => setOpen(false)}
                                >
                                  {t(c.key)}
                                  <span aria-hidden="true" className="text-[#f08a00]">→</span>
                                </Link>
                              </li>
                            ))}
                          </ul>
                        </>
                      ) : (
                        <Link
                          href={i.href}
                          className={[
                            "flex items-center justify-between rounded-xl px-3 py-4 transition hover:bg-white/5 active:bg-white/10",
                            active ? "text-[#f08a00]" : ""
                          ].join(" ")}
                          aria-current={active ? "page" : undefined}
                          onClick={() => setOpen(false)}
                        >
                          {t(i.key)}
                          <span aria-hidden="true" className="text-[18px] text-white/40">→</span>
                        </Link>
                      )}
                    </li>
                  );
                })}
              </ul>

              {/* Toimintonapit */}
              <div className="grid gap-2 pt-3">
                <Link
                  href="/#yhteys"
                  className="flex items-center justify-center rounded-2xl bg-[#f08a00] px-4 py-4 text-[17px] font-semibold text-white shadow-lg shadow-black/30 transition hover:bg-[#e27f00]"
                  onClick={() => setOpen(false)}
                >
                  {t("cta")}
                </Link>
                <a
                  href="https://wa.me/358400283123"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2.5 rounded-2xl bg-[#25D366] px-4 py-4 text-[17px] font-semibold text-white transition hover:bg-[#1EBE5D]"
                  onClick={() => setOpen(false)}
                >
                  <WhatsAppIcon className="h-6 w-6" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
