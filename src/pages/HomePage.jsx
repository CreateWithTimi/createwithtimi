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
import HeroSpecimen from '../components/motion/HeroSpecimen.jsx';
import MotionSpecimen from '../components/motion/MotionSpecimen.jsx';
import { CopyEmailButton } from '../components/motion/MotionShared.jsx';
import { publishedMotionProjects } from '../content/motion.js';
import {
  audienceOutcomes,
  featuredWorld,
  finalCta,
  homeHero,
  methodSteps,
  motionSpotlight,
  offers,
  selectedWork,
  storyProgression,
} from '../content/home.js';

const WORK_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'motion', label: 'Interactive Motion' },
  { id: 'product', label: 'Product & Frontend' },
  { id: 'world', label: 'Story Worlds' },
];

const WORK_PREVIEW_ASSETS = {
  'cwt-deck-studio': {
    src: cwtDeckStudioPreview,
    width: 1440,
    height: 900,
    hostLabel: 'cwt-deck-studio.vercel.app',
  },
};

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
              <a className="text-link" href={homeHero.secondaryCta.href}>
                {homeHero.secondaryCta.label} <span aria-hidden="true">↓</span>
              </a>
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
            <p className="text-label section-kicker">Story → World → Experience</p>
            <h2 id="story-system-title">We build worlds around stories people care about.</h2>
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
                const previewAsset = item.previewKey ? WORK_PREVIEW_ASSETS[item.previewKey] : null;

                if (previewAsset) {
                  return (
                    <article className="selected-work-feature" key={item.title}>
                      <div className="selected-work-feature__media-col">
                        <a
                          className="selected-work-feature__media"
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          tabIndex={-1}
                          aria-hidden="true"
                        >
                          <img
                            src={previewAsset.src}
                            alt={item.previewAlt}
                            width={previewAsset.width}
                            height={previewAsset.height}
                            loading="lazy"
                            decoding="async"
                          />
                        </a>
                      </div>

                      <div className="selected-work-feature__content">
                        <div className="selected-work-feature__meta">
                          <span className="text-label selected-work-feature__number">
                            {item.number}
                          </span>
                          <span className="text-label" aria-hidden="true">
                            /
                          </span>
                          <span className="text-label selected-work-feature__type">
                            {item.type}
                          </span>
                        </div>

                        <h4>{item.title}</h4>
                        <p className="selected-work-feature__desc">{item.role}</p>

                        {item.tags?.length ? (
                          <ul
                            className="selected-work-feature__tags"
                            aria-label={`${item.title} technologies`}
                          >
                            {item.tags.map((tag) => (
                              <li className="lab-pill" key={tag}>
                                {tag}
                              </li>
                            ))}
                          </ul>
                        ) : null}

                        <div className="selected-work-feature__actions">
                          <a
                            className="btn-primary"
                            href={item.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`${item.ctaLabel || 'Visit Live App'} — ${item.title} (opens in a new tab)`}
                          >
                            {item.ctaLabel || 'Visit Live App'} <ExternalArrow />
                          </a>
                          <span className="text-label selected-work-feature__host">
                            {previewAsset.hostLabel}
                          </span>
                        </div>
                      </div>
                    </article>
                  );
                }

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
            <p className="text-label section-kicker">03 / Process</p>
            <h2 id="method-title">
              From idea
              <span>to live interaction.</span>
            </h2>
          </div>
          <p>
            Whether building a Rive product component or a full Story World, every engagement moves
            from clear narrative intent to responsive, shippable craft.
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

      <section className="offers-section site-section" aria-labelledby="offers-title">
        <div className="container-wide editorial-grid offers-section__intro">
          <p className="text-label section-kicker">04 / Ways to work together</p>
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
                Start <Arrow />
              </Link>
            </article>
          ))}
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
