import { useReducedMotion } from "motion/react";
import { Pause, Play, Volume2, VolumeX } from "lucide-react";
import { useEffect, useRef, useState } from "react";

import { HeroTimelineStrip } from "@/components/marketing/editing-suite";

/**
 * Full-bleed Torchlight-style opening video hero using the user's RudolX video
 * stored at /hero-opening.mp4, with clean playback controls and the studio
 * editing-suite timeline strip right below the fold.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const reduceMotion = useReducedMotion();
  const [playing, setPlaying] = useState(!reduceMotion);
  const [muted, setMuted] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (reduceMotion) {
      video.pause();
      setPlaying(false);
      return;
    }

    const playPromise = video.play();
    if (playPromise && typeof playPromise.then === "function") {
      playPromise
        .then(() => setPlaying(true))
        .catch(() => setPlaying(false));
    }
  }, [reduceMotion]);

  function togglePlay() {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().then(() => setPlaying(true)).catch(() => {});
    } else {
      video.pause();
      setPlaying(false);
    }
  }

  function toggleMute() {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !muted;
    video.muted = nextMuted;
    setMuted(nextMuted);
    if (video.paused && !nextMuted) {
      video.play().then(() => setPlaying(true)).catch(() => {});
    }
  }

  function handleTimeUpdate() {
    const video = videoRef.current;
    if (!video || !video.duration) return;
    setProgress(video.currentTime / video.duration);
  }

  return (
    <section className="video-hero" id="top" aria-label="RudolX opening showcase">
      <div className="video-hero-stage">
        <video
          ref={videoRef}
          className="video-hero-media"
          src="/hero-opening.mp4"
          autoPlay={!reduceMotion}
          muted={muted}
          loop
          playsInline
          preload="auto"
          onPlay={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          onTimeUpdate={handleTimeUpdate}
        />

        <div className="video-hero-controls" aria-label="Video playback controls">
          <button
            type="button"
            className="video-ctrl-btn"
            onClick={togglePlay}
            aria-label={playing ? "Pause opening video" : "Play opening video"}
            title={playing ? "Pause video" : "Play video"}
          >
            {playing ? <Pause size={15} strokeWidth={2.2} /> : <Play size={15} strokeWidth={2.2} />}
            <span>{playing ? "Pause" : "Play"}</span>
          </button>

          <button
            type="button"
            className="video-ctrl-btn video-ctrl-icon"
            onClick={toggleMute}
            aria-label={muted ? "Unmute opening video" : "Mute opening video"}
            title={muted ? "Unmute audio" : "Mute audio"}
          >
            {muted ? <VolumeX size={15} strokeWidth={2.2} /> : <Volume2 size={15} strokeWidth={2.2} />}
          </button>

          <a href="#manifesto" className="video-ctrl-btn video-ctrl-scroll">
            Explore <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="video-hero-progress" aria-hidden="true">
          <i style={{ transform: `scaleX(${progress.toFixed(4)})` }} />
        </div>
      </div>

      <div className="video-hero-suite">
        <HeroTimelineStrip />
      </div>
    </section>
  );
}
