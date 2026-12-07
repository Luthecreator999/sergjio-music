import Link from "next/link";
import Image from "next/image";
import { SITE, socialEntries } from "@/lib/site";
import { upcomingEvents } from "@/lib/events";
import EventCard from "@/components/EventCard";
import YouTubeEmbed from "@/components/YouTubeEmbed";
import SocialIcon from "@/components/SocialIcon";
import { YOUTUBE_VIDEOS } from "@/lib/youtube";
import { PHOTOS } from "@/lib/photos";
import { isLocale, t, localizedHref, type Locale } from "@/lib/i18n";
import { pageMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";

// Regenerate hourly so the "upcoming shows" preview stays current.
export const revalidate = 3600;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  return isLocale(locale) ? pageMetadata(locale, "home") : {};
}

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) notFound();
  const locale = raw as Locale;
  const tr = t(locale);
  const events = upcomingEvents().slice(0, 3);

  return (
    <>
      {/* HERO — near full-screen stage: silent loop from the Vinyl Session (poster image for
          reduced motion), name, one line, two clear actions. */}
      <section className="container-site pt-2 sm:pt-4">
        <div className="relative tile-quiet flex items-end overflow-hidden h-[78svh] min-h-[520px] lg:h-[calc(100svh-7rem)] lg:min-h-[600px] lg:max-h-[860px]">
          <Image
            src="/images/sergjio-home-loop-poster.jpg"
            alt={PHOTOS.cornetStage.alt[locale]}
            fill
            priority
            sizes="(min-width: 1280px) 1184px, 100vw"
            className="object-cover object-[center_35%]"
          />
          <video
            src="/videos/sergjio-home-loop.mp4"
            poster="/images/sergjio-home-loop-poster.jpg"
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover object-[center_35%] motion-reduce:hidden"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/45 to-ink/10" />
          <div className="absolute inset-0 hidden lg:block bg-gradient-to-r from-ink/70 via-ink/20 to-transparent" />

          <div className="relative p-6 sm:p-10 lg:p-14 w-full">
            <p className="uppercase-brand text-xs sm:text-sm text-cream/80 mb-4">{tr.home.location}</p>
            <h1 className="uppercase-brand text-[clamp(3.25rem,11vw,8.5rem)] leading-[0.95] text-white drop-shadow-lg">
              {tr.home.title}
            </h1>
            <p className="uppercase-brand text-display-md text-cream/90 mt-5 max-w-2xl">{tr.home.tagline}</p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={localizedHref(locale, "/booking")} className="btn-solid">
                {tr.nav.booking}
              </Link>
              <a href={SITE.streaming.soundcloud.url} target="_blank" rel="noopener noreferrer" className="btn">
                {tr.common.listen} ↗
              </a>
              <Link href={localizedHref(locale, "/dj")} className="btn">
                {tr.nav.dj}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* TOUR — bento: 1 featured + 2 stacked */}
      <section id="sergjioontour" className="container-site py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <div>
            <p className="uppercase-brand text-xs text-cream/60 mb-3">{tr.home.tourLabel}</p>
            <h2 className="uppercase-brand text-display-lg text-white">{tr.home.upcomingShows}</h2>
          </div>
          <Link href={localizedHref(locale, "/tour")} className="btn self-start sm:self-end">
            {tr.common.seeAll}
          </Link>
        </div>

        {events.length === 0 ? (
          <p className="uppercase-brand text-cream/60">{tr.common.noUpcoming}</p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
            {events.map((e) => (
              <EventCard key={e.id} event={e} locale={locale} />
            ))}
          </div>
        )}
      </section>

      {/* ABOUT — equal split */}
      <section className="container-site py-16 sm:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-5">
          <div className="tile-quiet relative aspect-[4/5] lg:aspect-auto">
            <Image
              src={"/images/youtube-thumb-1.jpg"}
              alt="Sergjio — Saz, Cornet, DJ"
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-[center_30%]"
            />
          </div>
          <div className="tile p-8 sm:p-12 flex flex-col justify-center">
            <h2 className="uppercase-brand text-display-lg text-white">{tr.home.aboutTitle}</h2>
            <p className="text-base sm:text-lg text-cream/85 normal-case font-normal leading-relaxed mt-6">
              {tr.home.aboutP1}
            </p>
            <p className="text-base text-cream/65 normal-case font-normal leading-relaxed mt-4">
              {tr.home.aboutP2}
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href={localizedHref(locale, "/about")} className="btn">
                {tr.common.aboutSergjio}
              </Link>
              <Link href={localizedHref(locale, "/dj")} className="btn">
                {tr.common.djSergjio}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* YOUTUBE — every video its own player tile */}
      <section className="container-site py-16 sm:py-24">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10">
          <h2 className="uppercase-brand text-display-lg text-white">{tr.home.youtubeTitle}</h2>
          <a
            href={SITE.social.youtube.url}
            target="_blank"
            rel="noopener noreferrer"
            className="btn self-start sm:self-end"
          >
            YouTube ↗
          </a>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {YOUTUBE_VIDEOS.map((v) => (
            <YouTubeEmbed key={v.id} video={v} />
          ))}
        </div>
      </section>

      {/* SOCIAL TILES */}
      <section className="container-site py-16 sm:py-24">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
          {socialEntries().map(
            ([key, s]) => (
              <a
                key={s.url}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className="tile group p-6 sm:p-8 flex flex-col justify-between gap-8 min-h-[200px] sm:min-h-[220px]"
              >
                <div className="flex items-center justify-between">
                  <SocialIcon
                    network={key}
                    className="w-9 h-9 sm:w-10 sm:h-10 text-white group-hover:scale-110 transition-transform duration-300"
                  />
                  <span className="uppercase-brand text-[11px] text-cream/60">{tr.common.follow} ↗</span>
                </div>
                <p className="uppercase-brand text-xl sm:text-2xl text-white break-words">{s.handle}</p>
              </a>
            ),
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="container-site py-16 sm:py-24">
        <div className="relative tile-quiet aspect-[4/5] sm:aspect-[16/9] lg:aspect-[16/7] flex items-center justify-center text-center overflow-hidden">
          <Image
            src={"/images/cta-background.png"}
            alt=""
            fill
            sizes="100vw"
            className="object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-ink/60" />
          <div className="relative p-8 sm:p-16">
            <h2 className="uppercase-brand text-display-xl text-white">{tr.home.ctaTitle}</h2>
            <p className="text-base sm:text-lg text-cream/85 normal-case font-normal leading-relaxed mt-6 max-w-2xl mx-auto">
              {tr.home.ctaSub}
            </p>
            <div className="mt-8 flex flex-wrap gap-3 justify-center">
              <Link href={localizedHref(locale, "/booking")} className="btn-solid">{tr.home.ctaBtn}</Link>
              <Link href={localizedHref(locale, "/tour")} className="btn">{tr.common.seeAllShows}</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
