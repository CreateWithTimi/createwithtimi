import { useState } from 'react';
import { Link } from 'react-router-dom';
import dragToCartPreview from '../../assets/motion/drag-to-cart-preview.jpg';
import sketchCartPreview from '../../assets/motion/sketchcart-preview.jpg';
import { startProject } from '../../content/startProject.js';
import { motionInquiryHref } from '../../content/motion.js';

export const motionPosters = {
  sketchcart: {
    src: sketchCartPreview,
    width: 1440,
    height: 1080,
  },
  'drag-to-cart': {
    src: dragToCartPreview,
    width: 1440,
    height: 1120,
  },
};

export function getMotionPoster(project) {
  const key = project?.demo?.posterKey ?? 'drag-to-cart';
  return motionPosters[key] ?? motionPosters['drag-to-cart'];
}

export function LiveLink({ project, className = 'text-link', label = 'Open Standalone' }) {
  if (!project?.demo?.url) {
    return null;
  }

  return (
    <a
      className={className}
      href={project.demo.url}
      target="_blank"
      rel="noopener noreferrer"
    >
      {label} <span aria-hidden="true">↗</span>
      <span className="visually-hidden"> (opens in a new tab)</span>
    </a>
  );
}

export function MotionPreview({ project, eager = false }) {
  const poster = getMotionPoster(project);
  const alt =
    project?.demo?.posterAlt ??
    `${project?.shortTitle ?? 'Interactive motion study'} preview screenshot.`;
  const caption =
    project?.demo?.posterCaption ??
    `${project?.shortTitle ?? 'Motion study'} / Preview`;

  return (
    <figure className="motion-preview">
      <img
        src={poster.src}
        width={poster.width}
        height={poster.height}
        loading={eager ? 'eager' : 'lazy'}
        decoding="async"
        alt={alt}
      />
      <figcaption className="text-label">{caption}</figcaption>
    </figure>
  );
}

export function CopyEmailButton({ email = startProject.delivery.recipient }) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  };

  return (
    <>
      <button
        type="button"
        className="copy-email-button"
        onClick={handleCopy}
        aria-label={`Copy email address ${email}`}
      >
        <span aria-hidden="true">{copied ? '✓' : '⧉'}</span>
        <span>{copied ? 'Email copied' : 'Copy email'}</span>
      </button>
      <span className="visually-hidden" role="status" aria-live="polite">
        {copied ? `Copied ${email} to clipboard.` : ''}
      </span>
    </>
  );
}

export function MotionContact({ slug }) {
  const recipient = startProject.delivery.recipient;

  return (
    <section
      className="motion-contact section-inverse site-section--loose"
      aria-labelledby="motion-contact-title"
    >
      <div className="container-wide editorial-grid motion-split">
        <div>
          <p className="text-label section-kicker">Work with me</p>
          <h2 id="motion-contact-title">
            Let’s make
            <br />
            the next move.
          </h2>
        </div>
        <div className="motion-copy">
          <p>
            Available for freelance Rive animation, interactive product interfaces, character
            rigging, contract engagements, and select remote roles.
          </p>
          <div className="motion-contact__actions">
            <Link className="btn-primary" to={motionInquiryHref(slug)}>
              {slug ? 'Discuss a similar project' : 'Send a motion enquiry'}{' '}
              <span aria-hidden="true">↗</span>
            </Link>
            <CopyEmailButton email={recipient} />
          </div>
          <a className="motion-email" href={`mailto:${recipient}`}>
            {recipient}
          </a>
        </div>
      </div>
    </section>
  );
}
