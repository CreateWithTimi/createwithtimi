import { useState } from 'react';
import { Link } from 'react-router-dom';
import '../styles/motion.css';
import cardBackImage from '../assets/optimized/c01-the-legend-back-520.jpg';
import cardFrontImage from '../assets/optimized/c01-the-legend-front-520.jpg';
import interfaceImage from '../assets/optimized/rangers-interface-home-1200.jpg';
import teeImage from '../assets/optimized/tee-01-900.jpg';
import collectionHeroImage from '../assets/optimized/collection-hero-main-1200.jpg';
import comicPageImage from '../assets/optimized/comic-page-01-720.jpg';
import cwtDeckStudioPreview from '../assets/optimized/cwt-deck-studio-preview.jpg';
import cwtDeckStudioBuilder from '../assets/optimized/cwt-deck-studio-builder.jpg';
import cwtDeckPulse from '../assets/optimized/cwt-deck-pulse.jpg';
import cwtDeckSignature from '../assets/optimized/cwt-deck-signature.jpg';
import cwtDeckPeeps from '../assets/optimized/cwt-deck-peeps.jpg';
import HeroSpecimen from '../components/motion/HeroSpecimen.jsx';
import MotionSpecimen from '../components/motion/MotionSpecimen.jsx';
import { CopyEmailButton } from '../components/motion/MotionShared.jsx';
import { publishedMotionProjects } from '../content/motion.js';
import {
  aboutTimi,
  audienceOutcomes,
  deckCommissionNote,
  featuredDeckStudio,
  featuredWorld,
  finalCta,
  homeHero,
  methodSteps,
  motionSpotlight,
  offers,
  selectedWork,
  storyBridge,
  storyProgression,
} from '../content/home.js';
import { siteSocialLinks } from '../content/site.js';

const WORK_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'motion', label: 'Interactive Motion' },
  { id: 'commerce', label: 'Creative Commerce' },
  { id: 'world', label: 'Story Worlds' },
];

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

function ExternalArrow() {
  return <span aria-hidden="true">↗</span>;
}

export default function HomePage() {
  const [activeSpecimen, setActiveSpecimen] = useState(null);
  const [workFilter, setWorkFilter] = useState('all');

  const spotlightProjects = publishedMotionProjects.slice(0, 2);
  const filteredWork =
    workFilter === 'all'
      ? selectedWork.items
      : selectedWork.items.filter((item) => item.category === workFilter);

  return (
    <>
      <section className="home-hero home-hero--lab" aria-labelledby="home-hero-title">
        <div className="container-wide editorial-grid home-hero__grid">
          <div className="home-hero__statement">
            <div className="home-hero__role-line">
              <span className="text-label section-kicker">{homeHero.eyebrow}</span>
              <span className="text-label" aria-hidden="true">/</span>
              <span className="text-label">{homeHero.roles}</span>
            </div>

            <h1 id="home-hero-title">
              {homeHero.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h1>

            <p className="home-hero__body text-body-lg">{homeHero.body}</p>

            <ul className="home-hero__skills" aria-label="Core capabilities">
              {homeHero.skills.map((skill) => (
                <li className="lab-pill" key={skill}>
                  {skill}
                </li>
              ))}
            </ul>

            <div className="home-hero__actions">
              <Link className="btn-primary" to={homeHero.primaryCta.href}>
                {homeHero.primaryCta.label} <Arrow />
              </Link>
              <Link className="btn-secondary" to={homeHero.secondaryCta.href}>
                {homeHero.secondaryCta.label} <ExternalArrow />
              </Link>
            </div>

            <div className="hero-availability" aria-label="Availability and direct contact">
              <span className="signal-dot" aria-hidden="true" />
              <p className="hero-availability__text">
                <span>{homeHero.availability.status}</span>
                <span aria-hidden="true"> · </span>
                <a
                  className="hero-availability__email"
                  href={`mailto:${homeHero.availability.email}`}
                >
                  {homeHero.availability.email}
                </a>
              </p>
            </div>
          </div>

          <div className="home-hero__stage-col">
            <HeroSpecimen />
          </div>
        </div>
      </section>

      <section className="motion-spotlight site-section--loose" aria-labelledby="home-motion-title">
        <div className="container-wide">
          <div className="editorial-grid motion-spotlight__header">
            <div className="motion-spotlight__title-col">
              <p className="text-label section-kicker">{motionSpotlight.eyebrow}</p>
              <h2 id="home-motion-title">{motionSpotlight.title}</h2>
            </div>
            <div className="motion-spotlight__meta-col">
              <p>{motionSpotlight.body}</p>
              <Link className="text-link" to={motionSpotlight.ctaHref}>
                {motionSpotlight.ctaLabel} <Arrow />
              </Link>
            </div>
          </div>

          <div className="motion-spotlight__grid motion-spotlight__grid--two">
            {spotlightProjects.map((project) => (
              <MotionSpecimen
                key={project.slug}
                project={project}
                isActive={activeSpecimen === project.slug}
                onActivate={(slug) => setActiveSpecimen(slug)}
                onDeactivate={() => setActiveSpecimen(null)}
              />
            ))}

            {spotlightProjects.length === 1 ? (
              <aside className="motion-spotlight__secondary-card" aria-labelledby="lab-bridge-title">
                <p className="text-label section-kicker">CWT Motion Lab / Interactive Craft</p>
                <h3 id="lab-bridge-title">State Machines, View Models &amp; Character Rigging.</h3>
                <p>
                  Every study inside Motion Lab pairs expressive Rive animation with real frontend
                  architecture—interactive previews, data-binding breakdowns, and YouTube rigging
                  walkthroughs.
                </p>
                <ul className="home-hero__skills" aria-label="Lab focus areas">
                  <li className="lab-pill">Interactive UI</li>
                  <li className="lab-pill">Character Rigging</li>
                  <li className="lab-pill">React Integration</li>
                </ul>
                <div className="link-cluster">
                  <Link className="btn-primary" to="/motion">
                    Enter Motion Lab <Arrow />
                  </Link>
                  <Link className="text-link" to="/start-a-project?service=motion">
                    Discuss a Rive brief <ExternalArrow />
                  </Link>
                </div>
              </aside>
            ) : null}
          </div>
        </div>
      </section>

      <section className="story-system site-section" aria-labelledby="story-system-title">
        <div className="container-wide editorial-grid">
          <div className="story-system__intro">
            <p className="text-label section-kicker">{storyBridge.eyebrow}</p>
            <h2 id="story-system-title">{storyBridge.title}</h2>
            <p className="story-system__bridge">{storyBridge.body}</p>
          </div>
          <div
            className="story-system__map"
            aria-label="How a story becomes a world"
            data-reveal="stagger"
          >
            {storyProgression.map((item, index) => (
              <article className="story-system__step" data-reveal-item key={item.title}>
                <p className="text-label">0{index + 1}</p>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
          <ul className="outcome-strip" aria-label="Audience-facing outcomes">
            {audienceOutcomes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="featured-world story-world site-section--loose"
        id="work"
        aria-labelledby="featured-world-title"
      >
        <div className="container-wide editorial-grid featured-world__grid">
          <div className="featured-world__copy">
            <p className="text-label section-kicker">{featuredWorld.eyebrow}</p>
            <h2 id="featured-world-title">{featuredWorld.title}</h2>
            <p className="featured-world__tagline text-label">
              {featuredWorld.tagline.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
            <p>{featuredWorld.body}</p>
            <p className="featured-world__safety">{featuredWorld.safetyNote}</p>
            <div className="link-cluster" aria-label="Rangers Legends links">
              <Link className="text-link" to={featuredWorld.primaryCta.href}>
                {featuredWorld.primaryCta.label} <Arrow />
              </Link>
              <a
                className="text-link"
                href={featuredWorld.secondaryCta.href}
                target="_blank"
                rel="noreferrer"
              >
                {featuredWorld.secondaryCta.label} <ExternalArrow />
              </a>
            </div>
          </div>

          <div
            className="featured-world__media"
            aria-label="Rangers Legends connected creative study media"
            data-reveal="media-stagger"
          >
            <figure className="world-object world-object--primary" data-reveal-item>
              <img
                src={collectionHeroImage}
                alt={featuredWorld.media.world.alt}
                width="1200"
                height="800"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="text-label">{featuredWorld.media.world.label}</figcaption>
            </figure>
            <figure className="world-object world-object--comic" data-reveal-item>
              <img
                src={comicPageImage}
                alt={featuredWorld.media.story.alt}
                width="480"
                height="720"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="text-label">{featuredWorld.media.story.label}</figcaption>
            </figure>
            <figure className="world-object world-object--interface" data-reveal-item>
              <img
                src={interfaceImage}
                alt={featuredWorld.media.digital.alt}
                width="1200"
                height="639"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="text-label">{featuredWorld.media.digital.label}</figcaption>
            </figure>
            <figure className="world-object world-object--tee" data-reveal-item>
              <img
                src={teeImage}
                alt={featuredWorld.media.apparel.alt}
                width="900"
                height="600"
                loading="lazy"
                decoding="async"
              />
              <figcaption className="text-label">{featuredWorld.media.apparel.label}</figcaption>
            </figure>
            <figure className="world-object world-object--cards" data-reveal-item>
              <div className="card-pair" aria-label="Collectible card front and back">
                <img
                  src={cardBackImage}
                  alt={featuredWorld.media.collectibleBack.alt}
                  width="396"
                  height="520"
                  loading="lazy"
                  decoding="async"
                />
                <img
                  src={cardFrontImage}
                  alt={featuredWorld.media.collectibleFront.alt}
                  width="385"
                  height="520"
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <figcaption className="text-label">
                {featuredWorld.media.collectibleFront.label}
              </figcaption>
            </figure>
          </div>

          <p className="featured-world__system text-label">
            Not six random deliverables. One connected creative system.
          </p>

          <ul className="media-categories" aria-label="Rangers Legends media categories">
            {featuredWorld.categories.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="deck-studio-feature site-section--loose"
        aria-labelledby="deck-studio-title"
      >
        <div className="container-wide editorial-grid deck-studio-feature__grid">
          <div className="deck-studio-feature__copy">
            <p className="text-label section-kicker">{featuredDeckStudio.eyebrow}</p>
            <h2 id="deck-studio-title">{featuredDeckStudio.title}</h2>
            <p className="deck-studio-feature__tagline text-label">
              {featuredDeckStudio.tagline.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </p>
            <p className="deck-studio-feature__body">{featuredDeckStudio.body}</p>

            <ol className="deck-studio-pillars" aria-label="CWT Deck Studio platform pillars">
              {featuredDeckStudio.pillars.map((pillar) => (
                <li className="deck-studio-pillar" key={pillar.index}>
                  <span className="text-label deck-studio-pillar__index">{pillar.index}</span>
                  <div>
                    <h3>{pillar.title}</h3>
                    <p>{pillar.body}</p>
                  </div>
                </li>
              ))}
            </ol>

            <div className="deck-studio-feature__actions">
              <a
                className="btn-primary"
                href={featuredDeckStudio.primaryCta.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Explore Deck Studio live website (opens in a new tab)"
              >
                {featuredDeckStudio.primaryCta.label} <ExternalArrow />
              </a>
              <span className="text-label deck-studio-feature__host">
                cwt-deck-studio.vercel.app
              </span>
            </div>
          </div>

          <div
            className="deck-studio-feature__stage"
            aria-label="CWT Deck Studio physical card decks and digital platform views"
          >
            <div className="deck-studio-stage__group">
              <p className="text-label deck-studio-stage__eyebrow">
                Physical Card Decks · Original Editions &amp; Client Commissions
              </p>
              <div className="deck-studio-stage__physical">
                <figure className="deck-studio-card">
                  <div className="deck-studio-card__frame deck-studio-card__frame--portrait">
                    <img
                      src={cwtDeckPulse}
                      alt={featuredDeckStudio.media.pulse.alt}
                      width="720"
                      height="900"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="text-label">
                    {featuredDeckStudio.media.pulse.label}
                  </figcaption>
                </figure>

                <figure className="deck-studio-card">
                  <div className="deck-studio-card__frame deck-studio-card__frame--portrait">
                    <img
                      src={cwtDeckSignature}
                      alt={featuredDeckStudio.media.signature.alt}
                      width="600"
                      height="900"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="text-label">
                    {featuredDeckStudio.media.signature.label}
                  </figcaption>
                </figure>

                <figure className="deck-studio-card">
                  <div className="deck-studio-card__frame deck-studio-card__frame--portrait">
                    <img
                      src={cwtDeckPeeps}
                      alt={featuredDeckStudio.media.peeps.alt}
                      width="720"
                      height="900"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="text-label">
                    {featuredDeckStudio.media.peeps.label}
                  </figcaption>
                </figure>
              </div>
            </div>

            <div className="deck-studio-stage__group">
              <p className="text-label deck-studio-stage__eyebrow">
                Digital Customer Experience · Storefront &amp; Guided Custom Builder
              </p>
              <div className="deck-studio-stage__digital">
                <figure className="deck-studio-card">
                  <div className="deck-studio-card__frame deck-studio-card__frame--screen">
                    <img
                      src={cwtDeckStudioPreview}
                      alt={featuredDeckStudio.media.storefront.alt}
                      width="1440"
                      height="900"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="text-label">
                    {featuredDeckStudio.media.storefront.label}
                  </figcaption>
                </figure>

                <figure className="deck-studio-card">
                  <div className="deck-studio-card__frame deck-studio-card__frame--screen">
                    <img
                      src={cwtDeckStudioBuilder}
                      alt={featuredDeckStudio.media.builder.alt}
                      width="1200"
                      height="750"
                      loading="lazy"
                      decoding="async"
                    />
                  </div>
                  <figcaption className="text-label">
                    {featuredDeckStudio.media.builder.label}
                  </figcaption>
                </figure>
              </div>
            </div>
          </div>

          <p className="deck-studio-feature__system text-label">
            {featuredDeckStudio.systemLine}
          </p>

          <ul className="media-categories deck-studio-feature__categories" aria-label="CWT Deck Studio capabilities">
            {featuredDeckStudio.categories.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>

          <div className="selected-work-index" aria-labelledby="selected-work-title">
            <div className="selected-work-index__header">
              <div className="selected-work-index__intro">
                <h3 id="selected-work-title">{selectedWork.eyebrow}</h3>
                <p>{selectedWork.body}</p>
              </div>
              <div className="filter-bar" role="group" aria-label="Filter selected work">
                {WORK_FILTERS.map((filter) => (
                  <button
                    key={filter.id}
                    type="button"
                    className="filter-tab"
                    aria-pressed={workFilter === filter.id}
                    onClick={() => setWorkFilter(filter.id)}
                  >
                    {filter.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="selected-work-list">
              {filteredWork.map((item) => {
                const content = (
                  <>
                    <p className="selected-work-row__number text-label">{item.number}</p>
                    <div className="selected-work-row__main">
                      <h4>{item.title}</h4>
                      <p>{item.role}</p>
                    </div>
                    <div className="selected-work-row__meta">
                      <p className="text-label">{item.type}</p>
                      <p className="text-label">{item.wayIn}</p>
                    </div>
                    {item.href ? (
                      item.external ? (
                        <ExternalArrow />
                      ) : (
                        <span aria-hidden="true">→</span>
                      )
                    ) : null}
                  </>
                );

                if (item.href && item.external) {
                  return (
                    <a
                      className="selected-work-row"
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.title} — ${item.type} (opens in a new tab)`}
                      key={item.title}
                    >
                      {content}
                    </a>
                  );
                }

                return item.href ? (
                  <Link className="selected-work-row" to={item.href} key={item.title}>
                    {content}
                  </Link>
                ) : (
                  <article className="selected-work-row selected-work-row--static" key={item.title}>
                    {content}
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      <section
        className="method-section site-section--loose"
        id="how-we-work"
        aria-labelledby="method-title"
      >
        <div className="container-wide editorial-grid method-section__intro">
          <div>
            <p className="text-label section-kicker">04 / Process</p>
            <h2 id="method-title">
              From idea
              <span>to live interaction.</span>
            </h2>
          </div>
          <p>
            Whether I’m joining a product team remotely as a Rive specialist or shaping a Story
            World from scratch, every collaboration moves from clear narrative intent to responsive,
            shippable craft.
          </p>
        </div>
        <div
          className="container-wide method-grid"
          aria-label="CreateWithTimi method"
          data-reveal="stagger"
        >
          {methodSteps.map((step) => (
            <article className="method-step" data-reveal-item key={step.number}>
              <p className="method-step__number text-label">{step.number}</p>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
              <span aria-hidden="true">→</span>
            </article>
          ))}
        </div>
      </section>

      <section className="about-timi site-section" id="about" aria-labelledby="about-timi-title">
        <div className="container-wide editorial-grid about-timi__grid">
          <div className="about-timi__lead">
            <p className="text-label section-kicker">{aboutTimi.eyebrow}</p>
            <h2 id="about-timi-title">
              {aboutTimi.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
          </div>

          <div className="about-timi__content">
            <p className="text-body-lg about-timi__body">{aboutTimi.body}</p>

            <dl className="about-timi__facts">
              {aboutTimi.facts.map((fact) => (
                <div className="about-timi__fact" key={fact.label}>
                  <dt className="text-label">{fact.label}</dt>
                  <dd>{fact.value}</dd>
                </div>
              ))}
            </dl>

            <div className="about-timi__links">
              <Link className="btn-primary" to="/start-a-project">
                Hire / Message Timi <ExternalArrow />
              </Link>
              <a
                className="text-link"
                href={siteSocialLinks.find((item) => item.label === 'LinkedIn')?.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn <ExternalArrow />
              </a>
              <a
                className="text-link"
                href={siteSocialLinks.find((item) => item.label === 'X')?.href}
                target="_blank"
                rel="noopener noreferrer"
              >
                X <ExternalArrow />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="offers-section site-section" aria-labelledby="offers-title">
        <div className="container-wide editorial-grid offers-section__intro">
          <p className="text-label section-kicker">06 / Ways to work together</p>
          <h2 id="offers-title">
            Different teams
            <span>need different</span>
            <span>ways in.</span>
          </h2>
        </div>
        <div className="container-wide offer-list">
          {offers.map((offer) => (
            <article className="offer-row" data-reveal="rise" key={offer.number}>
              <p className="offer-row__number text-label">{offer.number} /</p>
              <div className="offer-row__content">
                <h3>{offer.title}</h3>
                <p className="offer-row__position">{offer.position}</p>
                <p>{offer.body}</p>
              </div>
              <Link className="text-link offer-row__link" to={offer.href}>
                {offer.ctaLabel || 'Start'} <Arrow />
              </Link>
            </article>
          ))}
        </div>

        <div className="container-wide">
          <div className="offers-deck-note">
            <p>{deckCommissionNote.prompt}</p>
            <a
              className="text-link"
              href={deckCommissionNote.href}
              target="_blank"
              rel="noopener noreferrer"
            >
              {deckCommissionNote.ctaLabel} <ExternalArrow />
            </a>
          </div>
        </div>
      </section>

      <section className="home-cta section-inverse site-section--loose" aria-labelledby="home-cta-title">
        <div className="container-wide editorial-grid home-cta__grid">
          <div>
            <p className="text-label section-kicker">{finalCta.eyebrow}</p>
            <h2 id="home-cta-title">
              {finalCta.title.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </h2>
          </div>
          <div className="home-cta__body">
            <p>{finalCta.body}</p>
            <div className="motion-contact__actions" style={{ marginBlockStart: 'var(--space-lg)' }}>
              <Link className="btn-primary" to={finalCta.motionCta.href}>
                {finalCta.motionCta.label} <ExternalArrow />
              </Link>
              <Link className="btn-secondary" to={finalCta.cta.href}>
                {finalCta.cta.label} <ExternalArrow />
              </Link>
              <CopyEmailButton />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
