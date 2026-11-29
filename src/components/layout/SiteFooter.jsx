import { Link } from 'react-router-dom';
import { siteNavigation, siteSocialLinks } from '../../content/site.js';
import { startProject } from '../../content/startProject.js';
import { CopyEmailButton } from '../motion/MotionShared.jsx';

export default function SiteFooter() {
  const year = new Date().getFullYear();
  const recipient = startProject.delivery.recipient;

  return (
    <footer className="site-footer section-inverse">
      <div className="container-wide editorial-grid site-footer__inner">
        <div className="site-footer__identity">
          <Link className="wordmark-full site-footer__name" to="/">
            CREATEWITHTIMI
          </Link>
          <p>
            Rive animation, interactive motion design, and creative-technology worlds by Timi.
          </p>
        </div>

        <nav className="site-footer__nav" aria-label="Footer navigation">
          <p className="site-footer__heading text-label">Explore</p>
          {siteNavigation.map((item) => (
            <Link key={item.href} to={item.href} className="site-footer__link">
              <span>{item.label}</span>
              {item.href === '/start-a-project' ? (
                <span className="site-footer__arrow" aria-hidden="true">
                  ↗
                </span>
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="site-footer__channels">
          <div className="site-footer__group">
            <p className="site-footer__heading text-label" id="footer-socials-heading">
              Social
            </p>
            <ul className="site-footer__socials" aria-labelledby="footer-socials-heading">
              {siteSocialLinks.map((social) => (
                <li key={social.href}>
                  <a
                    className="site-footer__link"
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.ariaLabel}
                  >
                    <span>{social.label}</span>
                    <span className="site-footer__arrow" aria-hidden="true">
                      ↗
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="site-footer__group">
            <p className="site-footer__heading text-label" id="footer-contact-heading">
              Direct
            </p>
            <div className="site-footer__contact" aria-labelledby="footer-contact-heading">
              <a
                className="site-footer__link site-footer__email"
                href={`mailto:${recipient}`}
                aria-label={`Email CreateWithTimi at ${recipient}`}
              >
                <span>{recipient}</span>
              </a>
              <CopyEmailButton email={recipient} />
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <p className="text-label">© CWT Studio {year}</p>
          <p className="text-label">Living Editorial Lab</p>
        </div>
      </div>
    </footer>
  );
}
