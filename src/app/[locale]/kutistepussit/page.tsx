import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { ContactForm } from "@/components/ContactForm";
import { Faq, type FaqItem } from "@/components/Faq";
import { JsonLd } from "@/components/JsonLd";
import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { bagProductSchema, breadcrumbSchema, serviceSchema } from "@/lib/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "kutistepussit" });

  return pageMetadata({
    locale: locale as "fi" | "en",
    href: "/kutistepussit",
    title: t("meta.title"),
    description: t("meta.description"),
  });
}

// Kahden sarakkeen kuva max-w-6xl-säiliössä (px-6, gap-10): sarake on enintään 532 px
const halfColumnSizes = "(min-width: 1152px) 532px, (min-width: 768px) 50vw, 100vw";
// Kolmen sarakkeen kortti max-w-6xl-säiliössä
const thirdColumnSizes = "(min-width: 1152px) 360px, (min-width: 768px) 33vw, 100vw";

const accent = "#f08a00";
const kickerClass = "text-xs font-semibold uppercase tracking-[0.25em] text-[#f08a00] md:text-sm";

// Käyttökohteiden kuvat samassa järjestyksessä kuin tekstit (kutistepussit.uses.items)
const useImages: { src: string; position?: string }[] = [
  { src: "/gallery/axopar28.jpg" },
  { src: "/gallery/labratoriokelmutus.jpeg" },
  { src: "/gallery/rekka.kelmussa.jpg" },
  { src: "/gallery/kela.kutistumassa.jpeg", position: "object-[50%_30%]" },
  { src: "/gallery/pikkutalon.kesken.jpg", position: "object-[50%_35%]" },
  { src: "/gallery/venevaja.jpeg" },
];

// Katso töitämme -kortin pikkukuvat. altKey viittaa koko käännöstiedostoon: check:seo vaatii
// jokaiselle kuvalle alt-tekstin, joten käytetään samoja tekstejä kuin Työmme-sivulla.
const workThumbs = [
  { src: "/gallery/isovene.jpg", altKey: "tyomme.gallery.isovene" },
  { src: "/gallery/kela.kutistumassa.jpeg", altKey: "tyomme.gallery.kelaKutistumassa" },
  { src: "/gallery/labratoriokelmutus.jpeg", altKey: "kutistepussit.custom.example.imageAlt" },
];

type UseItem = { title: string; body: string; alt: string };
type Step = { title: string; body: string };

export default async function KutistepussitPage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "kutistepussit" });
  const tAll = await getTranslations({ locale });

  const faqItems = t.raw("faq.items") as FaqItem[];
  const heroBadges = t.raw("heroBadges") as string[];
  const uses = t.raw("uses.items") as UseItem[];
  const moreUses = t.raw("uses.more") as string[];
  const steps = t.raw("custom.steps") as Step[];
  const options = t.raw("openings.options") as string[];
  const whyItems = t.raw("why.items") as string[];

  return (
    <>
      <JsonLd
        data={breadcrumbSchema(locale as "fi" | "en", [
          { name: tAll("nav.home"), href: "/" },
          { name: t("hero.title"), href: "/kutistepussit" },
        ])}
      />
      <JsonLd data={serviceSchema(locale as "fi" | "en", tAll, "bags")} />
      {/* esimerkkihinnat näkyvät sivulla (Targa 23.1 tekstissä, kaikki kolme UKK:ssa) */}
      {(["busterL", "targa231", "axopar28"] as const).map((key) => (
        <JsonLd key={key} data={bagProductSchema(locale as "fi" | "en", tAll, key)} />
      ))}

      <main className="bg-white text-black">
        {/* ============ HERO ============ */}
        <section className="relative isolate flex min-h-[78vh] overflow-hidden bg-slate-950 md:min-h-[86vh]">
          <Image
            src="/saxdor.jpg"
            alt={t("hero.imageAlt")}
            fill
            preload
            fetchPriority="high"
            sizes="100vw"
            className="-z-10 object-cover"
          />
          <div className="absolute inset-0 -z-10 bg-slate-950/40" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-slate-950/80 via-slate-950/30 to-transparent" />
          <div className="absolute inset-0 -z-10 bg-gradient-to-t from-slate-950/80 via-transparent to-slate-950/40" />

          <div className="mx-auto flex w-full max-w-6xl flex-col justify-end px-6 pb-16 pt-32 md:justify-center md:pb-20 md:pt-28">
            <h1 className="max-w-3xl font-serif text-[length:clamp(44px,8vw,96px)] leading-[0.95] tracking-tight text-white drop-shadow-lg">
              {t("hero.title")}
            </h1>
            <span aria-hidden className="mt-7 block h-1 w-20 rounded-full bg-[#f08a00]" />
            <p className="mt-6 max-w-2xl font-serif text-lg text-white/90 drop-shadow md:text-2xl">
              {t("hero.subtitle")}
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
                href="#yhteys"
                className="inline-flex items-center justify-center rounded-full bg-orange-500 px-8 py-3 text-base font-medium text-white shadow-md transition hover:bg-orange-600"
              >
                {t("hero.cta")}
              </a>
              <a
                href="#kayttokohteet"
                className="inline-flex items-center justify-center rounded-full border border-white/30 px-8 py-3 text-base font-medium text-white transition hover:bg-white/10"
              >
                {t("heroSecondary")}
              </a>
            </div>
          </div>
        </section>

        {/* ============ MITÄ KUTISTEPUSSIT OVAT + MIKSI ============ */}
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center md:gap-16">
            <div>
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">{t("whatAre.title")}</h2>
              <p className="mt-6 max-w-xl font-serif text-lg leading-relaxed text-black/85">
                {t("whatAre.body")}
              </p>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-gray-200 shadow-xl ring-1 ring-black/5">
              <Image
                src="/gallery/isovene.sivu.jpg"
                alt={t("diagramAlt")}
                width={2048}
                height={1152}
                sizes={halfColumnSizes}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <div className="mt-20 md:mt-24">
            <h2 className="font-serif text-4xl leading-tight md:text-5xl">{t("why.title")}</h2>
            <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {whyItems.map((item, i) => {
                const [head, ...rest] = item.split(":");
                return (
                  <li
                    key={item}
                    className="rounded-2xl border border-black/10 bg-gray-50 p-6 transition hover:border-[#f08a00]/40 hover:bg-white hover:shadow-md"
                  >
                    <span aria-hidden className="font-serif text-3xl leading-none text-[#f08a00]">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {/* Teksti on sama kuin ennen, vain otsikko-osa (ennen kaksoispistettä) korostetaan */}
                    <p className="mt-4 font-serif text-lg leading-relaxed text-black/85">
                      {rest.length ? (
                        <>
                          <strong className="font-semibold text-black">{head}:</strong>
                          {rest.join(":")}
                        </>
                      ) : (
                        item
                      )}
                    </p>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>

        {/* ============ KÄYTTÖKOHTEET ============ */}
        <section id="kayttokohteet" className="scroll-mt-24 bg-slate-950 text-white">
          <div className="mx-auto max-w-6xl px-6 py-20 md:py-28">
            <div className="max-w-3xl">
              <p className={kickerClass}>{t("uses.kicker")}</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-6xl">{t("uses.title")}</h2>
              <p className="mt-6 text-lg leading-relaxed text-white/80 md:text-xl">{t("uses.lead")}</p>
            </div>

            <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {uses.map((item, i) => (
                <li
                  key={item.title}
                  className="group overflow-hidden rounded-2xl bg-white/[0.04] ring-1 ring-white/10 transition hover:ring-[#f08a00]/50"
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-900">
                    <Image
                      src={useImages[i].src}
                      alt={item.alt}
                      fill
                      sizes={thirdColumnSizes}
                      className={`object-cover ${useImages[i].position ?? ""} transition-transform duration-700 ease-out group-hover:scale-105`}
                    />
                  </div>
                  <div className="p-5">
                    <h3 className="font-serif text-xl">{item.title}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-white/75">{item.body}</p>
                  </div>
                </li>
              ))}
            </ul>

            <div className="mt-14 border-t border-white/10 pt-10">
              <h3 className="text-sm font-semibold uppercase tracking-[0.2em] text-white/60">
                {t("uses.moreTitle")}
              </h3>
              <ul className="mt-5 flex flex-wrap gap-2 md:gap-3">
                {moreUses.map((u) => (
                  <li key={u} className="rounded-full border border-white/15 px-4 py-2 text-sm text-white/85">
                    {u}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* ============ MITTATILAUSTYÖ ============ */}
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid gap-12 md:grid-cols-2 md:items-center md:gap-16">
            <div>
              <p className={kickerClass}>{t("custom.kicker")}</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{t("custom.title")}</h2>
              <p className="mt-6 font-serif text-lg leading-relaxed text-black/85">{t("custom.lead")}</p>
            </div>
            <div className="relative overflow-hidden rounded-3xl bg-gray-100 ring-1 ring-black/5">
              <Image
                src="/gallery/mitat.jpg"
                alt={tAll("images.mitat")}
                width={1278}
                height={1045}
                sizes={halfColumnSizes}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>

          <ol className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, i) => (
              <li key={step.title} className="relative border-t-2 border-black/10 pt-6">
                <span
                  aria-hidden
                  className="absolute -top-[2px] left-0 h-[2px] w-12"
                  style={{ backgroundColor: accent }}
                />
                <span aria-hidden className="font-serif text-5xl leading-none text-[#f08a00]">
                  {i + 1}
                </span>
                <h3 className="mt-4 font-serif text-2xl">{step.title}</h3>
                <p className="mt-3 text-base leading-relaxed text-black/75">{step.body}</p>
              </li>
            ))}
          </ol>

          {/* Katso töitämme -kortti */}
          <div className="mt-16 flex flex-col gap-6 rounded-2xl bg-slate-950 p-5 text-white sm:flex-row sm:items-center md:p-6">
            <div className="flex shrink-0 gap-2">
              {workThumbs.map(({ src, altKey }) => (
                <div key={src} className="relative h-20 w-20 overflow-hidden rounded-xl bg-slate-800 md:h-24 md:w-24">
                  <Image src={src} alt={tAll(altKey)} fill sizes="96px" className="object-cover" />
                </div>
              ))}
            </div>
            <div className="flex-1">
              <p className={kickerClass}>{t("custom.example.label")}</p>
              <p className="mt-2 text-base leading-relaxed text-white/85">{t("custom.example.body")}</p>
            </div>
            <Link
              href="/tyomme"
              className="inline-flex w-fit shrink-0 items-center gap-2 rounded-full bg-[#f08a00] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#e27f00]"
            >
              {t("custom.example.link")} →
            </Link>
          </div>
        </section>

        {/* ============ OVIAUKOT JA VETOKETJUT ============ */}
        <section className="bg-gray-50">
          <div className="mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-2 md:items-center md:gap-16 md:py-28">
            <div className="relative overflow-hidden rounded-3xl bg-gray-200 shadow-xl ring-1 ring-black/5 md:order-2">
              <Image
                src="/gallery/venevaja.oviauki.jpeg"
                alt={t("openings.imageAlt")}
                width={2048}
                height={922}
                sizes={halfColumnSizes}
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="md:order-1">
              <p className={kickerClass}>{t("openings.kicker")}</p>
              <h2 className="mt-4 font-serif text-4xl leading-tight md:text-5xl">{t("openings.title")}</h2>
              <p className="mt-6 font-serif text-lg leading-relaxed text-black/85">{t("openings.body1")}</p>
              <p className="mt-4 font-serif text-lg leading-relaxed text-black/85">{t("openings.body2")}</p>

              <h3 className="mt-8 text-sm font-semibold uppercase tracking-[0.2em] text-black/55">
                {t("openings.optionsTitle")}
              </h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {options.map((o) => (
                  <li key={o} className="rounded-full bg-white px-4 py-2 text-sm font-medium text-black ring-1 ring-black/10">
                    {o}
                  </li>
                ))}
              </ul>

              <Link
                href="/veneen-talvikatos"
                className="mt-8 inline-flex items-center gap-2 font-semibold text-black underline decoration-[#f08a00] decoration-2 underline-offset-4 hover:text-[#f08a00]"
              >
                {t("openings.link")} →
              </Link>
            </div>
          </div>
        </section>

        {/* ============ FIKSU RATKAISU + ESIMERKKIHINTA ============ */}
        <section className="mx-auto max-w-6xl px-6 py-20 md:py-28">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 md:items-center md:gap-16">
            <div className="relative overflow-hidden rounded-3xl bg-gray-200 shadow-xl ring-1 ring-black/5">
              <Image
                src="/gallery/targa23.1.jpg"
                alt="Targa 23.1"
                width={1200}
                height={630}
                sizes={halfColumnSizes}
                className="h-auto w-full object-cover"
              />
            </div>

            <div>
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">{t("durable.title")}</h2>
              <p className="mt-6 max-w-xl font-serif text-lg leading-relaxed text-black/85">
                {t("durable.body")}
              </p>

              <div className="mt-8 inline-flex items-baseline gap-4 rounded-2xl border border-black/10 bg-gray-50 px-6 py-4">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-black/55">
                  {t("priceTitle")}
                </span>
                <span className="font-serif text-lg text-black/85">
                  {t("priceExamplePrefix")} Targa 23.1{" "}
                  <strong className="font-serif text-2xl font-semibold text-black">351 €</strong>
                </span>
              </div>

              <p className="mt-6 font-serif text-lg leading-relaxed text-black/85">{t("askBiggerBoats")}</p>
            </div>
          </div>
        </section>

        {/* ============ KAAPELIKELAT ============ */}
        <section className="mx-auto max-w-6xl px-6 pb-20 md:pb-28">
          <div className="grid grid-cols-1 gap-12 overflow-hidden rounded-3xl bg-gray-50 ring-1 ring-black/5 md:grid-cols-2 md:items-center md:gap-0">
            <div className="p-8 md:p-12">
              <h2 className="font-serif text-4xl leading-tight md:text-5xl">{t("cableReels.title")}</h2>
              <p className="mt-6 max-w-xl font-serif text-lg leading-relaxed text-black/85">
                {t("cableReels.body")}
              </p>
            </div>

            <div className="relative h-full min-h-[260px] w-full bg-gray-200">
              <Image
                src="/gallery/kelmutus.kelmut1.jpeg"
                alt={t("cableReels.imageAlt")}
                fill
                sizes={halfColumnSizes}
                className="object-cover"
              />
            </div>
          </div>
        </section>

        <Faq title={t("faq.title")} items={faqItems} />

        {/* Pieni ohjenappi ennen yhteydenottolomaketta (oikeaan kulmaan) */}
        <div className="relative -top-6 z-10 mx-auto max-w-6xl px-6">
          <div className="flex justify-end">
            <Link
              href="/talvisailytys"
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-black shadow-sm transition hover:bg-gray-50"
              aria-label={t("winterStorageAria")}
            >
              {t("winterStorageBtn")} →
            </Link>
          </div>
        </div>

        {/* Yhteydenottolomake */}
        <section id="yhteys" className="relative bg-slate-950 py-16 md:py-20">
          {/* Taustakuva */}
          <div className="absolute inset-0">
            <Image
              src="/kutistepussi.sivu.jpg"
              alt={t("contact.bgAlt")}
              fill
              sizes="100vw"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-slate-950/80" />
          </div>

          <div className="relative mx-auto max-w-4xl px-4">
            <div className="mx-auto max-w-2xl space-y-3 text-center">
              <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                {t("contact.title")}
              </h2>

              <p className="text-sm leading-relaxed text-slate-100 sm:text-base">
                {t("contact.body")}
              </p>

              {/* WhatsApp-nappi (ennen lomaketta) */}
              <div className="mt-6 flex justify-center">
                <a
                  href="https://wa.me/358400283123"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("contact.whatsappAria")}
                  className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#25D366] px-5 shadow-lg shadow-black/30 ring-1 ring-white/10 transition hover:bg-[#1EBE5D] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
                >
                  {/* WhatsApp-logo */}
                  <svg
                    viewBox="0 0 32 32"
                    className="h-7 w-7 shrink-0 text-white"
                    aria-hidden="true"
                    focusable="false"
                  >
                    <path
                      fill="currentColor"
                      transform="translate(1.5 -0)"
                      d="M19.11 17.53c-.28-.14-1.65-.81-1.9-.9-.26-.1-.45-.14-.64.14-.18.28-.74.9-.9 1.08-.17.18-.33.2-.6.06-.28-.14-1.18-.43-2.25-1.39-.83-.74-1.39-1.66-1.56-1.94-.17-.28-.02-.43.13-.57.13-.13.28-.33.42-.49.14-.17.18-.28.28-.46.1-.18.05-.35-.02-.49-.07-.14-.64-1.55-.87-2.12-.23-.56-.46-.49-.64-.49h-.55c-.2 0-.49.07-.74.35-.26.28-.97.95-.97 2.32 0 1.37 1 2.69 1.14 2.88.14.18 1.97 3 4.77 4.2.67.29 1.19.46 1.6.59.67.21 1.28.18 1.76.11.54-.08 1.65-.67 1.88-1.32.23-.64.23-1.2.16-1.32-.07-.12-.26-.19-.54-.33z"
                    />
                    <path
                      fill="currentColor"
                      d="M16.01 3.2c-7.03 0-12.75 5.7-12.75 12.7 0 2.23.6 4.41 1.73 6.33L3.2 28.8l6.75-1.77a12.8 12.8 0 0 0 6.06 1.54c7.03 0 12.75-5.7 12.75-12.7S23.04 3.2 16.01 3.2zm0 23.12c-1.93 0-3.82-.52-5.47-1.5l-.39-.23-4.01 1.05 1.07-3.9-.25-.4a10.51 10.51 0 0 1-1.61-5.57c0-5.8 4.75-10.52 10.66-10.52 5.9 0 10.66 4.72 10.66 10.52 0 5.8-4.76 10.55-10.66 10.55z"
                    />
                  </svg>

                  <span className="flex flex-col leading-[1.05]">
                    <span className="font-sans text-[15px] font-semibold tracking-tight text-white">
                      WhatsApp
                    </span>
                    <span className="font-sans text-[13px] font-semibold tracking-tight text-white/95 tabular-nums">
                      +358 400 283 123
                    </span>
                  </span>
                </a>
              </div>
            </div>

            <ContactForm
              className="mt-10 space-y-6 rounded-2xl border border-white/10 bg-slate-900/70 p-6 shadow-xl backdrop-blur"
            >
              <input type="hidden" name="source" value="toinen välilehti / yhteys" />

              {/* Honeypot */}
              <input
                type="text"
                name="website"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              {/* Honeypot (2): hp_company */}
              <input
                type="text"
                name="hp_company"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
              />

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1.5 text-sm">
                  <label
                    htmlFor="name"
                    className="block text-xs font-medium uppercase tracking-[0.18em] text-slate-300"
                  >
                    {t("form.name")}
                  </label>
                  <input
                    id="name"
                    name="name"
                    type="text"
                    required
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-slate-50 outline-none ring-0 transition focus:border-orange-500"
                    placeholder={t("form.namePh")}
                  />
                </div>

                <div className="space-y-1.5 text-sm">
                  <label
                    htmlFor="company"
                    className="block text-xs font-medium uppercase tracking-[0.18em] text-slate-300"
                  >
                    {t("form.company")}
                  </label>
                  <input
                    id="company"
                    name="company"
                    type="text"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-orange-500"
                    placeholder={t("form.companyPh")}
                  />
                </div>
              </div>

              <div className="grid gap-4 md:grid-cols-2">
                <div className="space-y-1.5 text-sm">
                  <label
                    htmlFor="email"
                    className="block text-xs font-medium uppercase tracking-[0.18em] text-slate-300"
                  >
                    {t("form.email")}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    required
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-orange-500"
                    placeholder={t("form.emailPh")}
                  />
                </div>

                <div className="space-y-1.5 text-sm">
                  <label
                    htmlFor="phone"
                    className="block text-xs font-medium uppercase tracking-[0.18em] text-slate-300"
                  >
                    {t("form.phone")}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-orange-500"
                    placeholder={t("form.phonePh")}
                  />
                </div>
              </div>

              <div className="space-y-1.5 text-sm">
                <label
                  htmlFor="message"
                  className="block text-xs font-medium uppercase tracking-[0.18em] text-slate-300"
                >
                  {t("form.message")}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  required
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-amber-400"
                  placeholder={t("form.messagePh")}
                />
              </div>

              <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] leading-relaxed text-slate-400">
                  {t("form.consent")}
                </p>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center rounded-full bg-orange-500 px-6 py-2 text-sm font-semibold text-white shadow-lg shadow-black/20 transition hover:bg-orange-600"
                >
                  {t("form.submit")}
                </button>
              </div>
            </ContactForm>
          </div>
        </section>
      </main>
    </>
  );
}
