import type { Metadata } from "next";
import Image from "next/image";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { Link } from "@/i18n/navigation";
import { JsonLd } from "@/components/JsonLd";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const t = await getTranslations({ locale, namespace: "tyomme" });

  return pageMetadata({
    locale: locale as "fi" | "en",
    href: "/tyomme",
    title: t("meta.title"),
    description: t("meta.description"),
  });
}

// HERO: vaihda nämä, kun herokuva vaihtuu (ja kuvan alt-teksti alempana heron <Image>-kohdassa).
// Jos heroon ei tule videota, aseta HERO_VIDEO = null.
const HERO_IMAGE = "/videos/axopar28.jpg";
const HERO_VIDEO: string | null = "/videos/axopar28.mp4";

// 01 – Referenssi: sairaalan laboratorio, Hillerød (Tanska)
const lab = {
  hero: "/gallery/hero.labratorio.jpeg",
  before: "/gallery/labratoriokelmussa.ennnen.jpeg",
  after: "/gallery/labratoriokelmussa.jälkeen.jpeg",
  overview: "/gallery/labratoriokelmutus.jpeg",
  closeup: "/gallery/lähikuvakelmusta.labratoorio.jpeg",
};

// 03 – Galleria mosaiikkina. Järjestys ja koot on valittu niin, että ruudukko täyttyy
// ilman aukkoja sekä 2 sarakkeella (mobiili) että 4 sarakkeella (md+):
//   md+:  A B B C / A D E E / F D G G / F H G G / I I J K / L L J K
type Tile = "square" | "tall" | "wide" | "big";

const tileSpan: Record<Tile, string> = {
  square: "",
  tall: "row-span-2",
  wide: "col-span-2",
  big: "col-span-2 row-span-2",
};

// sizes: object-cover täyttää ruudun, joten leveys lasketaan ruudun JA kuvan muodon mukaan
const tileSizes: Record<Tile, string> = {
  square: "(min-width: 1152px) 270px, (min-width: 768px) 25vw, 50vw",
  tall: "(min-width: 1152px) 400px, (min-width: 768px) 35vw, 75vw",
  wide: "(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw",
  big: "(min-width: 1152px) 960px, (min-width: 768px) 90vw, 180vw",
};

const gallery: { src: string; altKey: string; tile: Tile; position?: string }[] = [
  { src: "/gallery/isovene.jpg", altKey: "gallery.isovene", tile: "tall" },
  { src: "/gallery/isovene.sivu.jpg", altKey: "gallery.isoveneSivu", tile: "wide" },
  { src: "/gallery/auto.kelmus.jpg", altKey: "gallery.autoKelmus", tile: "square" },
  { src: "/gallery/rekka.kelmussa.jpg", altKey: "gallery.rekkaKelmussa", tile: "tall" },
  { src: "/gallery/axopar28.jpg", altKey: "gallery.axopar28", tile: "wide" },
  { src: "/kelmutus.talo.jpg", altKey: "gallery.talo", tile: "tall" },
  { src: "/gallery/kelmutus.kelmut1.jpeg", altKey: "gallery.kaapelikelat", tile: "big" },
  { src: "/gallery/vene.parkissa.jpg", altKey: "gallery.veneParkissa", tile: "square" },
  { src: "/gallery/vene.ulkona.jpg", altKey: "gallery.veneUlkona", tile: "wide" },
  // Pystykuva: rajaus ylemmäs, jotta työntekijä ja kelmu näkyvät
  {
    src: "/gallery/kela.kutistumassa.jpeg",
    altKey: "gallery.kelaKutistumassa",
    tile: "tall",
    position: "object-[50%_28%]",
  },
  { src: "/gallery/saxdor.jpg", altKey: "gallery.saxdor", tile: "tall" },
  { src: "/gallery/venevaja.oviauki.jpeg", altKey: "venepaja.images.door", tile: "wide" },
];

// 02 – Ennen / jälkeen
const beforeAfter = [
  {
    before: { src: "/gallery/sar.musta.jpg", altKey: "beforeAfter.main.beforeAlt" },
    after: { src: "/gallery/sar.musta.kelmussa.jpg", altKey: "beforeAfter.main.afterAlt" },
    aspect: "aspect-[4/5]",
  },
  {
    before: { src: "/gallery/saxdor.aloitus.jpg", altKey: "beforeAfter.row1.beforeAlt" },
    after: { src: "/gallery/isovene.sivu.jpg", altKey: "beforeAfter.row1.afterAlt" },
    aspect: "aspect-[4/3]",
  },
  {
    before: { src: "/gallery/sar.jpg", altKey: "beforeAfter.row2.beforeAlt" },
    after: { src: "/gallery/sar.kelmussa.jpg", altKey: "beforeAfter.row2.afterAlt" },
    aspect: "aspect-[4/3]",
  },
];

const kickerClass = "text-xs font-semibold uppercase tracking-[0.25em] text-[#f08a00] md:text-sm";

function SectionHeading({ number, title }: { number: string; title: string }) {
  return (
    <div className="flex items-end gap-4 border-b border-white/10 pb-6 md:gap-6 md:pb-8">
      <span aria-hidden className="font-serif text-6xl leading-[0.8] text-[#f08a00] md:text-8xl">
        {number}
      </span>
      <h2 className="font-serif text-4xl leading-tight md:text-6xl">{title}</h2>
    </div>
  );
}

function GalleryTile({
  src,
  alt,
  tile,
  position = "",
}: {
  src: string;
  alt: string;
  tile: Tile;
  position?: string;
}) {
  return (
    <div className={`group relative overflow-hidden rounded-2xl bg-slate-900 ${tileSpan[tile]}`}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={tileSizes[tile]}
        className={`object-cover ${position} transition-transform duration-700 ease-out group-hover:scale-105`}
      />
      {/* Kuvateksti näkyy hiiren ollessa kuvan päällä (sama teksti on jo kuvan alt-tekstinä) */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 flex items-end bg-gradient-to-t from-black/75 via-black/10 to-transparent p-4 opacity-0 transition-opacity duration-500 group-hover:opacity-100 md:p-5"
      >
        <p className="translate-y-2 text-sm leading-snug text-white transition-transform duration-500 group-hover:translate-y-0">
          {alt}
        </p>
      </div>
    </div>
  );
}

// Ennen/jälkeen-pari yhtenä korttina: kuvat vierekkäin, nuoli keskellä.
// stackOnMobile: vaakakuvat allekkain mobiilissa (nuoli kääntyy osoittamaan alas).
function Comparison({
  before,
  after,
  labels,
  aspect,
  sizes,
  stackOnMobile = false,
}: {
  before: { src: string; alt: string };
  after: { src: string; alt: string };
  // Ilman labelsia kuviin ei tule Ennen/Jälkeen-tekstejä
  labels?: { before: string; after: string };
  aspect: string;
  sizes: string;
  stackOnMobile?: boolean;
}) {
  const halves = [
    { ...before, label: labels?.before, pill: "bg-black/60" },
    { ...after, label: labels?.after, pill: "bg-[#f08a00]" },
  ];

  return (
    <div
      className={`relative grid gap-1 overflow-hidden rounded-3xl bg-slate-950 ring-1 ring-white/10 md:gap-1.5 ${
        stackOnMobile ? "grid-cols-1 md:grid-cols-2" : "grid-cols-2"
      }`}
    >
      {halves.map((h) => (
        <div key={h.src} className={`group relative overflow-hidden ${aspect}`}>
          <Image
            src={h.src}
            alt={h.alt}
            fill
            sizes={sizes}
            className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
          />
          {h.label ? (
            <span
              className={`pointer-events-none absolute left-3 top-3 rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider text-white backdrop-blur md:left-5 md:top-5 md:px-4 md:py-1.5 md:text-sm ${h.pill}`}
            >
              {h.label}
            </span>
          ) : null}
        </div>
      ))}

      <span
        aria-hidden
        className={`pointer-events-none absolute left-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-[#f08a00] text-lg text-white shadow-lg ring-4 ring-slate-950 md:h-14 md:w-14 md:text-2xl ${
          stackOnMobile ? "rotate-90 md:rotate-0" : ""
        }`}
      >
        →
      </span>
    </div>
  );
}

export default async function TyommePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations({ locale, namespace: "tyomme" });
  const tAll = await getTranslations({ locale });

  const labels = { before: t("beforeAfter.labels.before"), after: t("beforeAfter.labels.after") };

  return (
    <main className="bg-slate-950 text-white">
      <JsonLd
        data={breadcrumbSchema(locale as "fi" | "en", [
          { name: tAll("nav.home"), href: "/" },
          { name: t("hero.title"), href: "/tyomme" },
        ])}
      />

      {/* ============ HERO (koko näytön korkuinen) ============ */}
      <section className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-slate-950 text-white">
        <div className="absolute inset-0 -z-10">
          {/* Posteri (LCP) heti, video vasta sivun latauduttua. sizes: kuva (~2,07:1) täyttää koko
              näytön korkuisen heron, joten pystynäytöllä se on noin 208vh leveä. */}
          <Image
            src={HERO_IMAGE}
            alt={t("gallery.axopar28")}
            fill
            preload
            fetchPriority="high"
            sizes="max(100vw, 208vh)"
            className="object-cover"
          />
          {HERO_VIDEO ? <BackgroundVideo src={HERO_VIDEO} /> : null}
          <div className="absolute inset-0 bg-slate-950/45" />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/60 via-transparent to-slate-950" />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950/70 via-slate-950/10 to-transparent" />
        </div>

        <div className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-end px-4 pb-16 pt-36 md:pb-24">
          <h1 className="font-serif text-[length:clamp(64px,15vw,168px)] leading-[0.9] tracking-tight drop-shadow-lg">
            {t("hero.title")}
          </h1>
          <span aria-hidden className="mt-8 block h-1 w-20 rounded-full bg-[#f08a00] md:mt-10" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-white/90 drop-shadow md:text-2xl md:leading-relaxed">
            {t("hero.body")}
          </p>
        </div>

        {/* Vierityskehote */}
        <a
          href="#laboratorio"
          aria-hidden
          tabIndex={-1}
          className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 text-white/70 transition hover:text-white md:block"
        >
          <svg viewBox="0 0 24 24" className="h-7 w-7 motion-safe:animate-bounce" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </section>

      {/* ============ 01 – REFERENSSI: SAIRAALAN LABORATORIO, HILLERØD ============ */}
      <section id="laboratorio" aria-labelledby="laboratorio-otsikko" className="bg-slate-950 text-white">
        {/* Laboratorion oma hero: mobiilissa kuva ylhäällä ja teksti sen alaosan päällä,
            työpöydällä kuva oikealla puoliskolla ja teksti vasemmalla */}
        <div className="relative isolate overflow-hidden">
          <div className="absolute inset-x-0 top-0 -z-10 h-[75svh] lg:inset-y-0 lg:left-auto lg:h-auto lg:w-[58%]">
            <Image
              src={lab.hero}
              alt={t("laboratorio.heroAlt")}
              fill
              sizes="(min-width: 1024px) 58vw, 100vw"
              className="object-cover object-[50%_45%]"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/50 via-transparent via-25% to-slate-950 to-85% lg:hidden" />
            <div className="absolute inset-0 hidden bg-gradient-to-r from-slate-950 via-slate-950/20 via-35% to-transparent lg:block" />
            <div className="absolute inset-0 hidden bg-gradient-to-b from-slate-950/80 via-transparent via-30% to-slate-950/70 lg:block" />
            <div className="absolute inset-0 hidden bg-gradient-to-t from-slate-950/85 via-slate-950/25 via-40% to-transparent to-70% lg:block" />
          </div>

          <div className="mx-auto flex min-h-[100svh] max-w-6xl flex-col justify-end px-4 pb-16 pt-[50svh] md:pb-20 lg:justify-center lg:py-16">
            <div className="lg:w-[52%]">
              <div className="flex items-center gap-4 drop-shadow">
                <span aria-hidden className="font-serif text-6xl leading-none text-[#f08a00] md:text-7xl">
                  01
                </span>
                <span aria-hidden className="h-px w-10 bg-white/30 md:w-14" />
                <p className="text-xs font-semibold uppercase tracking-[0.25em] text-white/80 md:text-sm">
                  {t("laboratorio.eyebrow")}
                </p>
              </div>

              <h2
                id="laboratorio-otsikko"
                className="mt-6 font-serif text-[length:clamp(44px,7.5vw,80px)] leading-[1.02] tracking-tight drop-shadow md:mt-8"
              >
                {t("laboratorio.title")}
              </h2>
              <p className="mt-6 max-w-xl text-lg leading-relaxed text-white/85 drop-shadow md:text-xl md:leading-relaxed">
                {t("laboratorio.lead")}
              </p>
            </div>

            {/* Iso maininta: työpöydällä kuvan päällä oikealla alhaalla, mobiilissa tekstin jatkona */}
            <p className="mt-12 max-w-md drop-shadow-lg lg:absolute lg:bottom-[12%] lg:right-[max(1rem,calc((100%-72rem)/2+1rem))] lg:mt-0 lg:text-right">
              <span className="block font-serif text-[length:clamp(96px,13vw,190px)] leading-none text-[#f08a00]">
                {t("laboratorio.highlight.value")}
              </span>{" "}
              <span className="mt-3 block font-serif text-2xl leading-snug text-white md:mt-8 md:text-[34px] md:leading-tight">
                {t("laboratorio.highlight.text")}
              </span>
            </p>
          </div>
        </div>

        {/* Lähtötilanne + ratkaisu */}
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-32">
          <div className="grid gap-14 md:grid-cols-2 md:gap-0 md:divide-x md:divide-white/10">
            <div className="md:pr-14">
              <p className={kickerClass}>{t("laboratorio.challenge.kicker")}</p>
              <h3 className="mt-4 font-serif text-3xl leading-tight md:text-[42px]">
                {t("laboratorio.challenge.title")}
              </h3>
              <p className="mt-6 text-base leading-relaxed text-white/75 md:text-lg">
                {t("laboratorio.challenge.body")}
              </p>
            </div>
            <div className="md:pl-14">
              <p className={kickerClass}>{t("laboratorio.solution.kicker")}</p>
              <h3 className="mt-4 font-serif text-3xl leading-tight md:text-[42px]">
                {t("laboratorio.solution.title")}
              </h3>
              <p className="mt-6 text-base leading-relaxed text-white/75 md:text-lg">
                {t("laboratorio.solution.body1")}
              </p>
              <p className="mt-4 text-base leading-relaxed text-white/75 md:text-lg">
                {t("laboratorio.solution.body2")}
              </p>
            </div>
          </div>

          {/* Hupat paikoillaan → kutistettu (ilman Ennen/Jälkeen-tekstejä) */}
          <div className="mt-16 md:mt-24">
            <Comparison
              stackOnMobile
              aspect="aspect-[4/3]"
              sizes="(min-width: 1152px) 560px, (min-width: 768px) 50vw, 100vw"
              before={{ src: lab.before, alt: t("laboratorio.gallery.beforeAlt") }}
              after={{ src: lab.after, alt: t("laboratorio.gallery.afterAlt") }}
            />
          </div>
        </div>

        {/* Lopputulos + kuvat */}
        <div className="mx-auto max-w-6xl px-4 pb-20 md:pb-32">
          <div className="grid gap-8 md:grid-cols-12 md:items-end md:gap-10">
            <div className="md:col-span-7">
              <p className={kickerClass}>{t("laboratorio.result.kicker")}</p>
              <h3 className="mt-4 font-serif text-[length:clamp(40px,6vw,72px)] leading-[1.02] tracking-tight">
                {t("laboratorio.result.title")}
              </h3>
            </div>
            <p className="text-base leading-relaxed text-white/75 md:col-span-5 md:text-lg">
              {t("laboratorio.result.body")}
            </p>
          </div>

          <h3 className="mt-16 text-xs font-semibold uppercase tracking-[0.25em] text-white/60 md:mt-20 md:text-sm">
            {t("laboratorio.gallery.title")}
          </h3>
          <div className="mt-6 grid gap-3 md:grid-cols-12 md:gap-4">
            <div className="group relative aspect-[4/3] overflow-hidden rounded-2xl bg-slate-900 md:col-span-8">
              <Image
                src={lab.overview}
                alt={t("laboratorio.gallery.overviewAlt")}
                fill
                sizes="(min-width: 1152px) 740px, (min-width: 768px) 66vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
            <div className="group relative aspect-[4/5] overflow-hidden rounded-2xl bg-slate-900 md:col-span-4 md:aspect-auto">
              <Image
                src={lab.closeup}
                alt={t("laboratorio.gallery.closeupAlt")}
                fill
                sizes="(min-width: 1152px) 440px, (min-width: 768px) 40vw, 100vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />
            </div>
          </div>
        </div>

        {/* CTA */}
        <div className="mx-auto max-w-6xl px-4 pb-24 md:pb-32">
          <div className="relative isolate overflow-hidden rounded-3xl bg-white/[0.04] px-6 py-12 ring-1 ring-white/10 md:px-14 md:py-16">
            <div
              aria-hidden
              className="absolute -right-24 -top-24 -z-10 h-72 w-72 rounded-full bg-[#f08a00] opacity-30 blur-3xl"
            />
            <div className="grid gap-8 md:grid-cols-[1fr_auto] md:items-center md:gap-12">
              <div>
                <h3 className="font-serif text-3xl leading-tight md:text-5xl">{t("laboratorio.cta.title")}</h3>
                <p className="mt-4 max-w-2xl text-base leading-relaxed text-white/80 md:text-lg">
                  {t("laboratorio.cta.body")}
                </p>
              </div>
              <div className="flex flex-col gap-3 sm:flex-row md:flex-col">
                <Link
                  href="/#yhteys"
                  className="inline-flex items-center justify-center rounded-md bg-[#f08a00] px-6 py-3 text-center font-semibold text-white shadow hover:bg-[#e27f00]"
                >
                  {t("laboratorio.cta.button")}
                </Link>
                <Link
                  href="/teollisuuskelmutus"
                  className="inline-flex items-center justify-center rounded-md border border-white/25 px-6 py-3 text-center font-semibold text-white hover:bg-white/10"
                >
                  {t("laboratorio.cta.secondary")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ============ 02 – ENNEN & JÄLKEEN ============ */}
      <section id="ennen-jalkeen" className="border-t border-white/10 bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <SectionHeading number="02" title={t("beforeAfter.title")} />

          {/* Aina kaksi kuvaa rinnakkain, myös mobiilissa */}
          <div className="mt-10 space-y-6 md:mt-14 md:space-y-10">
            {beforeAfter.map((pair) => (
              <Comparison
                key={pair.before.src}
                aspect={pair.aspect}
                sizes="(min-width: 1152px) 560px, 50vw"
                labels={labels}
                before={{ src: pair.before.src, alt: t(pair.before.altKey) }}
                after={{ src: pair.after.src, alt: t(pair.after.altKey) }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ============ 03 – KUVIA TOTEUTUKSISTA ============ */}
      <section id="galleria" className="border-t border-white/10 bg-slate-950 text-white">
        <div className="mx-auto max-w-6xl px-4 py-20 md:py-28">
          <SectionHeading number="03" title={t("gallerySection.title")} />

          <div className="mt-10 grid grid-flow-row-dense auto-rows-[44vw] grid-cols-2 gap-3 md:mt-14 md:auto-rows-[22vw] md:grid-cols-4 md:gap-4 xl:auto-rows-[260px]">
            {gallery.map((img) => (
              <GalleryTile
                key={img.src}
                src={img.src}
                alt={t(img.altKey)}
                tile={img.tile}
                position={img.position}
              />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
