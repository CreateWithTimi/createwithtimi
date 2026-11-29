import { useState } from 'react';
import {
  motionTutorials,
  tutorialThumbnailUrl,
  tutorialUrl,
  youtubeChannelUrl,
} from '../../content/tutorials.js';

const TUTORIAL_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'Interactive UI / Data Binding', label: 'UI & Data Binding' },
  { id: 'Character Rigging / Animation', label: 'Character Rigging' },
  { id: 'Game Interactions / Experiments', label: 'Experiments' },
];

export function TutorialThumbnail({ videoId }) {
  const [failed, setFailed] = useState(false);

  return (
    <div className="motion-tutorial__thumbnail">
      {failed ? (
        <p className="motion-tutorial__fallback">
          Preview unavailable.
          <br />
          Watch this tutorial on YouTube.
        </p>
      ) : (
        <img
          src={tutorialThumbnailUrl(videoId)}
          alt=""
          width="480"
          height="360"
          loading="lazy"
          decoding="async"
          onError={() => setFailed(true)}
          onLoad={(event) => {
            // YouTube may return a tiny placeholder with HTTP 200 for missing videos.
            if (event.currentTarget.naturalWidth < 480) setFailed(true);
          }}
        />
      )}
    </div>
  );
}

export default function MotionTutorials() {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleTutorials =
    activeFilter === 'all'
      ? motionTutorials
      : motionTutorials.filter((item) => item.category === activeFilter);

  return (
    <section
      id="motion-tutorials"
      className="site-section--loose motion-tutorials"
      aria-labelledby="motion-tutorials-title"
    >
      <div className="container-wide">
        <div className="motion-tutorials__header">
          <div>
            <p className="text-label section-kicker">03 / Character &amp; Rive tutorials</p>
            <h2 id="motion-tutorials-title">Beyond the animation.</h2>
          </div>
          <div className="filter-bar" role="group" aria-label="Filter tutorials by topic">
            {TUTORIAL_FILTERS.map((filter) => (
              <button
                key={filter.id}
                type="button"
                className="filter-tab"
                aria-pressed={activeFilter === filter.id}
                onClick={() => setActiveFilter(filter.id)}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        <p className="motion-tutorials__intro text-body-lg">
          I don’t just ship interactive experiences—I break down how they’re engineered, from
          character rigging (like Pa Yanribo) and View Model data binding to playful UI and game
          mechanics.
        </p>

        <div className="motion-tutorials__grid">
          {visibleTutorials.map((tutorial) => (
            <article className="motion-tutorial" key={tutorial.videoId}>
              <TutorialThumbnail videoId={tutorial.videoId} />
              <p className="text-label section-kicker">{tutorial.category}</p>
              <h3>{tutorial.title}</h3>
              <a
                className="text-link"
                href={tutorialUrl(tutorial.videoId)}
                target="_blank"
                rel="noopener noreferrer"
              >
                Watch Tutorial <span aria-hidden="true">↗</span>
                <span className="visually-hidden">: {tutorial.title} (opens in a new tab)</span>
              </a>
            </article>
          ))}
        </div>

        <a
          className="text-link"
          href={youtubeChannelUrl}
          target="_blank"
          rel="noopener noreferrer"
        >
          Explore more tutorials on YouTube <span aria-hidden="true">↗</span>
          <span className="visually-hidden"> (opens in a new tab)</span>
        </a>
      </div>
    </section>
  );
}
