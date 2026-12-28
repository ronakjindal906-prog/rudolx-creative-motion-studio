import { Link } from "@tanstack/react-router";
import { motion, useReducedMotion, useScroll, useTransform } from "motion/react";
import { useEffect, useRef, useState } from "react";

import { ArtImage } from "@/components/marketing/art-image";
import {
  CountUpStat,
  FloatingWordPills,
  HeroTimelineStrip,
  HorizontalWorkReel,
  ManifestoTimecode,
  ServicesAccordion,
} from "@/components/marketing/editing-suite";
import { ContactForm } from "@/components/marketing/forms";
import {
  briefs,
  cases,
  faqs,
  industries,
  numbers,
  ours,
  services,
  theirs,
} from "@/lib/content";
import { site } from "@/lib/site";

function IntroOverlay() {
  return (
    <div className="site-intro" aria-hidden="true">
      <div className="intro-slate">
        <span className="intro-slate-meta">RUDOLX · CUT 01</span>
        <span className="intro-mark">R</span>
        <span className="intro-word">RudolX</span>
        <div className="intro-timeline-bar">
          <i />
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const heroRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const illustrationY = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, 96]);
  const illustrationTilt = useTransform(scrollYProgress, [0, 1], reduceMotion ? [0, 0] : [0, -5]);

  return (
    <section className="hero" id="top" aria-labelledby="hero-title" ref={heroRef}>
      <div className="hero-grid">
        <div className="hero-copy">
          <motion.span
            className="eyebrow hero-eyebrow"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.65 }}
          >
            <i className="eyebrow-dot" aria-hidden="true" />
            Creative motion studio · Independent thinking
          </motion.span>
          <h1 id="hero-title">
            <span className="hero-line-mask">
              <motion.span
                className="hero-line"
                initial={reduceMotion ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.72, delay: 0.72, ease: [0.22, 1, 0.36, 1] }}
              >
                Good ideas
              </motion.span>
            </span>
            <span className="hero-line-mask">
              <motion.span
                className="hero-line hero-line-accent"
                initial={reduceMotion ? false : { y: "105%" }}
                animate={{ y: 0 }}
                transition={{ duration: 0.72, delay: 0.84, ease: [0.22, 1, 0.36, 1] }}
              >
                go places.
              </motion.span>
            </span>
          </h1>
          <motion.p
            className="hero-lede"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.58, delay: 0.96, ease: [0.22, 1, 0.36, 1] }}
          >
            We create what comes next — pairing strategy, identity, film and motion to move ambitious brands forward.
          </motion.p>
          <motion.div
            className="hero-actions"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 1.06, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link to="/" hash="contact" className="round-link">
              <span>Tell us what you’re making</span>
              <span aria-hidden="true">↗</span>
            </Link>
            <Link to="/" hash="projects" className="text-link">
              Scrub the reel <span aria-hidden="true">↓</span>
            </Link>
          </motion.div>
        </div>

        <motion.div
          className="hero-art-wrap"
          aria-hidden="true"
          style={{ y: illustrationY, rotate: illustrationTilt }}
        >
          <div className="hero-art-blob">
            <ArtImage name="i1" priority />
          </div>
          <span className="hero-sticker">
            Ideas
            <br />
            in motion
          </span>
        </motion.div>
      </div>

      <motion.div
        className="hero-suite-wrap"
        initial={reduceMotion ? false : { opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.65, delay: 1.12, ease: [0.22, 1, 0.36, 1] }}
      >
        <HeroTimelineStrip />
      </motion.div>

      <a href="#about" className="hero-scroll">
        Scroll to explore <span aria-hidden="true">↓</span>
      </a>
    </section>
  );
}

function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end end"] });
  const progressScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section className="manifesto-stage" aria-label="What we believe" ref={sectionRef}>
      <div className="manifesto-sticky">
        <motion.div className="manifesto-progress" aria-hidden="true" style={{ scaleX: progressScale }} />
        <ManifestoTimecode scrollYProgress={scrollYProgress} />
        <svg className="manifesto-arc" viewBox="0 0 1000 180" role="img" aria-label="RudolX, ideas that turn lights on">
          <defs>
            <path id="manifesto-curve" d="M 25 155 Q 500 -20 975 155" />
          </defs>
          <text>
            <textPath href="#manifesto-curve" startOffset="50%" textAnchor="middle">
              RUDOLX · IDEAS THAT TURN LIGHTS ON · RUDOLX ·
            </textPath>
          </text>
        </svg>
        <motion.h2
          className="manifesto-title"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          Make it clear.
          <br />
          Make it <em>count.</em>
        </motion.h2>
        <p className="manifesto-copy">
          The best work starts with a good question, gets better with a brave idea, and earns its place in the real world.
        </p>
        <span className="manifesto-mark">R·X / 01</span>
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="about-section section-pad scroll-reveal" id="about" aria-labelledby="about-title">
      <div className="about-grid">
        <motion.div
          className="about-illustration"
          initial={{ opacity: 0, rotate: -8, scale: 0.94 }}
          whileInView={{ opacity: 1, rotate: -3, scale: 1 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <ArtImage name="i2" alt="Original RudolX hand-drawn creative illustration" />
        </motion.div>
        <div className="about-copy">
          <span className="eyebrow">A small studio for big moves</span>
          <h2 className="section-heading" id="about-title">
            Strategy with
            <br />a <em>spark.</em>
          </h2>
          <p className="section-lede">
            RudolX brings clear thinking and creative craft together. From the first “what if?” to the last frame on screen, we build work that feels like you and gives people a reason to care.
          </p>
          <div className="about-note">
            <strong>01 → 01</strong>
            <span>One connected team, from the first thought to the finished cut.</span>
          </div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section className="services-section section-pad scroll-reveal" id="services" aria-labelledby="services-title">
      <div className="services-head">
        <div>
          <span className="eyebrow">What we do best · select a track</span>
          <h2 className="section-heading" id="services-title">
            Good work.
            <br />
            <em>All together.</em>
          </h2>
        </div>
        <p className="section-lede">
          Bring us one piece or the whole puzzle. Open any discipline below to inspect the craft, deliverables and direction behind it.
        </p>
      </div>
      <ServicesAccordion services={services} />
    </section>
  );
}

function Projects() {
  return (
    <section className="projects-section" id="projects" aria-labelledby="projects-title">
      <div className="projects-head-wrap">
        <div className="projects-head">
          <div>
            <span className="eyebrow">Independent concepts · original artwork</span>
            <h2 className="section-heading" id="projects-title">
              A few ideas
              <br />
              in the <em>wild.</em>
            </h2>
          </div>
          <Link to="/work" className="round-link">
            <span>See all concept work</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <p className="project-disclaimer">
          Every project shown is an independent concept for an invented brand, not client work.
        </p>
      </div>
      <HorizontalWorkReel items={cases} />
    </section>
  );
}

function IndustryMarquee() {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  const words = [...industries, ...industries];
  return (
    <section className="industries-section" id="industries" aria-labelledby="industries-title">
      <div className="industries-head">
        <div>
          <span className="eyebrow">A lot of worlds. One curious mind.</span>
          <h2 className="section-heading" id="industries-title">
            Curiosity has
            <br />
            no <em>category.</em>
          </h2>
        </div>
        <button className="marquee-control" type="button" onClick={() => setPlaying((value) => !value)}>
          {playing ? "Pause motion" : "Play motion"}
        </button>
      </div>

      <FloatingWordPills playing={playing} />

      <div className="industry-marquee-window" aria-label="Industries RudolX is curious about">
        <div className="industry-track" data-paused={!playing}>
          {words.map((word, index) => (
            <span className="industry-word" key={`${word}-${index}`}>
              {word}
              <b aria-hidden="true">✳</b>
            </span>
          ))}
        </div>
      </div>

      <div className="stats-row" aria-label="Studio snapshot">
        {numbers.map((stat) => (
          <CountUpStat
            key={stat.label}
            value={stat.value}
            suffix={stat.suffix}
            label={stat.label}
          />
        ))}
      </div>
    </section>
  );
}

function Benefits() {
  const cards = [
    { image: "i3", title: "Think before making.", body: "A clear idea gives every detail a job and every channel a reason to exist." },
    { image: "i4", title: "Make it together.", body: "Strategy, design and production stay in the same conversation from day one." },
    { image: "i5", title: "Leave room for brave.", body: "We look for the human truth, then give it a form people will remember." },
  ];
  return (
    <section className="benefits-section section-pad scroll-reveal" aria-labelledby="benefits-title">
      <div className="benefits-head">
        <div>
          <span className="eyebrow">Why work with us?</span>
          <h2 className="section-heading" id="benefits-title">
            Better thinking.
            <br />
            <em>Better making.</em>
          </h2>
        </div>
        <p className="section-lede">
          Good work is a team sport. We keep the process close, the thinking clear and the work full of intent.
        </p>
      </div>
      <div className="benefits-grid">
        {cards.map((card, index) => (
          <article className="benefit-card" key={card.title}>
            <ArtImage name={card.image} alt="" />
            <span className="eyebrow text-cream/60">0{index + 1}</span>
            <h3>{card.title}</h3>
            <p>{card.body}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Difference() {
  return (
    <section className="difference-section section-pad scroll-reveal" aria-labelledby="difference-title">
      <div className="difference-head">
        <span className="eyebrow">Our DNA</span>
        <h2 className="section-heading" id="difference-title">
          Less of the usual.
          <br />
          <em>More of the useful.</em>
        </h2>
      </div>
      <div className="difference-table">
        <div className="difference-column old">
          <h3 className="difference-title">The same old thing</h3>
          <ul>
            {theirs.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
        <div className="difference-column new">
          <h3 className="difference-title">A more RudolX way</h3>
          <ul>
            {ours.map((line) => (
              <li key={line}>{line}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

function Briefs() {
  return (
    <section className="briefs-section section-pad scroll-reveal" aria-labelledby="briefs-title">
      <div className="briefs-head">
        <div>
          <span className="eyebrow">Illustrative briefs · not testimonials</span>
          <h2 className="section-heading" id="briefs-title">
            A familiar
            <br />
            <em>starting point.</em>
          </h2>
        </div>
        <p className="section-lede">
          A few made-up situations to show how a conversation could begin. Your real challenge will be your own.
        </p>
      </div>
      <div className="briefs-grid">
        {briefs.slice(0, 3).map((brief) => (
          <article className="brief-card" key={brief.who}>
            <span className="brief-label">Sample brief · {brief.who}</span>
            <blockquote>“{brief.text}”</blockquote>
            <p>{brief.start}</p>
          </article>
        ))}
      </div>
    </section>
  );
}

function Crew() {
  const crew = [
    { image: "i6", label: "Strategy", title: "Find the point." },
    { image: "i7", label: "Identity", title: "Give it a shape." },
    { image: "i8", label: "Content", title: "Make it move." },
    { image: "i9", label: "Growth", title: "Help it travel." },
  ];
  return (
    <section className="crew-section section-pad scroll-reveal" aria-labelledby="crew-title">
      <div className="crew-head">
        <div>
          <span className="eyebrow">The RudolX point of view</span>
          <h2 className="section-heading" id="crew-title">
            Different minds.
            <br />
            <em>One direction.</em>
          </h2>
        </div>
        <p className="section-lede">
          A studio is a way of working: curious, generous with ideas and careful with the details.
        </p>
      </div>
      <div className="crew-grid">
        {crew.map((person) => (
          <article className="crew-card" key={person.label}>
            <ArtImage name={person.image} alt={`Original illustration for ${person.label}`} />
            <div className="crew-card-copy">
              <span>{person.label}</span>
              <h3>{person.title}</h3>
            </div>
          </article>
        ))}
        <div className="crew-cta">
          <h3>
            Good people
            <br />
            make good work.
          </h3>
          <Link to="/careers" className="round-link round-link-light">
            <span>Meet RudolX careers</span>
            <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

function Faq() {
  return (
    <section className="faq-section section-pad scroll-reveal" id="faqs" aria-labelledby="faq-title">
      <div className="faq-layout">
        <div>
          <span className="eyebrow">You ask, we answer</span>
          <h2 className="section-heading" id="faq-title">
            A few things
            <br />
            <em>you might ask.</em>
          </h2>
          <p className="section-lede">If your question isn’t here, send it our way and we’ll start there.</p>
        </div>
        <div className="faq-list">
          {faqs.map((faq, index) => (
            <details key={faq.q} open={index === 0}>
              <summary>{faq.q}</summary>
              <p>{faq.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section className="contact-section" id="contact" aria-labelledby="contact-title">
      <div className="contact-panel">
        <div className="contact-copy">
          <span className="eyebrow">Need a custom quote?</span>
          <h2 className="contact-heading" id="contact-title">
            Let’s make
            <br />a move.
          </h2>
          <p>Tell us what you’re trying to change, make or grow. A little context is a great place to start.</p>
          <div className="contact-details">
            <div>
              <span className="eyebrow">Phone</span>
              <a href={`tel:${site.phone}`}>{site.phone}</a>
            </div>
            <div>
              <span className="eyebrow">Email</span>
              <a href={`mailto:${site.email}`}>{site.email}</a>
            </div>
          </div>
        </div>
        <ContactForm />
      </div>
    </section>
  );
}

export function HomePage() {
  return (
    <>
      <IntroOverlay />
      <Hero />
      <Manifesto />
      <About />
      <Services />
      <Projects />
      <IndustryMarquee />
      <Benefits />
      <Difference />
      <Briefs />
      <Crew />
      <Faq />
      <Contact />
    </>
  );
}
