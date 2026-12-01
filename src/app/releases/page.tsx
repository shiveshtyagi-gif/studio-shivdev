import { BrandName } from "@/components/BrandName";
import type { Metadata } from "next";
import { PlayIcon } from "@/components/PlayIcon";
import { VideoPopup } from "@/components/VideoPopup";
import { VideoStatsLine } from "@/components/VideoStatsLine";
import { posterSrcSet, youtubeUrl } from "@/lib/videos";
import { getVideoStats, newestFirst } from "@/lib/youtube-stats";

export const metadata: Metadata = {
  title: "Releases and Music Videos",
  description:
    "Watch music videos from Studio ShivDev, a music studio and independent label in Faridabad. Play them here or on YouTube.",
};

export default async function ReleasesPage() {
  const stats = await getVideoStats();
  const videos = newestFirst(stats.byId);

  return (
    <section className="py-16">
      <h1 className="ds-h1 text-center">Releases</h1>
      <p className="mx-auto mt-3 max-w-xl text-center text-muted">
        Music videos from <BrandName />. Tap a poster to watch the video.
      </p>
      {stats.sample && (
        <p className="mx-auto mt-4 w-fit rounded-full border border-dashed border-accent px-4 py-2 text-sm text-accent">
          Sample numbers for this preview, not real YouTube counts
        </p>
      )}
      <VideoPopup
        videos={videos.map((v) => ({ id: v.youtubeId, title: v.title, stats: stats.byId[v.youtubeId] }))}
      >
        <ul className="mt-10 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {videos.map((v, i) => (
            <li key={v.youtubeId}>
              <a
                href={youtubeUrl(v.youtubeId)}
                target="_blank"
                rel="noopener"
                data-video-id={v.youtubeId}
                className="group block rounded-xl"
              >
                <span className="relative block aspect-video overflow-hidden rounded-xl">
                  {/* Plain <img> keeps images off Vercel's image-optimisation quota. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={v.image}
                    srcSet={posterSrcSet(v)}
                    sizes="(min-width: 1024px) 352px, (min-width: 640px) 50vw, 100vw"
                    alt={`Poster for the ${v.title} music video`}
                    loading={i < 3 ? "eager" : "lazy"}
                    className="size-full object-cover transition-transform duration-300 motion-safe:group-hover:scale-[1.03]"
                  />
                  <PlayIcon className="h-[49px] w-[70px]" />
                </span>
                <h2 className="mt-3 font-semibold leading-snug group-hover:text-accent">{v.title}</h2>
                <VideoStatsLine stats={stats.byId[v.youtubeId]} />
                <span className="sr-only">Play video</span>
              </a>
            </li>
          ))}
        </ul>
      </VideoPopup>
    </section>
  );
}
