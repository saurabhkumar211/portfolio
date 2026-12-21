import { Link, useLocation } from 'react-router-dom';
import { profile } from '../profile';

const links = [
  ['/#programming', 'Languages'],
  ['/#writeups', 'Write-ups'],
  ['/#experience', 'Timeline'],
  ['/experience', 'Experience'],
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/contact', 'Contact'],
];

export default function Navbar() {
  const { pathname, hash } = useLocation();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <span className="monogram" aria-hidden="true">SK</span>
          {profile.name}
        </Link>
        <nav className="primary-nav" aria-label="Main navigation">
          {links.map(([path, label]) => (
            <Link key={path} to={path} aria-current={path === pathname + hash ? 'page' : undefined}>{label}</Link>
          ))}
        </nav>
        <a className="button button-secondary header-resume" href={profile.resume} download>
          Résumé <span aria-hidden="true">↓</span>
        </a>
      </div>
    </header>
  );
}
