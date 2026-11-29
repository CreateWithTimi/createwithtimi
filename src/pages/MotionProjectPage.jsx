import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { getMotionProject, publishedMotionProjects } from '../content/motion.js';
import MotionSpecimen from '../components/motion/MotionSpecimen.jsx';
import { LiveLink, MotionContact } from '../components/motion/MotionShared.jsx';
import NotFoundPage from './NotFoundPage.jsx';
import '../styles/motion.css';

export default function MotionProjectPage() {
  const { slug } = useParams();
  const project = getMotionProject(slug);
  const [isPreviewActive, setIsPreviewActive] = useState(false);

  if (!project) {
    return <NotFoundPage />;
  }

  const nextProject = publishedMotionProjects.find((item) => item.slug !== project.slug) ?? null;

  return (
    <article
      className="motion-detail"
      style={{ '--story-world-accent': project.accent ?? 'var(--color-ink)' }}
    >
      <section
        className="site-section--loose motion-detail-hero"
        aria-labelledby="motion-project-title"
      >
        <div className="container-wide">
          <Link className="text-link" to="/motion" style={{ marginBlockStart: 0 }}>
            ← Back to Motion Lab
          </Link>
          <p className="text-label section-kicker">
            {project.index} / {project.classification}
          </p>
          <h1 id="motion-project-title">
            {project.shortTitle}
            <span>{project.subtitle}</span>
          </h1>
          <div className="motion-copy motion-intro">
            <p className="text-body-lg">{project.description}</p>
            <div className="link-cluster">
              <LiveLink project={project} className="btn-primary" label="Open Live Experience" />
              <a className="text-link" href="#implementation">
                Jump to technical architecture <span aria-hidden="true">↓</span>
              </a>
            </div>
            <p className="motion-note">{project.demo.previewNote}</p>
          </div>

          <MotionSpecimen
            project={project}
            isActive={isPreviewActive}
            onActivate={() => setIsPreviewActive(true)}
            onDeactivate={() => setIsPreviewActive(false)}
            showFooter={false}
            eager
          />
        </div>
      </section>

      <section className="site-section" aria-labelledby="overview-title">
        <div className="container-wide editorial-grid motion-split">
          <div>
            <p className="text-label section-kicker">{project.overview.eyebrow}</p>
            <h2 id="overview-title">
              {project.overview.heading.map((line, index) => (
                <span key={line} style={{ display: 'block' }}>
                  {line}
                  {index < project.overview.heading.length - 1 ? null : ''}
                </span>
              ))}
            </h2>
          </div>
          <div className="motion-copy">
            {project.overview.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section--loose" aria-labelledby="walkthrough-title">
        <div className="container-wide">
          <p className="text-label section-kicker">02 / Try the interaction</p>
          <h2 id="walkthrough-title">{project.walkthroughHeading}</h2>
          <ol className="motion-steps">
            {project.walkthrough.map((step, index) => (
              <li key={step.title}>
                <p className="text-label">0{index + 1}</p>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </li>
            ))}
          </ol>
          <LiveLink project={project} label="Try Live Experience" />
        </div>
      </section>

      <section
        id="implementation"
        className="site-section--loose motion-lab"
        aria-labelledby="implementation-title"
      >
        <div className="container-wide">
          <p className="text-label section-kicker">03 / Technical architecture</p>
          <h2 id="implementation-title">
            {project.implementationHeading.map((line) => (
              <span key={line} style={{ display: 'block' }}>
                {line}
              </span>
            ))}
          </h2>

          <div className="motion-rows">
            {project.components.map((component, index) => (
              <article className="motion-row" key={component.title}>
                <p className="text-label">0{index + 1}</p>
                <h3>{component.title}</h3>
                <p>{component.body}</p>
              </article>
            ))}
          </div>

          <div className="editorial-grid motion-split motion-responsibilities">
            <div>
              <h3>{project.responsibilities.rive.title}</h3>
              {project.responsibilities.rive.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <div>
              <h3>{project.responsibilities.code.title}</h3>
              {project.responsibilities.code.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>

          {project.viewModelContract?.length ? (
            <div className="vm-contract" aria-label="View Model and state coordination contract">
              <div className="vm-contract__head">
                <span className="text-label">State Machine &amp; View Model Contract</span>
                <span className="lab-telemetry">
                  instances: <strong>{project.components.length}</strong>
                </span>
              </div>
              <table>
                <thead>
                  <tr>
                    <th scope="col">Signal / Property</th>
                    <th scope="col">Rive Owner</th>
                    <th scope="col">Driven By</th>
                    <th scope="col">Visual Response</th>
                  </tr>
                </thead>
                <tbody>
                  {project.viewModelContract.map((row) => (
                    <tr key={row.property}>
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
          ) : null}
        </div>
      </section>

      <section className="site-section--loose" aria-labelledby="considerations-title">
        <div className="container-wide editorial-grid motion-split">
          <div>
            <p className="text-label section-kicker">04 / Responsive &amp; accessible interaction</p>
            <h2 id="considerations-title">
              {project.accessibility.heading.map((line) => (
                <span key={line} style={{ display: 'block' }}>
                  {line}
                </span>
              ))}
            </h2>
          </div>
          <div className="motion-copy">
            {project.accessibility.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </section>

      <section className="site-section motion-lab" aria-labelledby="contribution-title">
        <div className="container-wide editorial-grid motion-split">
          <div>
            <p className="text-label section-kicker">05 / Contribution &amp; scope</p>
            <h2 id="contribution-title">
              Built as a study.
              <br />
              Shared to learn.
            </h2>
          </div>
          <div className="motion-copy">
            <h3>
              {project.creator.name} / {project.creator.role}
            </h3>
            <p>{project.creator.contribution}</p>
            <h3>Scope &amp; Limitations</h3>
            {project.limitations.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {nextProject ? (
              <Link className="text-link" to={`/motion/${nextProject.slug}`}>
                Next study: {nextProject.shortTitle} <span aria-hidden="true">→</span>
              </Link>
            ) : null}
          </div>
        </div>
      </section>

      <MotionContact slug={project.slug} />
    </article>
  );
}
