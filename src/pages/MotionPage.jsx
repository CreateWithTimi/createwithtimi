import { useState } from 'react';
import { publishedMotionProjects } from '../content/motion.js';
import MotionSpecimen from '../components/motion/MotionSpecimen.jsx';
import CapabilityLab from '../components/motion/CapabilityLab.jsx';
import { MotionContact } from '../components/motion/MotionShared.jsx';
import MotionTutorials from '../components/motion/MotionTutorials.jsx';
import '../styles/motion.css';

const MOTION_DISCIPLINES = [
  'Rive',
  'State Machines',
  'View Models',
  'Character Rigging',
  'React Integration',
];

export default function MotionPage() {
  const [activeSpecimen, setActiveSpecimen] = useState(null);

  const [flagshipProject, ...secondaryProjects] = publishedMotionProjects;

  return (
    <>
      <section className="site-section--loose motion-hero" aria-labelledby="motion-title">
        <div className="container-wide editorial-grid motion-split">
          <div>
            <p className="text-label section-kicker">CWT / Motion Lab</p>
            <h1 id="motion-title">
              Motion you can
              <br />
              interact with.
            </h1>
            <ul className="motion-hero__chips" aria-label="Interactive motion focus areas">
              {MOTION_DISCIPLINES.map((item) => (
                <li className="lab-pill" key={item}>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="motion-copy">
            <p className="text-label">Timi / Founder, Create With Timi</p>
            <h2 className="motion-role">
              Rive Animator, Motion Designer &amp; Creative Technologist.
            </h2>
            <p>
              I build interactive product components, expressive rigged characters, and
              data-driven State Machines—combining tactile animation craft with clean React and
              JavaScript integration.
            </p>
            <div className="link-cluster">
              <a className="text-link" href="#selected-motion">
                01 Featured work <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href="#motion-capabilities">
                02 Under the hood <span aria-hidden="true">↓</span>
              </a>
              <a className="text-link" href="#motion-tutorials">
                03 Tutorials <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section
        id="selected-motion"
        className="site-section--loose motion-work"
        aria-labelledby="motion-work-title"
      >
        <div className="container-wide">
          <div className="motion-section-head">
            <div>
              <p className="text-label section-kicker">01 / Featured interactive work</p>
              <h2 id="motion-work-title">
                A small action.
                <br />A visible response.
              </h2>
            </div>
            <p className="motion-note">
              Activate any specimen below to test the live interaction inline—only one stage runs
              at a time to keep browsing calm and responsive.
            </p>
          </div>

          <div className="motion-gallery-stack">
            {flagshipProject ? (
              <MotionSpecimen
                project={flagshipProject}
                isActive={activeSpecimen === flagshipProject.slug}
                onActivate={(slug) => setActiveSpecimen(slug)}
                onDeactivate={() => setActiveSpecimen(null)}
                eager
              />
            ) : null}

            {secondaryProjects.length > 0 ? (
              <div
                className={`motion-gallery-secondary${
                  secondaryProjects.length === 1 ? ' motion-gallery-secondary--single' : ''
                }`}
              >
                {secondaryProjects.map((project) => (
                  <MotionSpecimen
                    key={project.slug}
                    project={project}
                    isActive={activeSpecimen === project.slug}
                    onActivate={(slug) => setActiveSpecimen(slug)}
                    onDeactivate={() => setActiveSpecimen(null)}
                  />
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>

      <CapabilityLab />

      <MotionTutorials />

      <MotionContact />
    </>
  );
}
