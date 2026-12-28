import { Link } from "@tanstack/react-router";
import {
  AnimatePresence,
  animate,
  motion,
  useInView,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from "motion/react";
import { useEffect, useRef, useState } from "react";

import { ArtImage } from "@/components/marketing/art-image";
import { ProjectCard } from "@/components/marketing/project-card";
import { floatingPillRows, type CaseStudy, type Service } from "@/lib/content";
import { site } from "@/lib/site";

function formatTimecode(progress: number, totalSeconds = 4) {
  const clamped = Math.max(0, Math.min(1, progress));
  const totalFrames = Math.round(clamped * totalSeconds * 24);
  const frames = totalFrames % 24;
  const seconds = Math.floor(totalFrames / 24) % 60;
  const minutes = Math.floor(totalFrames / (24 * 60));
  const pad = (n: number) => String(n).padStart(2, "0");
  return `00:${pad(minutes)}:${pad(seconds)}:${pad(frames)}`;
}

/** Editing-suite timeline strip displayed inside the Hero. */
export function HeroTimelineStrip() {
  const reduceMotion = useReducedMotion();
  const [progress, setProgress] = useState(reduceMotion ? 1 : 0);

  useEffect(() => {
    if (reduceMotion) {
      setProgress(1);
      return;
    }
    const controls = animate(0, 1, {
      duration: 2.8,
      delay: 0.9,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setProgress(latest),
    });
    return () => controls.stop();
  }, [reduceMotion]);

  const tracks = [
    { id: "V1", label: "STORY", start: 0, width: 62, tone: "brand" },
    { id: "V2", label: "MOTION", start: 18, width: 58, tone: "sun" },
    { id: "A1", label: "RHYTHM", start: 34, width: 66, tone: "ink" },
  ] as const;

  const pct = (progress * 100).toFixed(2);

  return (
    <div className="suite-timeline" aria-label="Studio editing timeline preview">
      <div className="suite-timeline-bar">
        <span className="suite-rec">
          <i aria-hidden="true" />
          SEQ 01 · MASTER
        </span>
        <span className="suite-timecode" aria-hidden="true">
          {formatTimecode(progress, 12)}
        </span>
        <span className="suite-fps">24 FPS</span>
      </div>

      <div className="suite-ruler" aria-hidden="true">
        {Array.from({ length: 13 }).map((_, i) => (
          <span key={i} className={i % 4 === 0 ? "is-major" : ""}>
            {i % 4 === 0 ? `00:${String((i / 4) * 4).padStart(2, "0")}` : ""}
          </span>
        ))}
      </div>

      <div className="suite-tracks" aria-hidden="true">
        <div
          className="suite-playhead"
          style={{ left: `${pct}%` }}
        />
        {tracks.map((track) => {
          const isActive = progress * 100 >= track.start;
          return (
            <div className="suite-track-row" key={track.id}>
              <span className="suite-track-id">{track.id}</span>
              <div className="suite-track-lane">
                <div
                  className={`suite-clip suite-clip-${track.tone}${isActive ? " is-active" : ""}`}
                  style={{
                    left: `${track.start}%`,
                    width: `${track.width}%`,
                  }}
                >
                  <span>{track.label}</span>
                  <i className="suite-keyframe" />
                  <i className="suite-keyframe is-end" />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/** Scroll-triggered animated number counter (honest stats only). */
export function CountUpStat({
  value,
  suffix = "",
  label,
}: {
  value: number;
  suffix?: string;
  label: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.45 });
  const reduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(reduceMotion ? value : 0);

  useEffect(() => {
    if (!inView) return;
    if (reduceMotion) {
      setDisplay(value);
      return;
    }
    const controls = animate(0, value, {
      duration: 1.25,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setDisplay(Math.round(latest)),
    });
    return () => controls.stop();
  }, [inView, value, reduceMotion]);

  return (
    <div className="stat-item" ref={ref}>
      <strong className="stat-value">
        <span className="sr-only">
          {value}
          {suffix}
        </span>
        <span aria-hidden="true">
          {display}
          {suffix}
        </span>
      </strong>
      <span className="stat-label">{label}</span>
    </div>
  );
}

/** Drifting floating word pills moving at distinct speeds. */
export function FloatingWordPills({ playing }: { playing: boolean }) {
  const reduceMotion = useReducedMotion();
  const sectionRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const shiftA = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [28, -44]);
  const shiftB = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [-36, 32]);

  return (
    <div className="pill-drift-field" ref={sectionRef} aria-hidden="true">
      {floatingPillRows.map((row, rowIndex) => {
        const items = [...row, ...row];
        return (
          <motion.div
            className="pill-drift-row"
            key={rowIndex}
            style={{ x: rowIndex === 0 ? shiftA : shiftB }}
          >
            <div
              className="pill-drift-track"
              data-reverse={rowIndex === 1}
              data-paused={!playing || Boolean(reduceMotion)}
              style={{ ["--pill-speed" as string]: rowIndex === 0 ? "32s" : "42s" }}
            >
              {items.map((word, idx) => (
                <span
                  className={`drift-pill${(idx + rowIndex) % 3 === 0 ? " is-accent" : ""}`}
                  key={`${word}-${idx}`}
                >
                  {word}
                </span>
              ))}
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}

/** Scroll-linked timecode bar for the sticky Manifesto stage. */
export function ManifestoTimecode({
  scrollYProgress,
}: {
  scrollYProgress: ReturnType<typeof useScroll>["scrollYProgress"];
}) {
  const [code, setCode] = useState("00:00:00:00");

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setCode(formatTimecode(latest, 8));
  });

  return (
    <div className="manifesto-suite-hud" aria-hidden="true">
      <span>SCENE 02 · MANIFESTO</span>
      <span className="manifesto-tc">{code}</span>
      <span>24 FPS · REC</span>
    </div>
  );
}

/** Interactive, keyboard-accessible, touch-friendly Services Accordion. */
export function ServicesAccordion({ services }: { services: Service[] }) {
  const [activeIndex, setActiveIndex] = useState(0);
  const reduceMotion = useReducedMotion();

  return (
    <div className="service-accordion" role="list">
      {services.map((service, index) => {
        const isOpen = activeIndex === index;
        const panelId = `service-panel-${index}`;
        const triggerId = `service-trigger-${index}`;
        const image = service.media[0] ?? "g1";
        const secondary = service.media[1];

        return (
          <div
            className={`service-acc-item${isOpen ? " is-open" : ""}`}
            key={service.title}
            role="listitem"
          >
            <button
              id={triggerId}
              type="button"
              className="service-acc-trigger"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setActiveIndex((current) => (current === index ? -1 : index))}
            >
              <span className="service-acc-num">
                0{index + 1} <span aria-hidden="true">/ 0{services.length}</span>
              </span>
              <span className="service-acc-title-wrap">
                <span className="service-title">{service.title}</span>
                <span className="service-acc-preview">{service.line}</span>
              </span>
              <span className="service-acc-toggle" aria-hidden="true">
                {isOpen ? "−" : "+"}
              </span>
            </button>

            <AnimatePresence initial={false}>
              {isOpen ? (
                <motion.div
                  id={panelId}
                  role="region"
                  aria-labelledby={triggerId}
                  className="service-acc-panel"
                  initial={reduceMotion ? { opacity: 1 } : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduceMotion ? { opacity: 0 } : { height: 0, opacity: 0 }}
                  transition={{ duration: reduceMotion ? 0.01 : 0.42, ease: [0.22, 1, 0.36, 1] }}
                >
                  <div className="service-acc-inner">
                    <div className="service-acc-copy">
                      <p className="service-acc-body">{service.body}</p>
                      <div className="service-tags" aria-label={`${service.title} capabilities`}>
                        {service.tags.map((tag) => (
                          <span key={tag}>{tag}</span>
                        ))}
                      </div>
                      <Link to="/" hash="contact" className="text-link service-acc-cta">
                        Ask about {service.title} <span aria-hidden="true">↗</span>
                      </Link>
                    </div>
                    <div className="service-acc-media">
                      <div className="service-art">
                        <ArtImage name={image} alt={`${service.title} concept artwork`} />
                      </div>
                      {secondary ? (
                        <div className="service-art service-art-secondary">
                          <ArtImage name={secondary} alt={`${service.title} secondary preview`} />
                        </div>
                      ) : null}
                    </div>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/**
 * Pinned sideways project scrolling on desktop with scroll-linked playhead progress.
 * Split into PinnedWorkReel so useScroll({ target }) always receives a hydrated DOM ref.
 */
function PinnedWorkReel({ items }: { items: CaseStudy[] }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [maxShift, setMaxShift] = useState(0);
  const [activeSlide, setActiveSlide] = useState(1);

  useEffect(() => {
    const measure = () => {
      const track = trackRef.current;
      if (!track) return;
      const viewport = track.parentElement;
      if (!viewport) return;
      setMaxShift(Math.max(0, track.scrollWidth - viewport.clientWidth + 48));
    };
    measure();
    window.addEventListener("resize", measure);
    const timeout = window.setTimeout(measure, 250);
    return () => {
      window.removeEventListener("resize", measure);
      window.clearTimeout(timeout);
    };
  }, [items.length]);

  const { scrollYProgress } = useScroll({
    target: stageRef,
    offset: ["start start", "end end"],
  });

  const x = useTransform(scrollYProgress, [0, 1], [0, -maxShift]);
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const idx = Math.min(items.length, Math.max(1, Math.round(latest * (items.length - 1)) + 1));
    setActiveSlide(idx);
  });

  return (
    <div
      className="work-reel-stage"
      ref={stageRef}
      style={{ height: `${Math.max(220, items.length * 46)}vh` }}
    >
      <div className="work-reel-sticky">
        <div className="work-reel-hud">
          <span className="work-reel-label">
            REEL · 0{activeSlide} / 0{items.length}
          </span>
          <div className="work-reel-progress-track" aria-hidden="true">
            <motion.div className="work-reel-progress-fill" style={{ scaleX: progressScale }} />
          </div>
          <span className="work-reel-hint-inline">Scroll ↓ to scrub reel</span>
        </div>

        <div className="work-reel-viewport">
          <motion.div className="work-reel-track" ref={trackRef} style={{ x }}>
            {items.map((item, index) => (
              <div className="work-reel-slide" key={item.slug}>
                <span className="work-reel-frame">
                  FRAME 0{index + 1} / 0{items.length}
                </span>
                <ProjectCard item={item} />
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}

/**
 * Pinned sideways project scrolling on desktop with scroll-linked playhead progress.
 * Switches cleanly to a touch-friendly horizontal scroll-snap rail on mobile / reduced motion.
 */
export function HorizontalWorkReel({ items }: { items: CaseStudy[] }) {
  const reduceMotion = useReducedMotion();
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px)");
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  if (!isDesktop || reduceMotion) {
    return (
      <div className="work-reel-mobile" aria-label="Concept projects horizontal gallery">
        <div className="work-reel-rail">
          {items.map((item, index) => (
            <div className="work-reel-slide" key={item.slug}>
              <span className="work-reel-frame">
                FRAME 0{index + 1} / 0{items.length}
              </span>
              <ProjectCard item={item} />
            </div>
          ))}
        </div>
        <p className="work-reel-hint">Swipe sideways to browse all {items.length} concepts →</p>
      </div>
    );
  }

  return <PinnedWorkReel items={items} />;
}

/** Subtle live IST clock for the footer strip. */
export function StudioClock() {
  const [time, setTime] = useState("");

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat("en-IN", {
          timeZone: "Asia/Kolkata",
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          hour12: false,
        }).format(new Date());
        setTime(formatted);
      } catch {
        setTime("");
      }
    };
    update();
    const id = window.setInterval(update, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (!time) return <span>{site.clockCity}</span>;
  return (
    <span className="studio-clock">
      {site.clockCity} · {time} IST
    </span>
  );
}
