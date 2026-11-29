// The part of YouTube's IFrame Player API the Releases pop-up uses:
// https://developers.google.com/youtube/iframe_api_reference

export type YouTubePlayer = {
  loadPlaylist: (ids: string[], index: number) => void;
  getPlaylist: () => string[] | null;
  getPlaylistIndex: () => number;
  previousVideo: () => void;
  nextVideo: () => void;
};

// Always control the player through `event.target`: the object `new Player()`
// returns doesn't always have its methods.
type PlayerEvent = { target: YouTubePlayer };

type YouTubeApi = {
  Player: new (
    iframe: HTMLIFrameElement,
    options: {
      events: {
        onReady?: (event: PlayerEvent) => void;
        onStateChange?: (event: PlayerEvent) => void;
      };
    },
  ) => unknown;
};

declare global {
  interface Window {
    YT?: YouTubeApi;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let loading: Promise<YouTubeApi> | null = null;

/** Adds YouTube's script the first time a video is opened, not on page load. */
export function loadYouTubeApi(): Promise<YouTubeApi> {
  loading ??= new Promise((resolve, reject) => {
    if (window.YT?.Player) return resolve(window.YT);
    window.onYouTubeIframeAPIReady = () => resolve(window.YT!);
    const script = document.createElement("script");
    script.src = "https://www.youtube.com/iframe_api";
    script.onerror = () => {
      script.remove();
      loading = null;
      reject(new Error("YouTube's player script did not load"));
    };
    document.head.append(script);
  });
  return loading;
}
