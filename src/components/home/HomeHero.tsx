import Link from "next/link";
import { ImageStrip } from "@/components/home/ImageStrip";
import { SocialLinks } from "@/components/home/SocialLinks";
import { VideoPopup } from "@/components/VideoPopup";
import { getVideoStats, newestFirst } from "@/lib/youtube-stats";

/** The top of the home page: headline, moving pictures, actions. */
export async function HomeHero() {
  const { byId } = await getVideoStats();
  const videos = newestFirst(byId);

  return (
    <section className="ds-bleed">
      <div className="px-4 pt-10 text-center sm:pt-8">
        <p className="ds-eyebrow">Music studio &amp; label · Faridabad</p>
        <h1 className="mx-auto mt-4 max-w-4xl text-balance ds-display">Studio ShivDev Originals</h1>
        <SocialLinks className="mx-auto mt-3" />
      </div>

      <div className="mt-4">
        <VideoPopup videos={videos.map((v) => ({ id: v.youtubeId, title: v.title, stats: byId[v.youtubeId] }))}>
          <ImageStrip videos={videos} />
        </VideoPopup>
      </div>

      <div className="px-4 pt-8 pb-14 text-center sm:pb-16">
        <p className="mx-auto max-w-md ds-lead">
          We find, record and release music by independent artists. Explore our roster and listen to
          the latest releases.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          {/* A plain link, so the Contact page opens on its booking form. */}
          <a href="/contact#book" className="ds-btn-primary">
            Book a session
          </a>
          <Link href="/releases" className="ds-btn-secondary">
            Listen to our music
          </Link>
        </div>
      </div>
    </section>
  );
}
