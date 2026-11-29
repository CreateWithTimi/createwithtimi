import { Link } from 'react-router-dom';

export default function NotFoundPage() {
  return (
    <section className="placeholder-page" aria-labelledby="not-found-title">
      <div className="container-wide editorial-grid placeholder-page__inner">
        <div className="placeholder-page__content">
          <p className="placeholder-page__eyebrow text-label">404</p>
          <h1 id="not-found-title">Page not found</h1>
          <p>That route does not exist on CreateWithTimi. Head back home or explore Motion Lab.</p>
          <div className="link-cluster">
            <Link className="text-link" to="/">
              Return home <span aria-hidden="true">→</span>
            </Link>
            <Link className="text-link" to="/motion">
              Explore Motion Lab <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
