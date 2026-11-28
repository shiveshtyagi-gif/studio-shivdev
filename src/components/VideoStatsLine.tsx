import type { VideoStats } from "@/lib/youtube-stats";

const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });

function Count({ n, word, icon }: { n: number; word: string; icon: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg
        aria-hidden
        width="15"
        height="15"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      >
        {icon}
      </svg>
      {compact.format(n)} {n === 1 ? word : `${word}s`}
    </span>
  );
}

/** "12K views · 860 likes · 74 comments" under a release. Shows only the
 *  counts it has. */
export function VideoStatsLine({ stats }: { stats: VideoStats | undefined }) {
  if (!stats || [stats.views, stats.likes, stats.comments].every((n) => n === undefined)) {
    return null;
  }
  return (
    <p className="mt-1.5 flex flex-wrap gap-x-3 text-sm text-muted">
      {stats.views !== undefined && (
        <Count
          n={stats.views}
          word="view"
          icon={
            <>
              <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
              <circle cx="12" cy="12" r="3" />
            </>
          }
        />
      )}
      {stats.likes !== undefined && (
        <Count
          n={stats.likes}
          word="like"
          icon={<path d="M7 11v9H4a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h3Zm0 0 4-8a2.5 2.5 0 0 1 2.5 2.8L13 9h5.5a2 2 0 0 1 2 2.4l-1.4 7a2 2 0 0 1-2 1.6H7" />}
        />
      )}
      {stats.comments !== undefined && (
        <Count
          n={stats.comments}
          word="comment"
          icon={<path d="M21 11.5a8.4 8.4 0 0 1-12.3 7.4L3 21l2.1-5.7A8.4 8.4 0 1 1 21 11.5Z" />}
        />
      )}
    </p>
  );
}
