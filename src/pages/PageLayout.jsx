import { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { GalaxyBackground } from '../components/SolarSystem';
import { profile } from '../profile';

const pageTitles = {
  '/about': 'About',
  '/experience': 'Experience',
  '/projects': 'Projects',
  '/skills': 'Skills',
  '/certifications': 'Certifications',
  '/contact': 'Contact',
};

export default function PageLayout() {
  const { pathname, hash, key } = useLocation();
  const pageTitle = pageTitles[pathname.replace(/\/$/, '')];

  useEffect(() => {
    document.title = pageTitle
      ? `${pageTitle} | ${profile.name}`
      : `${profile.name} | Cybersecurity Portfolio`;
  }, [pageTitle]);

  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView();
    } else {
      window.scrollTo(0, 0);
    }
  }, [pathname, hash, key]);

  return (
    <>
      <div aria-hidden="true"><GalaxyBackground /></div>
      <div className="site-content">
        <a className="skip-link" href="#main-content">Skip to content</a>
        <Navbar />
        <main id="main-content" className="container main-content" tabIndex={-1}>
          <Outlet />
        </main>
        <Footer />
      </div>
    </>
  );
}
