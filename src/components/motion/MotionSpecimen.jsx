import { Suspense, lazy, useState } from 'react';
import { Link } from 'react-router-dom';
import { getMotionPoster, LiveLink } from './MotionShared.jsx';

// Lazy-loaded so `@rive-app/react-canvas` + WASM stays out of the initial page bundle.
const SketchCartInlineStage = lazy(() => import('../sketchcart/SketchCartInlineStage.jsx'));

export default function MotionSpecimen({
  project,
  isActive = false,
  onActivate,
  onDeactivate,
  showFooter = true,
  eager = false,
}) {
  const [inspectOpen, setInspectOpen] = useState(false);
  const [iframeLoaded, setIframeLoaded] = useState(false);
  const poster = getMotionPoster(project);
  const isNativeRive = project?.demo?.mode === 'rive' && project.slug === 'sketchcart';
  const canEmbedExternal = Boolean(project?.demo?.embeddable && project?.demo?.url);
  const canPreviewInline = isNativeRive || canEmbedExternal;

  const handleActivate = () => {
    setIframeLoaded(false);
    onActivate?.(project.slug);
  };

  const handleDeactivate = () => {
    setInspectOpen(false);
    onDeactivate?.(project.slug);
  };

  return (
    <article
      className={`specimen-card${isActive ? ' specimen-card--active' : ''}`}
      style={{ '--story-world-accent': project.accent ?? 'var(--color-ink)' }}
    >
      <div className="specimen-card__bar">
        <div className="specimen-card__bar-left">
          <span className="text-label specimen-card__index">
            {project.index}
            {project.featured ? ' / Flagship' : ''}
          </span>
          <ul className="specimen-card__tags" aria-label={`${project.shortTitle} capabilities`}>
            {(project.tags ?? []).map((tag) => (
              <li className="lab-pill" key={tag}>
                {tag}
              </li>
            ))}
          </ul>
        </div>
        <span className="specimen-card__status text-label">
          <span
            className={`signal-dot${isActive ? '' : ' signal-dot--warm'}`}
            aria-hidden="true"
          />
          {isActive
            ? isNativeRive
              ? 'Native Rive active'
              : 'Interactive active'
            : isNativeRive
              ? 'Interactive Rive preview'
              : 'Click to interact'}
        </span>
      </div>

      <div className="specimen-card__viewport">
        {isActive && isNativeRive ? (
          <Suspense
            fallback={
              <div className="specimen-card__live">
                <p className="specimen-card__loading text-label" role="status">
                  Loading native {project.shortTitle} Rive runtime…
                </p>
              </div>
            }
          >
            <SketchCartInlineStage compact />
          </Suspense>
        ) : isActive && canEmbedExternal ? (
          <div className="specimen-card__live">
            {!iframeLoaded ? (
              <p className="specimen-card__loading text-label" role="status">
                Loading live {project.shortTitle} experience…
              </p>
            ) : null}
            <iframe
              className="specimen-card__iframe"
              src={project.demo.url}
              title={`${project.shortTitle} interactive experience`}
              loading="eager"
              onLoad={() => setIframeLoaded(true)}
            />
          </div>
        ) : (
          <div className="specimen-card__poster-wrap">
            <img
              className="specimen-card__poster"
              src={poster.src}
              width={poster.width}
              height={poster.height}
              loading={eager ? 'eager' : 'lazy'}
              decoding="async"
              alt={project.demo.posterAlt}
            />
            <div className="specimen-card__overlay">
              <span className="specimen-card__overlay-caption text-label">
                {project.demo.posterCaption}
              </span>
              {canPreviewInline ? (
                <button
                  type="button"
                  className="btn-primary specimen-card__activate"
                  onClick={handleActivate}
                >
                  <span aria-hidden="true">▶</span> Try Interactive Preview
                </button>
              ) : (
                <LiveLink project={project} className="btn-primary specimen-card__activate" />
              )}
            </div>
          </div>
        )}
      </div>

      {isActive ? (
        <div className="specimen-card__control-strip">
          <div className="specimen-card__control-group">
            <span className="lab-telemetry">
              {isNativeRive ? 'native rive' : 'live embed'} · <strong>{project.shortTitle}</strong>
            </span>
          </div>
          <div className="specimen-card__control-group">
            {project.inspectorSummary?.length ? (
              <button
                type="button"
                className="btn-secondary"
                aria-expanded={inspectOpen}
                onClick={() => setInspectOpen((open) => !open)}
              >
                {inspectOpen ? 'Hide Architecture' : 'Inspect Architecture'}
              </button>
            ) : null}
            <LiveLink project={project} className="btn-secondary" label="Open Fullscreen" />
            <button
              type="button"
              className="btn-secondary"
              onClick={handleDeactivate}
              aria-label={`Close interactive preview for ${project.shortTitle}`}
            >
              Close ×
            </button>
          </div>
        </div>
      ) : null}

      {isActive && inspectOpen && project.inspectorSummary?.length ? (
        <div
          className="specimen-card__inspector"
          aria-label={`${project.shortTitle} architecture summary`}
        >
          <dl className="specimen-card__inspector-grid">
            {project.inspectorSummary.map((item) => (
              <div key={item.label}>
                <dt className="text-label">{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null}

      {showFooter ? (
        <div className="specimen-card__footer">
          <div>
            <p className="text-label section-kicker">{project.classification}</p>
            <h3>{project.shortTitle}</h3>
          </div>
          <div className="specimen-card__footer-copy">
            <p>{project.description}</p>
            <div className="link-cluster">
              <Link className="text-link" to={`/motion/${project.slug}`}>
                Explore case study <span aria-hidden="true">→</span>
              </Link>
              <LiveLink project={project} label="Try Live App" />
            </div>
          </div>
        </div>
      ) : null}
    </article>
  );
}
