import Image from "next/image";
import { Link } from "@/i18n/navigation";
import { BackgroundVideo } from "@/components/BackgroundVideo";
import { ClickToPlayVideo } from "@/components/ClickToPlayVideo";
import { ContactForm } from "@/components/ContactForm";
import { JsonLd } from "@/components/JsonLd";

import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { pageMetadata } from "@/lib/seo";
import { bagProductSchema, installVideoSchema, orderHowToSchema, serviceSchema } from "@/lib/schema";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;

  const t = await getTranslations({ locale, namespace: "home.meta" });

  return pageMetadata({
    locale: locale as "fi" | "en",
    href: "/",
    title: t("title"),
    description: t("description"),
  });
}



// heron nappien tyyli (kaikki napit samanvärisiä)
const heroButton =
  "inline-flex h-11 items-center justify-center gap-1.5 rounded-md border border-white/60 bg-white/10 px-3 text-[14px] font-semibold text-white shadow backdrop-blur-sm transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70 sm:h-12 sm:gap-2 sm:px-6 sm:text-[16px]";

function PhoneIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 20 20" className={className} aria-hidden="true" focusable="false">
      <path
        fill="currentColor"
        d="M2 3.5A1.5 1.5 0 0 1 3.5 2h1.148a1.5 1.5 0 0 1 1.465 1.175l.716 3.223a1.5 1.5 0 0 1-1.052 1.767l-.933.267c-.41.117-.643.555-.48.95a11.542 11.542 0 0 0 6.254 6.254c.395.163.833-.07.95-.48l.267-.933a1.5 1.5 0 0 1 1.767-1.052l3.223.716A1.5 1.5 0 0 1 18 15.352V16.5a1.5 1.5 0 0 1-1.5 1.5H15c-1.149 0-2.263-.15-3.326-.43A13.022 13.022 0 0 1 2.43 8.326 13.019 13.019 0 0 1 2 5V3.5Z"
      />
    </svg>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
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
  );
}

export default async function HomePage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  setRequestLocale(locale);

  const t = await getTranslations("home");
  const tAll = await getTranslations();
  const l = locale as "fi" | "en";
  const orderSteps = t.raw("order.steps") as { title: string; text: string }[];

  return (
    <main className="pt-0">
      {/* etusivulla esitellyt palvelut, näkyvä pussin hinta (Axopar 28) ja asennusvideo */}
      <JsonLd data={serviceSchema(l, tAll, "bags")} />
      <JsonLd data={serviceSchema(l, tAll, "boatService")} />
      <JsonLd data={serviceSchema(l, tAll, "industrial")} />
      <JsonLd data={serviceSchema(l, tAll, "onsite")} />
      <JsonLd data={bagProductSchema(l, tAll, "axopar28")} />
      <JsonLd data={installVideoSchema(l, tAll)} />
      <JsonLd data={orderHowToSchema(l, tAll, orderSteps)} />

      {/* HERO (looppaava video taustalla) */}
      <section className="relative min-h-[78vh] overflow-hidden border-b border-black/10">
        {/* Posteri on sivun LCP-elementti: ladataan heti. Video ladataan vasta sivun latauduttua
            ja peittää posterin, kun se alkaa pyöriä. sizes: object-cover rajaa 16:9-kuvan
            heron korkeuden (min. 78vh) mukaan, joten pystynäytöllä kuva on 78vh × 16/9 ≈ 139vh leveä.
            Laatu 50 pitää täyden resoluution mutta pudottaa koon 49 kB -> 16 kB (AVIF). */}
        <Image
          src="/hero-poster.jpg"
          alt={t("hero.imageAlt")}
          fill
          preload
          fetchPriority="high"
          sizes="max(100vw, 139vh)"
          quality={50}
          className="object-cover"
        />
        <BackgroundVideo src="/hero-loop.mp4" />

        {/* sinertävä overlay kuten kuvassa */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#4f90b4]/60 via-[#5aa0c0]/35 to-transparent" />

        {/* header on absolute; varataan tilaa */}
        <div className="relative mx-auto max-w-6xl px-4 pb-14 pt-24">
          <div className="relative mt-50 max-w-3xl">
            {/* Näkymättömät tilanvaraajat alkuperäisellä tekstikoolla: ne määräävät heron korkeuden,
                joten hero ei veny, vaikka näkyvää tekstiä suurennetaan. Teksti tulee data-attribuutista,
                jotta se ei ole sivun sisällössä kahteen kertaan. */}
            <div
              aria-hidden
              data-text={t("hero.title")}
              className="invisible font-serif text-[44px] leading-[1.05] before:content-[attr(data-text)] sm:text-[56px]"
            />
            <div
              aria-hidden
              data-text={t("hero.body")}
              className="invisible mt-4 max-w-2xl text-[16px] leading-relaxed before:content-[attr(data-text)] sm:text-[18px]"
            />

            {/* Näkyvä teksti ja napit: ankkuroitu tilanvaraajien alareunan alapuolelle (heron alatäytteeseen)
                ja kasvavat ylöspäin, joten napitkaan eivät venytä heroa */}
            <div className="absolute -bottom-8 left-0 w-full sm:-bottom-6 lg:w-[56rem] lg:translate-y-12">
              {/* Kuvaava H1 pienenä yläotsikkona (kuten Meistä-sivulla); iso otsikko on iskulause */}
              <h1 className="mb-3 text-xs uppercase tracking-[0.22em] text-white/90 drop-shadow-[0_2px_2px_rgba(0,0,0,0.75)] md:text-sm">
                {t("hero.h1")}
              </h1>
              {/* mobiilissa fonttikoko seuraa näytön leveyttä, jotta otsikko rivittyy samoin kaikissa puhelimissa */}
              <p className="font-serif text-[length:clamp(44px,calc((100vw_-_32px)/6.8),58px)] leading-[1.05] text-white drop-shadow sm:text-[64px] lg:text-[80px]">
                {t("hero.title")}
              </p>
              <p className="mt-4 max-w-2xl text-[20px] leading-relaxed text-white/95 drop-shadow sm:text-[21px] lg:max-w-3xl lg:text-[24px]">
                {t("hero.body")}
              </p>

              <div className="mt-4 flex flex-wrap gap-2 sm:mt-7 sm:gap-3">
                <a href="tel:+358400283123" className={heroButton}>
                  <PhoneIcon className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" />
                  {t("hero.callCta")}
                </a>

                <a
                  href="https://wa.me/358400283123"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={t("contact.whatsappAria")}
                  className={heroButton}
                >
                  <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 sm:h-[22px] sm:w-[22px]" />
                  WhatsApp
                </a>

                <Link href="/palvelut" className={heroButton}>
                  {t("hero.servicesCta")}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lyhyt esittely heron jälkeen: kertoo hakukoneille ja tekoälyhauille, mitä yritys tekee */}
      <section className="border-b border-black/10 bg-white">
        <div className="mx-auto max-w-4xl px-6 py-14 text-center md:py-20">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#f08a00] md:text-sm">
            {t("intro.kicker")}
          </p>
          <h2 className="mt-4 font-serif text-[32px] leading-tight text-black md:text-[44px]">
            {t("intro.title")}
          </h2>
          <span aria-hidden className="mx-auto mt-6 block h-1 w-16 rounded-full bg-[#f08a00]" />
          <p className="mx-auto mt-6 max-w-2xl font-serif text-lg leading-relaxed text-black/80 md:text-xl">
            {t("intro.body")}
          </p>
          <ul className="mt-8 flex flex-wrap justify-center gap-2 md:gap-3">
            {(t.raw("intro.points") as string[]).map((point) => (
              <li
                key={point}
                className="rounded-full border border-black/10 bg-gray-50 px-4 py-1.5 text-sm font-medium text-black/80"
              >
                {point}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Valmiit kutistepussit */}
      <section className="group relative overflow-hidden border-b border-black/10 transition hover:ring-1 hover:ring-white/20">
        <Image
          src="/saxdor.jpg"
          alt={tAll("images.saxdor")}
          fill
          sizes="100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/65 via-black/35 to-black/15" />

        <div className="relative mx-auto grid max-w-6xl gap-6 px-4 py-12 sm:grid-cols-[1fr_auto] sm:items-end">
          <div>
            <h2 className="font-serif text-[40px] leading-tight text-white drop-shadow">
              {t("bags.title")}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/90">
              {t("bags.body1")}
              <br />
              <br /> {t("bags.body2")}
            </p>
            <Link
              href="/kutistepussi-vai-pressu"
              className="mt-4 inline-block text-sm font-semibold text-white underline decoration-white/40 underline-offset-4 drop-shadow hover:decoration-white"
            >
              {t("bags.compareLink")} →
            </Link>
          </div>

          <Link
            href="/kutistepussit"
            className="inline-flex items-center justify-center rounded-md bg-[#f08a00] px-5 py-3 font-semibold text-white shadow hover:bg-[#e27f00]"
          >
            {t("bags.cta")}
          </Link>
        </div>
      </section>

      {/* 2 korttia: veneiden huollot & venepajat (sama rakenne kuin alemmat kortit) */}
      <section className="border-b border-black/10">
        <div className="grid w-full grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 sm:divide-x sm:divide-white/10">
          {/* Veneiden huollot & korjaukset */}
          <div className="group relative min-h-[260px] overflow-hidden transition hover:ring-1 hover:ring-white/20">
            <Image
              src="/gallery/whatsapp-vene-traileri.jpg"
              alt={tAll("images.veneTraileri")}
              fill
              quality={50}
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />

            <div className="absolute inset-0 bg-black/70" />

            <div className="relative p-6 text-white">
              <h2 className="font-serif text-[28px]">{t("boatService.title")}</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/90">
                {t("boatService.body")}
              </p>

              <Link
                href="/veneenhuollot"
                className="mt-6 inline-flex rounded-md bg-[#f08a00] px-5 py-2.5 font-semibold text-white shadow hover:bg-[#e27f00]"
              >
                {t("boatService.cta")}
              </Link>
            </div>
          </div>

          {/* Venepajat & suojatut työtilat (linkki Työmme-sivun referenssiin) */}
          <div className="group relative min-h-[260px] overflow-hidden transition hover:ring-1 hover:ring-white/20">
            <Image
              src="/gallery/venevaja.jpeg"
              alt={t("venepaja.imageAlt")}
              fill
              quality={50}
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />

            <div className="absolute inset-0 bg-black/70" />

            <div className="relative p-6 text-white">
              <h2 className="font-serif text-[28px]">{t("venepaja.title")}</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/90">
                {t("venepaja.body")}
              </p>

              <Link
                href="/veneen-talvikatos"
                className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#f08a00] px-5 py-2.5 font-semibold text-white shadow hover:bg-[#e27f00]"
              >
                {t("venepaja.cta")}
                <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2 korttia */}
      <section className="border-b border-black/10">
        <div className="grid w-full grid-cols-1 divide-y divide-white/10 sm:grid-cols-2 sm:divide-y-0 sm:divide-x sm:divide-white/10">
          {/* ENSIN: Teollisuus & laitteet (oli ennen oikealla) */}
          <div className="group relative min-h-[260px] overflow-hidden transition hover:ring-1 hover:ring-white/20">
            <Image
              src="/gallery/rekka.kelmussa.jpg"
              alt={tAll("images.rekkaKelmussa")}
              fill
              quality={50}
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover object-[50%_23%] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />

            <div className="absolute inset-0 bg-black/70" />

            <div className="relative p-6 text-white">
              <h2 className="font-serif text-[28px]">{t("cards.industry.title")}</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/90">
                {t("cards.industry.body")}
              </p>

              <Link
                href="/teollisuuskelmutus"
                className="mt-6 inline-flex rounded-md bg-[#f08a00] px-5 py-2.5 font-semibold text-white shadow hover:bg-[#e27f00]"
              >
                {t("cards.industry.cta")}
              </Link>
            </div>
          </div>

          {/* TOISENA: Kelmutus paikan päällä (oli ennen vasemmalla) */}
          <div className="group relative min-h-[260px] overflow-hidden transition hover:ring-1 hover:ring-white/20">
            <Image
              src="/kelmutetaan.jpg"
              alt={tAll("images.kelmutetaan")}
              fill
              quality={50}
              sizes="(min-width: 640px) 50vw, 100vw"
              className="object-cover object-[50%_20%] transition-transform duration-700 ease-out group-hover:scale-[1.05]"
            />

            <div className="absolute inset-0 bg-black/65" />

            <div className="relative p-6 text-white">
              <h2 className="font-serif text-[28px]">{t("cards.onsite.title")}</h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-white/90">
                {t("cards.onsite.body1")}
                <br />
                {t("cards.onsite.body2")}
              </p>

              <Link
                href="/palvelut#hinnat"
                className="mt-6 inline-flex rounded-md bg-[#f08a00] px-5 py-2.5 font-semibold text-white shadow hover:bg-[#e27f00]"
              >
                {t("cards.onsite.cta")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Pehmeä siirtymä (tumma → vaalea) */}
      <div
        aria-hidden
        className="h-16 bg-gradient-to-b from-slate-950/55 via-slate-950/15 to-slate-50"
      />

      {/* Nopea asennus... + video */}
      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:py-16">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="font-serif text-[38px] leading-tight text-slate-900 sm:text-[44px]">
              {t("install.title")}
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-slate-700 sm:text-[15px]">
              {t("install.body1")}
              <br></br>
              {t("install.body2")}
            </p>
          </div>

          <div className="mx-auto mt-10 max-w-5xl">
            <div className="overflow-hidden rounded-2xl border border-black/10 bg-black shadow-[0_24px_70px_-40px_rgba(0,0,0,0.45)]">
              <ClickToPlayVideo
                src="/axopar38.mp4"
                poster={{ src: "/axopar38-poster.jpg", width: 1803, height: 869, alt: t("install.posterAlt") }}
                sizes="(min-width: 1056px) 1024px, 100vw"
                playLabel={t("install.playAria")}
              />
            </div>
          </div>

          <div className="mt-10 flex justify-center">
            <Link
              href="/tyomme"
              className="inline-flex items-center justify-center rounded-full bg-[#f08a00] px-8 py-3 font-semibold text-white shadow hover:bg-[#e27f00]"
            >
              {t("install.cta")}
            </Link>
          </div>
        </div>
      </section>

      {/* Näin tilaat kutistepussin: numeroidut vaiheet + tarjouspyyntö ja vertailulinkki */}
      <section id="tilaus" className="scroll-mt-24 border-t border-black/5 bg-slate-50">
        <div className="mx-auto max-w-3xl px-4 py-14 sm:py-16">
          <h2 className="text-center font-serif text-[32px] leading-tight text-slate-900 sm:text-[38px]">
            {t("order.title")}
          </h2>

          <ol className="mt-8 space-y-3">
            {orderSteps.map((step, i) => (
              <li
                key={step.title}
                className="flex gap-4 rounded-2xl border border-black/10 bg-white p-5 shadow-sm"
              >
                <span
                  aria-hidden="true"
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#f08a00] font-semibold text-white"
                >
                  {i + 1}
                </span>
                <p className="text-sm leading-relaxed text-slate-700 sm:text-[15px]">
                  <strong className="font-semibold text-slate-900">{step.title}</strong> {step.text}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href="#yhteys"
              className="inline-flex items-center justify-center rounded-full bg-[#f08a00] px-8 py-3 font-semibold text-white shadow hover:bg-[#e27f00]"
            >
              {t("order.quoteCta")}
            </a>
            <Link
              href="/kutistepussi-vai-pressu"
              className="inline-flex items-center justify-center rounded-full border border-slate-300 bg-white px-5 py-3 text-center text-sm font-semibold leading-snug text-slate-900 shadow-sm hover:bg-slate-100 sm:px-6 sm:text-base"
            >
              {t("bags.compareLink")} →
            </Link>
          </div>
        </div>
      </section>

      {/* Promo + lupaus yhtenäisenä bandina (ei valkoisia pyöreitä kortteja) */}
      <section className="relative overflow-hidden bg-[#0b1a33]">
        {/* kevyt “valo”-fiilis ilman kortteja */}
        <div
          aria-hidden
          className="absolute inset-0 opacity-[0.55]"
          style={{
            background:
              "radial-gradient(900px circle at 15% 0%, rgba(255,255,255,0.14), transparent 55%), radial-gradient(900px circle at 85% 65%, rgba(240,138,0,0.14), transparent 55%)",
          }}
        />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:py-16">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Promo vasen */}
            <div className="lg:col-span-7">
              <h2 className="font-serif text-[28px] leading-tight text-white sm:text-[34px]">
                {t("promo.title")}
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-[15px] whitespace-pre-line">
                {t("promo.body")}
              </p>
            </div>

            {/* Lupaus oikea: callout-tyyli (ei pyöreä laatikko) */}
            <div className="lg:col-span-5">
              <div className="border-l-2 border-[#f08a00] pl-5">
                <p className="font-serif text-[16px] leading-relaxed text-white/90 sm:text-[17px]">
                  {t("promise.body")}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Yhteydenottolomake */}
      <section id="yhteys" className="relative bg-slate-950 py-16 md:py-20">
        {/* Taustakuva */}
        <div className="absolute inset-0">
          <Image
            src="/kutistepussi.sivu.jpg"
            alt={t("contact.bgAlt")}
            fill
            quality={50}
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
              <Link
                href="https://wa.me/358400283123"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={t("contact.whatsappAria")}
                className="group inline-flex h-12 items-center gap-3 rounded-full bg-[#25D366] px-5 shadow-lg shadow-black/30 ring-1 ring-white/10 transition hover:bg-[#1EBE5D] hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/70"
              >
                {/* WhatsApp-logo (isompi) */}
                <WhatsAppIcon className="h-7 w-7 shrink-0 text-white" />

                {/* Teksti isompi mutta nappi ei kasva (h-12) */}
                <span className="flex flex-col leading-[1.05]">
                  <span className="font-sans text-[15px] font-semibold tracking-tight text-white">
                    WhatsApp
                  </span>
                  <span className="font-sans text-[13px] font-semibold tracking-tight text-white/95 tabular-nums">
                    +358 400 283 123
                  </span>
                </span>
              </Link>
            </div>
          </div>

          <ContactForm
            className="mt-10 space-y-6 rounded-2xl border border-white/10 bg-slate-900/70 p-6 shadow-xl backdrop-blur"
          >
            <input type="hidden" name="source" value="etusivu / yhteys" />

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
                  {t("form.nameLabel")}
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-slate-50 outline-none ring-0 transition focus:border-orange-500"
                  placeholder={t("form.namePlaceholder")}
                />
              </div>

              <div className="space-y-1.5 text-sm">
                <label
                  htmlFor="company"
                  className="block text-xs font-medium uppercase tracking-[0.18em] text-slate-300"
                >
                  {t("form.companyLabel")}
                </label>
                <input
                  id="company"
                  name="company"
                  type="text"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-orange-500"
                  placeholder={t("form.companyPlaceholder")}
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-1.5 text-sm">
                <label
                  htmlFor="email"
                  className="block text-xs font-medium uppercase tracking-[0.18em] text-slate-300"
                >
                  {t("form.emailLabel")}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-orange-500"
                  placeholder={t("form.emailPlaceholder")}
                />
              </div>

              <div className="space-y-1.5 text-sm">
                <label
                  htmlFor="phone"
                  className="block text-xs font-medium uppercase tracking-[0.18em] text-slate-300"
                >
                  {t("form.phoneLabel")}
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-orange-500"
                  placeholder={t("form.phonePlaceholder")}
                />
              </div>
            </div>

            <div className="space-y-1.5 text-sm">
              <label
                htmlFor="message"
                className="block text-xs font-medium uppercase tracking-[0.18em] text-slate-300"
              >
                {t("form.messageLabel")}
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="w-full rounded-xl border border-white/15 bg-black/40 px-3 py-2 text-sm text-slate-50 outline-none transition focus:border-amber-400"
                placeholder={t("form.messagePlaceholder")}
              />
            </div>

            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] leading-relaxed text-slate-400">{t("form.consent")}</p>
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
  );
}
