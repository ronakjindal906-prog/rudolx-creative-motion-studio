import { useEffect, useRef, useState } from "react";

/**
 * Full-bleed continuously looping opening video hero.
 * Plays automatically on an infinite loop (muted, playsInline) with only
 * the EXPLORE ↓ anchor button on the bottom-left and a live progress hairline.
 * Transitions directly into the Manifesto section.
 */
export function HeroVideo() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    video.muted = true;
    const playPromise = video.play();
    if (playPromise && typeof playPromise.catch === "function") {
      playPromise.catch(() => {});
    }
  }, []);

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
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onTimeUpdate={handleTimeUpdate}
        />

        <div className="video-hero-controls">
          <a href="#manifesto" className="video-ctrl-btn video-ctrl-scroll">
            Explore <span aria-hidden="true">↓</span>
          </a>
        </div>

        <div className="video-hero-progress" aria-hidden="true">
          <i style={{ transform: `scaleX(${progress.toFixed(4)})` }} />
        </div>
      </div>
    </section>
  );
}
