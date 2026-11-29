import { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import sketchCartPreview from '../assets/motion/sketchcart-preview.jpg';
import notebookLinesSvg from '../assets/sketchcart/notebook-lines.svg';
import logoPaperSvg from '../assets/sketchcart/logo-paper.svg';
import logoSplashSvg from '../assets/sketchcart/logo-splash.svg';
import heroScribbleSvg from '../assets/sketchcart/hero-scribble.svg';
import bestPickCircleSvg from '../assets/sketchcart/best-pick-circle.svg';
import bestPickArrowSvg from '../assets/sketchcart/best-pick-arrow.svg';
import infoCardTapedSvg from '../assets/sketchcart/info-card-taped.svg';
import priceTagYellowSvg from '../assets/sketchcart/price-tag-yellow.svg';
import novaCreamHeroSvg from '../assets/sketchcart/nova-cream-hero.svg';
import novaBlackHeroSvg from '../assets/sketchcart/nova-black-hero.svg';
import novaPurpleHeroSvg from '../assets/sketchcart/nova-purple-hero.svg';
import ctaButtonLimeSvg from '../assets/sketchcart/cta-button-lime.svg';
import continueBtnPaperSvg from '../assets/sketchcart/continue-btn-paper.svg';
import orderPlacedBannerSvg from '../assets/sketchcart/order-placed-banner.svg';
import { getMotionProject, motionInquiryHref } from '../content/motion.js';
import { CopyEmailButton } from '../components/motion/MotionShared.jsx';
import {
  SKETCHCArt_VARIANTS,
  SketchCartRiveProvider,
} from '../components/sketchcart/SketchCartRiveProvider.jsx';
import {
  SketchCartColorSwatch,
  SketchCartProductSticker,
} from '../components/sketchcart/SketchCartControls.jsx';
import SketchCartMotionSystem from '../components/sketchcart/SketchCartMotionSystem.jsx';
import SketchCartPlayground from '../components/sketchcart/SketchCartPlayground.jsx';
import '../styles/sketchcart-case.css';

const HERO_CAPABILITIES = [
  'Product Design',
  'Illustration',
  'Rive',
  'State Machines',
  'View Models',
  'React',
];

const DESIGN_PALETTE = [
  { name: 'Notebook Blush', hex: '#FAEFE9', role: 'Primary ruled sheet' },
  { name: 'Paper Desk', hex: '#EFE2DA', role: 'Desk backdrop' },
  { name: 'Lime CTA', hex: '#A6F232', role: 'Primary paper action' },
  { name: 'Badge Coral', hex: '#F55724', role: 'Cart badge & favorite' },
  { name: 'Check Green', hex: '#16C21F', role: 'Active colorway ring' },
  { name: 'Sketch Ink', hex: '#000000', role: 'Hand-drawn outlines & shadows' },
];

const ENGINEERING_PILLARS = [
  {
    number: '01',
    title: 'One .riv File, Seven Artboards',
    body: 'A single shared useRiveFile provider loads sketchcart.riv once and feeds all seven artboards without duplicate fetches or remounts.',
  },
  {
    number: '02',
    title: 'Native HTML Accessibility',
    body: 'Every canvas disables internal Rive listeners and sits inside aria-hidden wrappers while native buttons, radio groups, and live regions own focus.',
  },
  {
    number: '03',
    title: 'Reduced-Motion Parity',
    body: 'A live prefers-reduced-motion media query binds directly into every artboard’s reducedMotion View Model boolean.',
  },
  {
    number: '04',
    title: 'Lazy-Loaded & Viewport-Aware',
    body: 'The Rive runtime, WASM binary, and SketchCart assets stay isolated in a code-split chunk with IntersectionObserver auto-pause and 2× DPR capping.',
  },
];

function HeroQuickPreview({ onClose }) {
  const [variantIndex, setVariantIndex] = useState(2);
  const swatchRefs = useRef([]);
  const active = SKETCHCArt_VARIANTS[variantIndex] ?? SKETCHCArt_VARIANTS[0];

  const handleKeyDown = (event, idx) => {
    const count = SKETCHCArt_VARIANTS.length;
    let next = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') next = (idx + 1) % count;
    else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') next = (idx - 1 + count) % count;
    else if (event.key === 'Home') next = 0;
    else if (event.key === 'End') next = count - 1;
    if (next !== null) {
      event.preventDefault();
      setVariantIndex(next);
      swatchRefs.current[next]?.focus();
    }
  };

  return (
    <div className="sc-hero-live">
      <div className="sc-hero-live__sheet">
        <img src={notebookLinesSvg} alt="" aria-hidden="true" className="sc-notebook-lines" />
        <div className="sc-hero-live__body">
          <div className="sc-hero-live__top">
            <span className="lab-pill">
              <span className="signal-dot" aria-hidden="true" />
              Live Rive preview
            </span>
            <button type="button" className="btn-secondary" onClick={onClose}>
              Show poster ×
            </button>
          </div>
          <div className="sc-mini-sticker-wrap">
            <img src={heroScribbleSvg} alt="" aria-hidden="true" className="sc-mini-scribble" />
            <SketchCartProductSticker variantIndex={variantIndex} variantName={active.name} />
          </div>
          <div
            className="sc-color-options"
            role="radiogroup"
            aria-label="Hero quick colorway preview"
          >
            {SKETCHCArt_VARIANTS.map((variant, index) => (
              <SketchCartColorSwatch
                key={variant.id}
                variant={variant}
                isSelected={variantIndex === variant.index}
                onSelect={(next) => setVariantIndex(next)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                buttonRef={(el) => {
                  swatchRefs.current[index] = el;
                }}
              />
            ))}
          </div>
          <a className="text-link sc-hero-live__jump" href="#playground">
            Try full 7-artboard playground below <span aria-hidden="true">↓</span>
          </a>
        </div>
      </div>
    </div>
  );
}

export default function SketchCartCaseStudyPage() {
  const project = getMotionProject('sketchcart');
  const [heroInteractive, setHeroInteractive] = useState(false);

  return (
    <SketchCartRiveProvider>
      <article className="sc-case" style={{ '--story-world-accent': '#f55724' }}>
        {/* ================================================================ */}
        {/* ACT 01 — THE HERO                                                */}
        {/* ================================================================ */}
        <section className="sc-case-hero site-section--loose" aria-labelledby="sc-case-title">
          <div className="container-wide editorial-grid sc-case-hero__grid">
            <div className="sc-case-hero__copy">
              <Link className="text-link sc-back-link" to="/motion">
                ← Back to Motion Lab
              </Link>
              <p className="text-label section-kicker sc-case-kicker">
                M01 / Flagship Interactive Product Study
              </p>
              <h1 id="sc-case-title">SketchCart</h1>
              <p className="sc-case-hero__lead text-body-lg">
                Hand-drawn sketchbook illustration, seven reusable Rive artboards, and accessible
                React state—turning everyday shopping clicks into physical paper craft.
              </p>

              <ul
                className="sc-case-capabilities"
                aria-label="Capabilities demonstrated in SketchCart"
              >
                {HERO_CAPABILITIES.map((cap) => (
                  <li className="lab-pill" key={cap}>
                    {cap}
                  </li>
                ))}
              </ul>

              <div className="sc-case-hero__actions">
                <a className="btn-primary" href="#playground">
                  Explore Interactive Playground <span aria-hidden="true">↓</span>
                </a>
                <a
                  className="btn-secondary"
                  href={project.demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Launch Live Experience <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </div>
            </div>

            <div className="sc-case-hero__stage" data-reveal="media">
              <div className="sc-case-frame">
                <div className="sc-case-frame__bar">
                  <span className="text-label">M01 · Production Rive Asset</span>
                  <span className="lab-telemetry">
                    1 .riv · <strong>7 artboards</strong>
                  </span>
                </div>

                {heroInteractive ? (
                  <HeroQuickPreview onClose={() => setHeroInteractive(false)} />
                ) : (
                  <div className="sc-hero-poster-wrap">
                    <img
                      src={sketchCartPreview}
                      width="1440"
                      height="1080"
                      loading="eager"
                      decoding="async"
                      alt={project.demo.posterAlt}
                      className="sc-hero-poster"
                    />
                    <div className="sc-hero-poster-bar">
                      <span className="text-label">Nova Headphones · Interactive Sketchbook UI</span>
                      <button
                        type="button"
                        className="btn-primary specimen-card__activate"
                        onClick={() => setHeroInteractive(true)}
                      >
                        <span aria-hidden="true">▶</span> Try Interactive Preview
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACT 02 — THE CONCEPT                                             */}
        {/* ================================================================ */}
        <section className="sc-case-concept site-section--loose" aria-labelledby="sc-concept-title">
          <div className="container-wide editorial-grid sc-case-concept__grid">
            <div className="sc-case-concept__headline">
              <p className="text-label section-kicker">Act 02 / The Concept</p>
              <h2 id="sc-concept-title">
                Shopping UI doesn’t
                <br />
                have to feel flat.
              </h2>
            </div>

            <div className="sc-case-concept__body">
              <p className="text-body-lg">
                Most product pages optimize tactile personality right out of the interface.
                SketchCart explores the opposite premise: what if every shopping action felt like
                handling real paper objects on a desk?
              </p>
              <p>
                A torn lime button compresses into its ink shadow. Color swatches behave like
                physical stickers. A quantity pill pushes back at its minimum boundary. Every
                motion earns its place by making state unmistakably clear.
              </p>
            </div>

            <div className="sc-concept-contrast" data-reveal="stagger">
              <div className="sc-concept-contrast__panel" data-reveal-item>
                <p className="text-label section-kicker">Conventional Storefront</p>
                <ul>
                  <li>Flat rectangular cards &amp; generic hover tints</li>
                  <li>Instant image swaps with zero transitional cue</li>
                  <li>Silent cart counters that separate cause from effect</li>
                </ul>
              </div>

              <div className="sc-concept-contrast__panel sc-concept-contrast__panel--sketch" data-reveal-item>
                <img
                  src={logoPaperSvg}
                  alt=""
                  aria-hidden="true"
                  className="sc-concept-stamp"
                />
                <p className="text-label">SketchCart Approach</p>
                <ul>
                  <li>Irregular torn-paper silhouettes &amp; layered cardboard ink shadows</li>
                  <li>Coordinated sticker &amp; swatch Rive state machines synced to React</li>
                  <li>Playful bump feedback paired with full keyboard &amp; screen-reader parity</li>
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACT 03 — VISUAL DESIGN LANGUAGE                                  */}
        {/* ================================================================ */}
        <section className="sc-case-design site-section--loose" aria-labelledby="sc-design-title">
          <div className="container-wide">
            <div className="editorial-grid sc-section-intro">
              <div className="sc-section-intro__left">
                <p className="text-label section-kicker">Act 03 / Visual Design Language</p>
                <h2 id="sc-design-title">
                  Paper, ink, tape,
                  <br />
                  and bright highlights.
                </h2>
              </div>
              <p className="sc-section-intro__right">
                Original Figma-exported vector assets build physical hierarchy—warm ruled notebook
                paper underneath, hand-inked contours on top, and high-contrast highlighter colors
                reserved strictly for action and feedback.
              </p>
            </div>

            {/* Asymmetric Specimen Board */}
            <div className="sc-specimen-board" data-reveal="stagger">
              {/* Tile 1: Illustrated Product Colorways */}
              <div className="sc-board-tile sc-board-tile--wide sc-board-tile--notebook" data-reveal-item>
                <div className="sc-board-tile__inner">
                  <div className="sc-board-tile__head">
                    <span className="text-label">01 / Illustrated Product Colorways</span>
                    <span className="lab-telemetry">Nova Headphones · 3 SVG / Rive variants</span>
                  </div>
                  <div className="sc-colorway-trio">
                    <figure className="sc-colorway-figure">
                      <img src={novaCreamHeroSvg} alt="Illustrated Cream Nova Headphones" loading="lazy" />
                      <figcaption className="text-label">00 · Cream</figcaption>
                    </figure>
                    <figure className="sc-colorway-figure">
                      <img src={novaBlackHeroSvg} alt="Illustrated Black Nova Headphones" loading="lazy" />
                      <figcaption className="text-label">01 · Black</figcaption>
                    </figure>
                    <figure className="sc-colorway-figure sc-colorway-figure--accent">
                      <img src={heroScribbleSvg} alt="" aria-hidden="true" className="sc-colorway-scribble" />
                      <img src={novaPurpleHeroSvg} alt="Illustrated Purple Nova Headphones" loading="lazy" />
                      <figcaption className="text-label">02 · Purple</figcaption>
                    </figure>
                  </div>
                </div>
              </div>

              {/* Tile 2: Torn-Paper Surfaces, Masking Tape & Stickers */}
              <div className="sc-board-tile sc-board-tile--desk" data-reveal-item>
                <div className="sc-board-tile__head">
                  <span className="text-label">02 / Torn Paper, Tape &amp; Stickers</span>
                </div>
                <div className="sc-sticker-wall">
                  <div className="sc-sticker-wall__top">
                    <div className="sc-header-logo" aria-hidden="true">
                      <img src={logoPaperSvg} alt="" className="sc-header-logo__paper" />
                      <img src={logoSplashSvg} alt="" className="sc-header-logo__splash" />
                      <span className="sc-header-logo__text">SketchCart</span>
                    </div>
                    <div className="sc-best-pick-specimen" aria-hidden="true">
                      <img src={bestPickCircleSvg} alt="" className="sc-best-pick-circle" />
                      <span className="sc-best-pick-text">
                        Best
                        <br />
                        pick!
                      </span>
                      <img src={bestPickArrowSvg} alt="" className="sc-best-pick-arrow" />
                    </div>
                  </div>

                  <div className="sc-hero-card-stack sc-hero-card-stack--specimen">
                    <div className="sc-info-card">
                      <img
                        src={infoCardTapedSvg}
                        alt="Torn-paper product info card with pink masking tape"
                        className="sc-info-card__bg"
                      />
                      <div className="sc-info-card__body">
                        <h4 className="sc-info-card__title">Nova Headphones</h4>
                        <p className="sc-info-card__description">
                          Wireless, noise-cancelling, and built for total focus.
                        </p>
                      </div>
                    </div>
                    <div className="sc-price-tag">
                      <img src={priceTagYellowSvg} alt="" aria-hidden="true" className="sc-price-tag__bg" />
                      <span className="sc-price-tag__text">₦129,000</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Tile 3: Palette & Scoped Typography */}
              <div className="sc-board-tile" data-reveal-item>
                <div className="sc-board-tile__head">
                  <span className="text-label">03 / Palette &amp; Type Voice</span>
                  <span className="lab-telemetry">Nunito Sans · Scoped to Sheet</span>
                </div>

                <ul className="sc-palette-grid" aria-label="SketchCart color palette">
                  {DESIGN_PALETTE.map((swatch) => (
                    <li className="sc-palette-chip" key={swatch.hex}>
                      <span
                        className="sc-palette-chip__fill"
                        style={{ backgroundColor: swatch.hex }}
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-label">{swatch.name}</p>
                        <p className="lab-telemetry">{swatch.hex}</p>
                        <p className="sc-palette-chip__role">{swatch.role}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="sc-type-specimen">
                  <p className="sc-type-specimen__display">Nova Headphones · ₦129,000</p>
                  <p className="sc-type-specimen__note">
                    Bold italic Nunito Sans carries the sketchbook energy inside the sheet while
                    Create With Timi’s Archivo editorial frame stays calm outside.
                  </p>
                </div>
              </div>

              {/* Tile 4: Torn-Paper Button Craft */}
              <div className="sc-board-tile sc-board-tile--wide" data-reveal-item>
                <div className="sc-board-tile__head">
                  <span className="text-label">04 / Layered Cardboard &amp; Button Surfaces</span>
                  <span className="lab-telemetry">Primary Lime + Secondary Paper</span>
                </div>
                <div className="sc-button-craft-row">
                  <figure className="sc-button-craft-item">
                    <img
                      src={ctaButtonLimeSvg}
                      alt="Primary torn-paper lime Add to Cart button silhouette"
                      loading="lazy"
                    />
                    <figcaption className="text-label">Primary CTA · Layered lime paper + ink offset</figcaption>
                  </figure>
                  <figure className="sc-button-craft-item">
                    <img
                      src={continueBtnPaperSvg}
                      alt="Secondary torn-paper Continue Shopping button silhouette"
                      loading="lazy"
                    />
                    <figcaption className="text-label">Secondary CTA · Neutral warm paper surface</figcaption>
                  </figure>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACT 04 — MOTION DESIGN SYSTEM (7 ARTBOARDS ZIGZAG)               */}
        {/* ================================================================ */}
        <section className="sc-case-motion site-section--loose" aria-labelledby="sc-motion-title">
          <div className="container-wide">
            <div className="editorial-grid sc-section-intro">
              <div className="sc-section-intro__left">
                <p className="text-label section-kicker">Act 04 / Motion Design System</p>
                <h2 id="sc-motion-title">
                  Seven reusable artboards.
                  <br />
                  One coherent feel.
                </h2>
              </div>
              <p className="sc-section-intro__right">
                Every interactive piece below is live and powered by the shared{' '}
                <code>sketchcart.riv</code> asset. Try each component in isolation to see how Rive
                State Machines and View Models respond to real inputs.
              </p>
            </div>

            <SketchCartMotionSystem />
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACT 05 — INTERACTIVE PLAYGROUND (CENTERPIECE)                    */}
        {/* ================================================================ */}
        <section
          id="playground"
          className="sc-case-playground site-section--loose"
          aria-labelledby="sc-playground-title"
        >
          <div className="container-wide">
            <div className="editorial-grid sc-section-intro">
              <div className="sc-section-intro__left">
                <p className="text-label section-kicker">Act 05 / Interactive Playground</p>
                <h2 id="sc-playground-title">
                  Don’t just watch it.
                  <br />
                  Try SketchCart live.
                </h2>
              </div>
              <p className="sc-section-intro__right">
                Switch colorways, step quantity, add to cart, toggle favorites, and trigger the
                order celebration—all wired directly to the production Rive asset with live View
                Model inspection.
              </p>
            </div>

            <div className="sc-playground-shell">
              <div className="specimen-card__bar">
                <div className="specimen-card__bar-left">
                  <span className="text-label specimen-card__index">M01 / Live Native Rive</span>
                  <span className="lab-pill">No iframe</span>
                  <span className="lab-pill">Keyboard &amp; Touch Ready</span>
                </div>
                <span className="specimen-card__status text-label">
                  <span className="signal-dot" aria-hidden="true" />
                  Production .riv active
                </span>
              </div>

              <SketchCartPlayground compact={false} showInspectorByDefault={false} />
            </div>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACT 06 — ENGINEERING BEHIND THE EXPERIENCE                       */}
        {/* ================================================================ */}
        <section
          id="implementation"
          className="sc-case-engineering site-section--loose"
          aria-labelledby="sc-eng-title"
        >
          <div className="container-wide">
            <div className="editorial-grid sc-section-intro">
              <div className="sc-section-intro__left">
                <p className="text-label section-kicker">Act 06 / Engineering Architecture</p>
                <h2 id="sc-eng-title">
                  React owns the truth.
                  <br />
                  Rive owns the feel.
                </h2>
              </div>
              <p className="sc-section-intro__right">
                Clean separation of concerns keeps interactive motion predictable, accessible, and
                easy to maintain inside a real frontend codebase.
              </p>
            </div>

            {/* Visual Data-Flow Strip */}
            <ol className="sc-arch-flow" aria-label="React and Rive data flow" data-reveal="stagger">
              <li data-reveal-item>
                <span className="text-label">01 / React State</span>
                <h3>Source of truth</h3>
                <p>Owns colorway, quantity, cart items, favorites, and keyboard focus.</p>
              </li>
              <li data-reveal-item>
                <span className="text-label">02 / View Models</span>
                <h3>Typed data binding</h3>
                <p>Pushes booleans, numbers, and triggers cleanly via autoBind instances.</p>
              </li>
              <li data-reveal-item>
                <span className="text-label">03 / Shared .riv</span>
                <h3>Seven artboards</h3>
                <p>One useRiveFile fetch powers every sticker, swatch, button, and celebration.</p>
              </li>
              <li data-reveal-item>
                <span className="text-label">04 / Native HTML</span>
                <h3>Accessible output</h3>
                <p>Real buttons, radio groups, aria-live status, and reducedMotion parity.</p>
              </li>
            </ol>

            {/* 4 Engineering Craft Pillars */}
            <div className="sc-eng-pillars">
              {ENGINEERING_PILLARS.map((pillar) => (
                <article className="sc-eng-pillar" key={pillar.number}>
                  <p className="text-label section-kicker">{pillar.number}</p>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.body}</p>
                </article>
              ))}
            </div>

            {/* Complete 7-Artboard View Model Contract (Expandable Technical Reference) */}
            <details className="sc-contract-disclosure">
              <summary className="sc-contract-disclosure__summary">
                <span className="text-label">
                  Complete 7-Artboard View Model Contract · sketchcart.riv
                </span>
                <span className="lab-telemetry sc-contract-disclosure__toggle">
                  <strong>{project.viewModelContract.length} artboards</strong> · Expand table ▾
                </span>
              </summary>
              <div className="vm-contract" aria-label="SketchCart 7-artboard View Model contract">
                <table>
                  <thead>
                    <tr>
                      <th scope="col">View Model Properties</th>
                      <th scope="col">Artboard &amp; State Machine</th>
                      <th scope="col">Driven By</th>
                      <th scope="col">Visual Response</th>
                    </tr>
                  </thead>
                  <tbody>
                    {project.viewModelContract.map((row) => (
                      <tr key={row.owner}>
                        <td>
                          <code>{row.property}</code>
                        </td>
                        <td>{row.owner}</td>
                        <td>{row.drivenBy}</td>
                        <td>{row.response}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
        </section>

        {/* ================================================================ */}
        {/* ACT 07 — FINAL EXPERIENCE & BRIDGE                               */}
        {/* ================================================================ */}
        <section
          className="sc-case-finale section-inverse site-section--loose"
          aria-labelledby="sc-finale-title"
        >
          <div className="container-wide editorial-grid sc-case-finale__grid">
            <div className="sc-case-finale__copy">
              <p className="text-label section-kicker">Act 07 / Final Experience</p>
              <h2 id="sc-finale-title">
                Experience the full
                <br />
                SketchCart storefront.
              </h2>
              <p className="text-body-lg">
                Explore the complete product view, full cart drawer, payment selection, and checkout
                celebration in the live application—or let’s talk about bringing tactile Rive motion
                to your product.
              </p>

              <div className="sc-case-finale__actions">
                <a
                  className="btn-primary"
                  href={project.demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Launch SketchCart <span aria-hidden="true">↗</span>
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
                <Link className="btn-secondary" to={motionInquiryHref('sketchcart')}>
                  Discuss a Motion Project <span aria-hidden="true">↗</span>
                </Link>
                <CopyEmailButton />
              </div>

              <div className="sc-case-next">
                <span className="text-label">Next Project</span>
                <Link className="sc-case-next__link" to="/motion/drag-to-cart">
                  <span>M02 / Drag to Cart</span>
                  <span aria-hidden="true">→</span>
                </Link>
              </div>
            </div>

            <div className="sc-case-finale__visual" aria-hidden="true">
              <div className="sc-finale-card">
                <img
                  src={orderPlacedBannerSvg}
                  alt=""
                  className="sc-finale-banner"
                  loading="lazy"
                />
                <img
                  src={sketchCartPreview}
                  alt=""
                  width="1440"
                  height="1080"
                  className="sc-finale-shot"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </section>
      </article>
    </SketchCartRiveProvider>
  );
}
