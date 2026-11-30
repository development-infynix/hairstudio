import { Link } from 'react-router-dom';
import './NotFound.css';

function NotFound() {
  return (
    <section className="not-found">
      <div className="not-found-content">
        <span className="not-found-code" aria-hidden="true">404</span>
        <p className="not-found-eyebrow">A little off track?</p>
        <h1>We can’t find that page</h1>
        <p className="not-found-message">
          The page you’re looking for may have moved or no longer exists.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to home
        </Link>
      </div>
    </section>
  );
}

export default NotFound;
