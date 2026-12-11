import { useRef, useState } from 'react';
import { assetUrl, navigation, profile } from '../data/portfolio.js';
import useActiveSection from '../hooks/useActiveSection.js';
import Icon from './Icon.jsx';

export default function Navigation({ theme, toggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef(null);
  const activeSection = useActiveSection();

  return (
    <div onKeyDown={(event) => {
      if (event.key === 'Escape' && menuOpen) {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
    }}>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <header className="site-header">
        <a className="brand" href="#overview" onClick={() => setMenuOpen(false)} aria-label="Gabriel Alves, back to overview">
          <span className="brand-name">{profile.name}</span>
        </a>
        <span className="header-label">Personal portfolio</span>
        <div className="header-actions">
          <a className="icon-button header-social" href={profile.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub profile (opens in a new tab)"><Icon name="github" /></a>
          <a className="icon-button header-social" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn profile (opens in a new tab)"><Icon name="linkedin" /></a>
          <a className="resume-link" href={assetUrl('resume.pdf')} target="_blank" rel="noopener noreferrer"><Icon name="file" size={17} /><span className="resume-label-desktop">View résumé</span><span className="resume-label-mobile">Résumé</span><span className="sr-only"> (PDF, opens in a new tab)</span></a>
          <span className="header-divider" aria-hidden="true" />
          <button className="icon-button theme-toggle" type="button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`} title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}>
            <Icon name={theme === 'dark' ? 'sun' : 'moon'} />
          </button>
          <button ref={menuButton} className="icon-button menu-toggle" type="button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-controls="portfolio-navigation" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </header>
      <aside className={`sidebar${menuOpen ? ' is-open' : ''}`} id="portfolio-navigation">
        <nav aria-label="Portfolio sections">
          <p className="nav-label">Sections</p>
          <ul className="nav-list">
            {navigation.map(({ id, label, icon }) => (
              <li key={id}>
                <a href={`#${id}`} className={`nav-item${activeSection === id ? ' is-active' : ''}`} aria-current={activeSection === id ? 'location' : undefined} onClick={() => setMenuOpen(false)}>
                  <Icon name={icon} size={18} /><span>{label}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="sidebar-footer">
          <div className="location"><Icon name="pin" size={15} />{profile.location}</div>
        </div>
      </aside>
    </div>
  );
}
