import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Faq, type FaqItem } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

// Sama ilme kuin /teollisuuskelmutus ja /kutistepussit
const halfColumnSizes = "(min-width: 1152px) 520px, (min-width: 768px) 50vw, 100vw";
const kickerClass = "text-xs font-semibold uppercase tracking-[0.25em] text-[#f08a00] md:text-sm";
const bodyClass = "mt-5 text-[15px] leading-relaxed md:text-lg";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "talvikatos" });

  return pageMetadata({
    locale: locale as "fi" | "en",
    href: "/veneen-talvikatos",
    title: t("meta.title"),
    description: t("meta.description"),
  });
}

export default async function VeneenTalvikatosPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "talvikatos" });
  const tAll = await getTranslations({ locale });

  const heroBadges = t.raw("heroBadges") as string[];
  const whenItems = t.raw("when.items") as string[];

  const gallery = [
    { src: "/gallery/venevaja.oviauki.jpeg", alt: t("doorAlt"), width: 2048, height: 922 },
    { src: "/gallery/kelmutus.kontti.jpeg", alt: t("bigAlt"), width: 1599, height: 899 },
  ];

  return (
    <main className="bg-white text-black">
      <JsonLd
        data={breadcrumbSchema(locale as "fi" | "en", [
          { name: tAll("nav.home"), href: "/" },
          { name: t("title"), href: "/veneen-talvikatos" },
        ])}
      />
      <JsonLd data={serviceSchema(locale as "fi" | "en", tAll, "shelter")} />

      {/* ============ HERO: kelmutettu talvikatos ============ */}
      <section className="relative isolate flex min-h-[80vh] overflow-hidden bg-slate-950 md:min-h-[86vh]">
        <Image
          src="/gallery/venevaja.jpeg"
          alt={t("heroImageAlt")}
          fill
          preload
          fetchPriority="high"
          sizes="max(100vw, 222vh)"
          className="-z-10 object-cover object-[55%_50%]"
        />
        <div className="absolute inset-0 -z-10 bg-slate-950/40" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/50" />

        <div className="mx-auto flex w-full max-w-6xl flex-col justify-end px-6 pb-16 pt-32 md:justify-center md:pb-20 md:pt-28">
          <h1 className="max-w-3xl font-serif text-[length:clamp(40px,7vw,84px)] leading-[0.98] tracking-tight text-white drop-shadow-lg">
            {t("title")}
          </h1>
          <span aria-hidden className="mt-7 block h-1 w-20 rounded-full bg-[#f08a00]" />
          <p className="mt-6 max-w-2xl font-serif text-lg leading-relaxed text-white/90 drop-shadow md:text-2xl">
            {t("intro")}
          </p>

          <ul className="mt-8 flex flex-wrap gap-2 md:gap-3">
            {heroBadges.map((badge) => (
              <li
                key={badge}
                className="rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-sm font-medium text-white backdrop-blur"
              >
                {badge}
              </li>
            ))}
          </ul>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              href="#tarjous"
              className="inline-flex items-center justify-center rounded-full bg-[#f08a00] px-8 py-3 text-base font-medium text-white shadow-md transition hover:bg-[#e27f00]"
            >
              {t("quoteCta")}
            </a>
            <a
              href="#miten"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3 text-base font-medium text-white transition hover:bg-white/10"
            >
              {t("heroSecondary")}
            </a>
          </div>
        </div>
      </section>

      {/* ============ MILLOIN KANNATTAA ============ */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="font-serif text-4xl leading-tight md:text-5xl">{t("when.title")}</h2>
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {whenItems.map((item, i) => (
            <li
              key={item}
              className="rounded-2xl border border-black/10 bg-gray-50 p-6 transition hover:border-[#f08a00]/40 hover:bg-white hover:shadow-md"
            >
              <span aria-hidden className="font-serif text-3xl leading-none text-[#f08a00]">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className="mt-4 font-serif text-lg leading-relaxed text-black/85">{item}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* ============ MITEN TEHDÄÄN: piirros + runkopohjat ============ */}
      <section id="miten" className="scroll-mt-24 bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
            <div>
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">{t("how.title")}</h2>
              <p className={`${bodyClass} text-white/80`}>{t("how.body")}</p>
            </div>
            <div className="overflow-hidden rounded-3xl bg-white ring-1 ring-white/10">
              <Image
                src="/gallery/venekatos.piirrokset.jpeg"
                alt={t("sketchAlt")}
                width={1600}
                height={1308}
                sizes={halfColumnSizes}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-12 overflow-hidden rounded-3xl bg-white ring-1 ring-white/10">
            <Image
              src="/gallery/venevaja.pohjat.jpeg"
              alt={t("planAlt")}
              width={1536}
              height={1024}
              sizes="(min-width: 1152px) 1104px, calc(100vw - 48px)"
              className="h-auto w-full"
            />
          </div>
        </div>
      </section>

      {/* ============ OVIAUKOT JA VETOKETJUT ============ */}
      <section className="bg-gray-50">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 md:grid-cols-[0.8fr_1.2fr] md:items-center md:gap-16 md:py-24">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-3xl bg-gray-200 shadow-xl ring-1 ring-black/5 md:max-w-none">
            <Image
              src="/gallery/venepressu.vetoketju.oviaukko.jpeg"
              alt={t("openings.imageAlt")}
              fill
              sizes="(min-width: 1152px) 420px, (min-width: 768px) 40vw, 384px"
              className="object-cover object-[50%_60%]"
            />
          </div>
          <div>
            <p className={kickerClass}>{t("openings.kicker")}</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{t("openings.title")}</h2>
            <p className={`${bodyClass} font-serif text-black/85`}>{t("openings.body")}</p>
          </div>
        </div>
      </section>

      {/* ============ KUVIA ============ */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <h2 className="font-serif text-4xl leading-tight md:text-5xl">{t("galleryTitle")}</h2>
        <div className="mt-10 grid gap-4 md:grid-cols-2">
          {gallery.map((img) => (
            <div
              key={img.src}
              className="group relative aspect-[16/10] overflow-hidden rounded-3xl bg-gray-200 shadow-lg ring-1 ring-black/5"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                sizes={halfColumnSizes}
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
            </div>
          ))}
        </div>
      </section>

      {/* ============ UKK ============ */}
      <Faq title={t("faq.title")} items={t.raw("faq.items") as FaqItem[]} />

      {/* ============ ALUE JA TARJOUS ============ */}
      <section id="tarjous" className="scroll-mt-24 relative isolate overflow-hidden bg-slate-950 text-white">
        <div aria-hidden className="absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_top,rgba(240,138,0,0.18),transparent_60%)]" />
        <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-24">
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">{t("area.title")}</h2>
          <p className="mt-6 text-[15px] leading-relaxed text-white/85 md:text-lg">{t("area.body")}</p>
          <Link
            href="/#yhteys"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#f08a00] px-8 py-3 text-base font-semibold text-white shadow-md transition hover:bg-[#e27f00]"
          >
            {t("quoteCta")}
          </Link>
        </div>
      </section>

    </main>
  );
}
