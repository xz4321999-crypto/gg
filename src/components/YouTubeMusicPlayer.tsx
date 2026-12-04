import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import { ambientMusic } from '../utils/ambientMusic';

export interface YouTubeTrack {
  id: string;
  title: string;
  artist: string;
}

export const YOUTUBE_PLAYLIST: YouTubeTrack[] = [
  {
    id: '1OMZrYHIim8',
    title: 'รักให้เธอได้รู้ (Proof.)',
    artist: 'PUN',
  },
  {
    id: '4xFj_e9FCh4',
    title: 'รวมเพลงเพราะฟังสบายๆ เปิดปุ๊ปเพราะปั๊ปๆ (MACROWAVE LONGPLAY)',
    artist: 'MACROWAVE',
  },
  {
    id: 'wyetE44KgBk',
    title: 'LIGHT in a FLASH - PUBG MOBILE FLASH x PUN | Official MV',
    artist: 'PUN x PUBG MOBILE Thailand',
  },
];

export interface YouTubeMusicPlayerHandle {
  play: (trackIndex?: number) => void;
  pause: () => void;
  selectTrack: (trackIndex: number) => void;
  setVolume: (volume: number) => void;
}

interface YouTubeMusicPlayerProps {
  activeTrackIndex: number;
  volume?: number;
  onTrackChange?: (nextIndex: number) => void;
  onPlaybackError?: () => void;
}

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  loadVideoById: (videoId: string) => void;
  mute: () => void;
  unMute: () => void;
  setVolume: (volume: number) => void;
  destroy: () => void;
}

interface YTGlobal {
  Player: new (
    element: HTMLElement | string,
    options: {
      width?: string | number;
      height?: string | number;
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: (event: { target: YTPlayerInstance }) => void;
        onStateChange?: (event: { data: number; target: YTPlayerInstance }) => void;
        onError?: () => void;
      };
    }
  ) => YTPlayerInstance;
  PlayerState?: {
    ENDED: number;
    PLAYING: number;
    PAUSED: number;
  };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

let ytApiPromise: Promise<YTGlobal> | null = null;

function loadYouTubeIframeApi(): Promise<YTGlobal> {
  if (typeof window === 'undefined') {
    return Promise.reject(new Error('Window unavailable'));
  }
  if (window.YT?.Player) {
    return Promise.resolve(window.YT);
  }
  if (ytApiPromise) {
    return ytApiPromise;
  }

  ytApiPromise = new Promise<YTGlobal>((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    let settled = false;

    const finishResolve = () => {
      if (settled) return;
      if (window.YT?.Player) {
        settled = true;
        resolve(window.YT);
      }
    };

    window.onYouTubeIframeAPIReady = () => {
      previousReady?.();
      finishResolve();
    };

    const existingScript = document.querySelector<HTMLScriptElement>(
      'script[src="https://www.youtube.com/iframe_api"]'
    );

    if (!existingScript) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => {
        if (!settled) {
          settled = true;
          ytApiPromise = null;
          reject(new Error('Failed to load YouTube IFrame API'));
        }
      };
      document.head.appendChild(script);
    }

    const timeoutId = window.setTimeout(() => {
      if (!settled) {
        settled = true;
        ytApiPromise = null;
        reject(new Error('Timed out waiting for YouTube IFrame API'));
      }
    }, 6000);

    const pollId = window.setInterval(() => {
      if (window.YT?.Player) {
        window.clearInterval(pollId);
        window.clearTimeout(timeoutId);
        finishResolve();
      }
    }, 120);
  });

  return ytApiPromise;
}

export const YouTubeMusicPlayer = forwardRef<
  YouTubeMusicPlayerHandle,
  YouTubeMusicPlayerProps
>(({ activeTrackIndex, volume = 70, onTrackChange, onPlaybackError }, ref) => {
  const mountNodeRef = useRef<HTMLDivElement>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const isReadyRef = useRef(false);
  const desiredPlayingRef = useRef(false);
  const useFallbackRef = useRef(false);
  const volumeRef = useRef(volume);
  const trackIndexRef = useRef(activeTrackIndex);
  const loadedIndexRef = useRef(0);
  const onTrackChangeRef = useRef(onTrackChange);
  const onPlaybackErrorRef = useRef(onPlaybackError);

  useEffect(() => {
    onTrackChangeRef.current = onTrackChange;
  }, [onTrackChange]);

  useEffect(() => {
    onPlaybackErrorRef.current = onPlaybackError;
  }, [onPlaybackError]);

  useEffect(() => {
    trackIndexRef.current = activeTrackIndex;
  }, [activeTrackIndex]);

  const syncVolumeOnPlayer = (player: YTPlayerInstance | null, targetVolume: number) => {
    if (!player) return;
    if (targetVolume === 0) {
      player.setVolume(0);
      player.mute();
    } else {
      player.unMute();
      player.setVolume(targetVolume);
    }
  };

  const applyPlayerVolume = (targetVolume: number) => {
    const clamped = Math.max(0, Math.min(100, targetVolume));
    volumeRef.current = clamped;
    ambientMusic.setVolume(clamped);

    if (isReadyRef.current && playerRef.current) {
      syncVolumeOnPlayer(playerRef.current, clamped);
    }
  };

  useEffect(() => {
    applyPlayerVolume(volume);
  }, [volume]);

  useEffect(() => {
    let cancelled = false;

    loadYouTubeIframeApi()
      .then((YT) => {
        if (cancelled || !mountNodeRef.current) return;

        const initialTrack = YOUTUBE_PLAYLIST[0];
        const player = new YT.Player(mountNodeRef.current, {
          width: 200,
          height: 200,
          videoId: initialTrack.id,
          playerVars: {
            autoplay: 0,
            controls: 0,
            disablekb: 1,
            fs: 0,
            iv_load_policy: 3,
            modestbranding: 1,
            playsinline: 1,
            rel: 0,
            enablejsapi: 1,
            origin: window.location.origin,
          },
          events: {
            onReady: (event) => {
              if (cancelled) return;
              isReadyRef.current = true;
              playerRef.current = event.target;
              syncVolumeOnPlayer(event.target, volumeRef.current);

              if (desiredPlayingRef.current && !useFallbackRef.current) {
                const desiredIdx = trackIndexRef.current;
                if (desiredIdx !== loadedIndexRef.current) {
                  loadedIndexRef.current = desiredIdx;
                  event.target.loadVideoById(YOUTUBE_PLAYLIST[desiredIdx].id);
                } else {
                  event.target.playVideo();
                }
              }
            },
            onStateChange: (event) => {
              if (cancelled) return;
              // Advance seamlessly to next track when current track ends
              if (event.data === 0 && desiredPlayingRef.current) {
                const nextIndex = (trackIndexRef.current + 1) % YOUTUBE_PLAYLIST.length;
                trackIndexRef.current = nextIndex;
                loadedIndexRef.current = nextIndex;
                onTrackChangeRef.current?.(nextIndex);
                event.target.loadVideoById(YOUTUBE_PLAYLIST[nextIndex].id);
              }
            },
            onError: () => {
              if (cancelled) return;
              useFallbackRef.current = true;
              onPlaybackErrorRef.current?.();
              if (desiredPlayingRef.current) {
                void ambientMusic.start();
              }
            },
          },
        });

        playerRef.current = player;
      })
      .catch(() => {
        if (cancelled) return;
        useFallbackRef.current = true;
        if (desiredPlayingRef.current) {
          void ambientMusic.start();
        }
      });

    return () => {
      cancelled = true;
      ambientMusic.stop();
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore teardown errors
        }
        playerRef.current = null;
      }
      isReadyRef.current = false;
    };
  }, []);

  const playIndex = (index: number) => {
    const safeIdx = ((index % YOUTUBE_PLAYLIST.length) + YOUTUBE_PLAYLIST.length) % YOUTUBE_PLAYLIST.length;
    trackIndexRef.current = safeIdx;
    desiredPlayingRef.current = true;
    ambientMusic.setVolume(volumeRef.current);

    if (useFallbackRef.current) {
      void ambientMusic.start();
      return;
    }

    if (isReadyRef.current && playerRef.current) {
      syncVolumeOnPlayer(playerRef.current, volumeRef.current);
      if (safeIdx !== loadedIndexRef.current) {
        loadedIndexRef.current = safeIdx;
        playerRef.current.loadVideoById(YOUTUBE_PLAYLIST[safeIdx].id);
      } else {
        playerRef.current.playVideo();
      }
    }
  };

  useImperativeHandle(ref, () => ({
    play: (trackIndex?: number) => {
      playIndex(trackIndex ?? trackIndexRef.current);
    },
    pause: () => {
      desiredPlayingRef.current = false;
      ambientMusic.stop();
      if (isReadyRef.current && playerRef.current) {
        playerRef.current.pauseVideo();
      }
    },
    selectTrack: (trackIndex: number) => {
      playIndex(trackIndex);
    },
    setVolume: (nextVolume: number) => {
      applyPlayerVolume(nextVolume);
    },
  }));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed -top-[9999px] -left-[9999px] h-[200px] w-[200px] overflow-hidden opacity-0"
    >
      <div ref={mountNodeRef} />
    </div>
  );
});

YouTubeMusicPlayer.displayName = 'YouTubeMusicPlayer';
