import "server-only";
import { cacheLife } from "next/cache";
import { VIDEOS, type Video } from "@/lib/videos";

// View, like and comment counts for the label's videos, from the YouTube Data API.
// The key lives only in the YOUTUBE_API_KEY environment variable (.env.local,
// and Vercel → Settings → Environment Variables).

/** A count is left out when YouTube doesn't give it (likes hidden, or
 *  comments turned off). */
export type VideoStats = {
  views?: number;
  likes?: number;
  comments?: number;
  /** When the video was published on YouTube (ISO date and time). */
  publishedAt?: string;
};

export type StatsResult = {
  /** True when the numbers are made up for a local preview. */
  sample: boolean;
  byId: Record<string, VideoStats>;
};

const toCount = (value: unknown) => {
  const n = typeof value === "string" ? Number(value) : NaN;
  return Number.isFinite(n) ? n : undefined;
};

/** Made-up numbers so the layout can be seen before a key is set up. */
function sampleStats(): Record<string, VideoStats> {
  return Object.fromEntries(
    VIDEOS.map((v, i) => [
      v.youtubeId,
      { views: 12400 - i * 870, likes: 860 - i * 57, comments: 74 - i * 5 },
    ]),
  );
}

/**
 * Cached so YouTube is asked at most about every 5 minutes, however many
 * people visit. One request covers up to 50 videos and costs 1 quota unit.
 */
export async function getVideoStats(): Promise<StatsResult> {
  "use cache";

  const key = process.env.YOUTUBE_API_KEY;
  if (!key) {
    cacheLife("minutes");
    // Sample numbers are for local development only. The live site must never
    // show made-up counts, so without a key it shows none.
    return process.env.NODE_ENV === "development"
      ? { sample: true, byId: sampleStats() }
      : { sample: false, byId: {} };
  }

  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });

  const byId: Record<string, VideoStats> = {};
  try {
    for (let i = 0; i < VIDEOS.length; i += 50) {
      const ids = VIDEOS.slice(i, i + 50).map((v) => v.youtubeId);
      const res = await fetch(
        `https://www.googleapis.com/youtube/v3/videos?part=snippet,statistics&id=${ids.join(",")}`,
        // The key goes in a header so it never appears in a logged address.
        { headers: { "X-goog-api-key": key }, signal: AbortSignal.timeout(8000) },
      );
      if (!res.ok) {
        console.error("getVideoStats: YouTube answered", res.status);
        break;
      }
      const data: {
        items?: {
          id: string;
          snippet?: { publishedAt?: string };
          statistics?: { viewCount?: string; likeCount?: string; commentCount?: string };
        }[];
      } = await res.json();
      for (const item of data.items ?? []) {
        byId[item.id] = {
          views: toCount(item.statistics?.viewCount),
          likes: toCount(item.statistics?.likeCount),
          comments: toCount(item.statistics?.commentCount),
          publishedAt: item.snippet?.publishedAt,
        };
      }
    }
  } catch (err) {
    console.error("getVideoStats:", err instanceof Error ? err.message : err);
  }
  return { sample: false, byId };
}

/** The label's YouTube channel. */
const CHANNEL_ID = "UCMF0xyE1W_UxoCP5afVn3bQ";

export type ChannelStats = {
  /** True when the numbers are made up for a local preview. */
  sample: boolean;
  /** Rounded by YouTube to three figures. Left out if the channel hides it. */
  subscribers?: number;
  /** Lifetime views of everything on the channel. */
  views?: number;
};

/**
 * The whole channel's counts, cached like the video counts. A count is left out
 * if YouTube doesn't give it.
 */
export async function getChannelStats(): Promise<ChannelStats> {
  "use cache";

  const key = process.env.YOUTUBE_API_KEY;
  if (!key) {
    cacheLife("minutes");
    // Made-up numbers for local development only, as for the video counts.
    return process.env.NODE_ENV === "development"
      ? { sample: true, subscribers: 1230, views: 123000 }
      : { sample: false };
  }

  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });

  try {
    const res = await fetch(
      `https://www.googleapis.com/youtube/v3/channels?part=statistics&id=${CHANNEL_ID}`,
      { headers: { "X-goog-api-key": key }, signal: AbortSignal.timeout(8000) },
    );
    if (!res.ok) {
      console.error("getChannelStats: YouTube answered", res.status);
      return { sample: false };
    }
    const data: {
      items?: {
        statistics?: { subscriberCount?: string; hiddenSubscriberCount?: boolean; viewCount?: string };
      }[];
    } = await res.json();
    const found = data.items?.[0]?.statistics;
    return {
      sample: false,
      subscribers: found?.hiddenSubscriberCount ? undefined : toCount(found?.subscriberCount),
      views: toCount(found?.viewCount),
    };
  } catch (err) {
    console.error("getChannelStats:", err instanceof Error ? err.message : err);
    return { sample: false };
  }
}

/**
 * VIDEOS with the newest release first. A video's own `releaseDate` wins over
 * YouTube's publish date. Videos without any date keep their list order, after
 * the dated ones; with no dates at all, that is simply the list order.
 */
export function newestFirst(byId: StatsResult["byId"]): Video[] {
  const time = (v: Video) => {
    const t = Date.parse(v.releaseDate ?? byId[v.youtubeId]?.publishedAt ?? "");
    return Number.isNaN(t) ? -Infinity : t;
  };
  // sort() is stable, and "|| 0" covers two undated videos (-∞ minus -∞).
  return [...VIDEOS].sort((a, b) => time(b) - time(a) || 0);
}
