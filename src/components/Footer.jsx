import { Link } from 'react-router-dom';
import { profile } from '../profile';

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <Link className="footer-name" to="/">{profile.name}</Link>
        <nav aria-label="Footer navigation">
          <Link to="/skills">Skills</Link>
          <Link to="/certifications">Certifications</Link>
          <a href={profile.github}>GitHub</a>
          <a href={profile.linkedin}>LinkedIn</a>
        </nav>
      </div>
    </footer>
  );
}
