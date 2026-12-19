import type { Metadata } from "next";
import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { Faq, type FaqItem } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema, serviceSchema } from "@/lib/schema";

// Kahden sarakkeen kuva max-w-6xl-säiliössä (px-6, gap-16): sarake on enintään 520 px
const halfColumnSizes = "(min-width: 1152px) 520px, (min-width: 768px) 50vw, 100vw";
const kickerClass = "text-xs font-semibold uppercase tracking-[0.25em] text-[#f08a00] md:text-sm";
const bodyClass = "mt-5 text-[15px] leading-relaxed md:text-lg";

type Step = { title: string; body: string };

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "teollisuuskelmutus" });

  return pageMetadata({
    locale: locale as "fi" | "en",
    href: "/teollisuuskelmutus",
    title: t("meta.title"),
    description: t("meta.description"),
  });
}

export default async function TeollisuuskelmutusPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "teollisuuskelmutus" });
  const tAll = await getTranslations({ locale });

  const heroBadges = t.raw("heroBadges") as string[];
  const items = t.raw("items.list") as string[];
  const steps = t.raw("measure.steps") as Step[];
  const checklist = t.raw("checklist") as string[];

  return (
    <main className="bg-white text-black">
      <JsonLd
        data={breadcrumbSchema(locale as "fi" | "en", [
          { name: tAll("nav.home"), href: "/" },
          { name: t("title"), href: "/teollisuuskelmutus" },
        ])}
      />
      <JsonLd data={serviceSchema(locale as "fi" | "en", tAll, "industrial")} />

      {/* ============ HERO: lähikuva kelmutetuista laitteista ============ */}
      <section className="relative isolate flex min-h-[80vh] overflow-hidden bg-slate-950 md:min-h-[86vh]">
        <Image
          src="/gallery/lähikuvakelmusta.labratoorio.jpeg"
          alt={t("heroImageAlt")}
          fill
          preload
          fetchPriority="high"
          sizes="100vw"
          className="-z-10 object-cover object-[50%_55%]"
        />
        <div className="absolute inset-0 -z-10 bg-slate-950/45" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/85 via-slate-950/40 to-transparent" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/90 via-transparent to-slate-950/50" />

        <div className="mx-auto flex w-full max-w-6xl flex-col justify-end px-6 pb-16 pt-32 md:justify-center md:pb-20 md:pt-28">
          <h1 className="max-w-3xl font-serif text-[length:clamp(42px,7.5vw,92px)] leading-[0.95] tracking-tight text-white drop-shadow-lg">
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
              {t("heroCta")}
            </a>
            <a
              href="#referenssi"
              className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3 text-base font-medium text-white transition hover:bg-white/10"
            >
              {t("heroSecondary")}
            </a>
          </div>
        </div>
      </section>

      {/* ============ KULJETUSSUOJA + MITÄ KELMUTAMME ============ */}
      <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
          <div>
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">{t("transport.title")}</h2>
            <p className={`${bodyClass} font-serif text-black/85`}>{t("transport.body")}</p>
            <p className="mt-6 rounded-2xl border border-black/10 bg-gray-50 p-5 text-[15px] leading-relaxed text-black/80 md:text-base">
              <span className="font-semibold text-black">{t("transport.exampleLabel")}</span>{" "}
              {t("transport.example")}
            </p>
          </div>
          <div className="relative overflow-hidden rounded-3xl bg-gray-200 shadow-xl ring-1 ring-black/5">
            <Image
              src="/gallery/kelmutus.kelmut1.jpeg"
              alt={t("imageAlt")}
              width={1920}
              height={1080}
              sizes={halfColumnSizes}
              className="h-auto w-full object-cover"
            />
          </div>
        </div>

        <div className="mt-20 md:mt-24">
          <h2 className="font-serif text-4xl leading-tight md:text-5xl">{t("items.title")}</h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {items.map((item, i) => (
              <li
                key={item}
                className="rounded-2xl border border-black/10 bg-gray-50 p-6 transition hover:border-[#f08a00]/40 hover:bg-white hover:shadow-md"
              >
                <span aria-hidden className="font-serif text-3xl leading-none text-[#f08a00]">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <p className="mt-4 font-serif text-lg leading-snug text-black">{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* ============ MITOITUS ============ */}
      <section className="bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-[1.1fr_0.9fr] md:items-start md:gap-16">
            <div>
              <p className={kickerClass}>{t("measure.kicker")}</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">{t("measure.title")}</h2>
              <p className={`${bodyClass} text-white/80`}>{t("measure.lead")}</p>
            </div>

            <div className="rounded-3xl bg-white/[0.05] p-6 ring-1 ring-white/10 md:p-8">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
                {t("measure.checklistTitle")}
              </h3>
              <ul className="mt-5 space-y-3">
                {checklist.map((c) => (
                  <li key={c} className="flex gap-3 text-[15px] leading-relaxed text-white/90 md:text-base">
                    <svg viewBox="0 0 20 20" className="mt-1 h-4 w-4 shrink-0 text-[#f08a00]" aria-hidden="true">
                      <path
                        d="M4 10.5l4 4 8-9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                    {c}
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-relaxed text-white/70">{t("photosNote")}</p>
              <p className="mt-5 border-t border-white/10 pt-5 text-sm leading-relaxed text-white/65">
                {t("measure.material")}
              </p>
            </div>
          </div>

          <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="relative border-t-2 border-white/15 pt-6">
                <span aria-hidden className="absolute -top-[2px] left-0 h-[2px] w-12 bg-[#f08a00]" />
                <span aria-hidden className="font-serif text-5xl leading-none text-[#f08a00]">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-serif text-2xl">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-white/75">{step.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ============ REFERENSSI ============ */}
      <section id="referenssi" className="scroll-mt-24 mx-auto max-w-6xl px-6 py-20 md:py-28">
        <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
          <div className="relative overflow-hidden rounded-3xl bg-gray-200 shadow-xl ring-1 ring-black/5">
            <Image
              src="/gallery/labratoriokelmutus.jpeg"
              alt={t("labImageAlt")}
              width={5120}
              height={3840}
              sizes={halfColumnSizes}
              className="h-auto w-full object-cover"
            />
            <div className="absolute bottom-4 left-4 right-4 flex items-center gap-4 rounded-2xl bg-slate-950/80 p-4 text-white backdrop-blur md:bottom-6 md:left-6 md:right-auto md:max-w-xs">
              <span className="font-serif text-5xl leading-none text-[#f08a00]">
                {"71"}
              </span>
              <span className="text-sm leading-snug text-white/85">
                {t("reference.highlight")}
              </span>
            </div>
          </div>

          <div>
            <p className={kickerClass}>{t("reference.eyebrow")}</p>
            <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">
              {t("reference.title")}
            </h2>
            <p className={`${bodyClass} font-serif text-black/85`}>{t("reference.body")}</p>
            <Link
              href="/tyomme#laboratorio"
              className="mt-8 inline-flex items-center gap-2 font-semibold text-black underline decoration-[#f08a00] decoration-2 underline-offset-4 hover:text-[#f08a00]"
            >
              {t("reference.link")} →
            </Link>
          </div>
        </div>
      </section>

      {/* ============ PAIKAN PÄÄLLÄ + KELMUTETTU TYÖTILA ============ */}
      <section className="bg-gray-50">
        <div className="mx-auto grid max-w-6xl gap-6 px-6 py-20 md:grid-cols-2 md:py-24">
          {(["onsite", "enclosure"] as const).map((key) => (
            <div key={key} className="rounded-3xl bg-white p-8 shadow-sm ring-1 ring-black/5 md:p-10">
              <h2 className="font-serif text-3xl leading-tight md:text-4xl">{t(`${key}.title`)}</h2>
              <p className={`${bodyClass} font-serif text-black/80`}>{t(`${key}.body`)}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ============ UKK ============ */}
      <div className="pt-20 md:pt-24">
        <Faq title={t("faq.title")} items={t.raw("faq.items") as FaqItem[]} />
      </div>

      {/* ============ TARJOUS ============ */}
      <section id="tarjous" className="scroll-mt-24 relative isolate overflow-hidden bg-slate-950 text-white">
        <Image
          src="/gallery/hero.labratorio.jpeg"
          alt={t("labImageAlt")}
          fill
          sizes="100vw"
          className="-z-10 object-cover opacity-30"
        />
        <div className="mx-auto max-w-3xl px-6 py-20 text-center md:py-24">
          <p className="font-serif text-2xl leading-snug md:text-4xl">{t("cta.body")}</p>
          <Link
            href="/#yhteys"
            className="mt-8 inline-flex items-center justify-center rounded-full bg-[#f08a00] px-8 py-3 text-base font-semibold text-white shadow-md transition hover:bg-[#e27f00]"
          >
            {t("cta.button")}
          </Link>
        </div>
      </section>
    </main>
  );
}
