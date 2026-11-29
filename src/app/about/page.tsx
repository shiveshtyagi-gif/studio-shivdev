import type { Metadata } from "next";
import Link from "next/link";
import { PlayIcon } from "@/components/PlayIcon";
import { VideoPopup } from "@/components/VideoPopup";
import { VideoStatsLine } from "@/components/VideoStatsLine";
import { HOME_ARTIST_COUNT } from "@/lib/artists";
import { BAND } from "@/lib/band";
import { getArtists } from "@/lib/data";
import { posterSrcSet, youtubeUrl, VIDEOS } from "@/lib/videos";
import { getVideoStats, newestFirst } from "@/lib/youtube-stats";

export const metadata: Metadata = {
  title: "About",
  description: "The story behind Studio Shivdev, an independent music label.",
};

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

// What we do. Each card has a title, a line of text and a simple line icon.
const strengths = [
  {
    title: "Original music",
    body: "Our own songs, from the first line of a lyric to the final mix.",
    icon: <path d="M9 18V5l11-2v13M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm11-2a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z" />,
  },
  {
    title: "Studio recording",
    body: "A studio of our own in Faridabad, where voices and instruments are recorded.",
    icon: <path d="M12 15a3.5 3.5 0 0 0 3.500-3.5v-5a3.500 3.500 0 0 0-7 0v5A3.500 3.500 0 0 0 12 15Zm-7-4a7 7 0 0 0 14 0M12 18v3m-4 0h8" />,
  },
  {
    title: "Music production",
    body: "Singers, composers, lyricists and producers working on a song together.",
    icon: <path d="M4 21v-7m0-4V3m8 18v-9m0-4V3m8 18v-5m0-4V3M2 14h4m4-6h4m4 8h4" />,
  },
  {
    title: "In-house band",
    body: "The Troop brings keys, guitars, bass, drums and vocals under one roof.",
    icon: <path d="M17 20v-2a4 4 0 0 0-4-4H7a4 4 0 0 0-4 4v2m7-10a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7Zm11 10v-2a4 4 0 0 0-3-3.9M15 3.100a3.500 3.500 0 0 1 0 6.800" />,
  },
  {
    title: "Music videos",
    body: "Our releases come with their own videos, filmed and edited with our team.",
    icon: <path d="M3 7a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Zm12 3 6-3v10l-6-3" />,
  },
  {
    title: "A home for new artists",
    body: "A place to record, release and grow an audience, with people beside you.",
    icon: <path d="M3 11 12 3l9 8M5 10v10h14V10M10 20v-6h4v6" />,
  },
];

/** A section's centred label, two-tone heading and one line of text. */
function Heading({ label, title, accent, text }: { label: string; title: string; accent: string; text: string }) {
  return (
    <div className="text-center">
      <p className="ds-eyebrow">{label}</p>
      <h2 className="mx-auto mt-4 max-w-3xl text-balance text-3xl font-black uppercase tracking-tight sm:text-5xl">
        {title} <span className="text-accent">{accent}</span>
      </h2>
      <p className="mx-auto mt-4 max-w-xl text-muted">{text}</p>
    </div>
  );
}

export default async function AboutPage() {
  const [artists, stats] = await Promise.all([getArtists(), getVideoStats()]);
  const videos = newestFirst(stats.byId);
  const latest = videos[0];
  const views = VIDEOS.reduce((sum, v) => sum + (stats.byId[v.youtubeId]?.views ?? 0), 0);

  // Every number is counted from the site's own lists, or comes from YouTube.
  const numbers = [
    { value: String(artists.length), label: "Artists and creators" },
    { value: String(VIDEOS.length), label: "Music videos released" },
    { value: String(BAND.length), label: "Members in The Troop" },
    // Left out if YouTube gives no counts.
    ...(views > 0 ? [{ value: compact.format(views), label: "Views on YouTube" }] : []),
  ];

  return (
    <>
      {/* Opening banner */}
      <section className="ds-dark relative mt-4 overflow-hidden rounded-3xl px-6 py-16 text-center sm:py-24">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_50%_115%,color-mix(in_srgb,var(--brand-red)_60%,transparent),transparent_65%)]"
        />
        <div className="relative">
          <p className="ds-eyebrow">About us</p>
          <h1 className="mx-auto mt-5 max-w-4xl text-balance ds-display">
            A home for <span className="text-accent">new voices</span>
          </h1>
          <p className="mx-auto mt-5 max-w-xl text-muted">
            Studio Shivdev is an independent music label from Faridabad, making original songs and music videos.
          </p>
        </div>
      </section>

      {/* Who we are */}
      <section className="py-16 sm:py-24">
        <div className="grid items-center gap-10 md:grid-cols-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/gallery/band-group.jpg"
            srcSet="/gallery/band-group-sm.jpg 800w, /gallery/band-group.jpg 1600w"
            sizes="(min-width: 768px) 536px, 100vw"
            alt="The Studio Shivdev band together in front of the studio sign"
            width={1600}
            height={1066}
            className="aspect-[4/3] w-full rounded-3xl object-cover"
          />
          <div>
            <p className="ds-eyebrow">About Studio Shivdev</p>
            <h2 className="mt-4 text-balance text-2xl font-semibold leading-snug sm:text-3xl">
              To give new artists a place to record, release and be heard.
            </h2>
            <div className="mt-5 space-y-4 leading-relaxed text-muted">
              <p>
                Studio Shivdev is an independent music label built to give new artists a home: a place to
                record, release and grow an audience.
              </p>
              <p>
                We work closely with our artists, from the first demo to release day, and stay with them for
                the long run.
              </p>
            </div>
          </div>
        </div>

        <dl
          className={`mt-6 grid grid-cols-2 gap-3 sm:gap-6 ${numbers.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}
        >
          {numbers.map((n) => (
            <div key={n.label} className="flex flex-col-reverse ds-card text-center">
              <dt className="mt-1 text-sm text-muted">{n.label}</dt>
              <dd className="text-4xl font-black tracking-tight">{n.value}</dd>
            </div>
          ))}
        </dl>
        {stats.sample && views > 0 && (
          <p className="mt-3 text-center text-sm text-accent">
            YouTube views are sample numbers in this preview.
          </p>
        )}
      </section>

      {/* What we do */}
      <section className="pb-16 sm:pb-24">
        <Heading
          label="What we do"
          title="Why artists"
          accent="create with us"
          text="Everything a song needs, from the idea to the screen."
        />
        <ul className="mt-12 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3">
          {strengths.map((s) => (
            <li key={s.title} className="ds-card">
              <svg
                aria-hidden
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-accent"
              >
                {s.icon}
              </svg>
              <h3 className="mt-6 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{s.body}</p>
            </li>
          ))}
        </ul>
      </section>

      {/* Team */}
      <section className="ds-bleed ds-dark py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <Heading
            label="Our team"
            title="The people behind"
            accent="the music"
            text="Singers, composers, producers, musicians and filmmakers."
          />
          <ul className="mt-12 grid grid-cols-2 gap-3 sm:gap-6 lg:grid-cols-4">
            {artists.slice(0, HOME_ARTIST_COUNT).map((a) => (
              <li key={a.id}>
                <Link
                  href={`/artists/${a.slug}`}
                  className="group block h-full rounded-2xl bg-brand-white p-2 pb-4 text-center text-brand-black"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={a.photo_url ?? undefined}
                    alt=""
                    loading="lazy"
                    className="aspect-square w-full rounded-xl object-cover"
                  />
                  <h3 className="mt-3 font-semibold group-hover:underline">{a.name}</h3>
                  <p className="mt-1 px-1 text-xs leading-relaxed text-brand-black/65">{a.role}</p>
                </Link>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap justify-center gap-3">
            <Link href="/artists" className="ds-btn-primary">
              All artists
            </Link>
            <Link href="/the-troop" className="ds-btn-secondary">
              Meet the band
            </Link>
          </div>
        </div>
      </section>

      {/* Latest release */}
      <section className="py-16 sm:py-24">
        <Heading label="Latest release" title="Hear what we" accent="make" text="Our newest music video." />
        <VideoPopup
          videos={videos.map((v) => ({ id: v.youtubeId, title: v.title, stats: stats.byId[v.youtubeId] }))}
        >
          <div className="mx-auto mt-12 grid max-w-4xl overflow-hidden rounded-3xl border border-line bg-surface md:grid-cols-[1.3fr_1fr]">
            <a
              href={youtubeUrl(latest.youtubeId)}
              target="_blank"
              rel="noopener"
              data-video-id={latest.youtubeId}
              aria-label={`Play ${latest.title}`}
              className="relative block aspect-video self-center overflow-hidden"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={latest.image}
                srcSet={posterSrcSet(latest)}
                sizes="(min-width: 768px) 500px, 100vw"
                alt=""
                loading="lazy"
                className="size-full object-cover"
              />
              <PlayIcon className="h-[49px] w-[70px]" />
            </a>
            <div className="flex flex-col items-start justify-center p-6 sm:p-8">
              <h3 className="ds-h2">{latest.title}</h3>
              <VideoStatsLine stats={stats.byId[latest.youtubeId]} />
              <Link href="/releases" className="mt-6 ds-btn-secondary">
                All releases
              </Link>
            </div>
          </div>
        </VideoPopup>

        {/* Closing invitation */}
        <div className="mt-16 ds-panel text-center sm:mt-24">
          <h2 className="ds-h2">Making music?</h2>
          <p className="mx-auto mt-2 max-w-xl text-muted">
            We listen to every demo we receive. Send us a link to your music.
          </p>
          <Link href="/contact" className="mt-6 ds-btn-primary">
            Get in touch
          </Link>
        </div>
      </section>
    </>
  );
}
