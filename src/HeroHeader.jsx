import React, { useState, useRef, useEffect } from 'react';
import './HeroHeader.css';
import logoImg from './assets/images/logo.png';
import homeImg from './assets/images/home.png';

// SVG icons for Instagram, Facebook (white)
const InstagramIcon = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const FacebookIcon = () => (
  <svg width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><path d="M18 2h-3a4 4 0 0 0-4 4v3H7v4h4v8h4v-8h3l1-4h-4V6a1 1 0 0 1 1-1h3z"/></svg>
);

const HamburgerIcon = () => (
  <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
);

const CloseIcon = () => (
  <svg width="32" height="32" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
);

const MENU_ITEMS = [
  { label: 'الصفحة الرئيسية', href: '#home', id: 'home' },
  { label: 'خدماتنا', href: '#services', id: 'services' },
  { label: 'السيارات', href: '#cars', id: 'cars' },
  { label: 'ليش تختار رحال؟', href: '#why', id: 'why' },
  { label: 'مناطق الخدمة', href: '#areas', id: 'areas' },
  { label: 'تواصل معنا', href: '#contact', id: 'contact' },
];

const HeroHeader = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('home');
  const menuRef = useRef(null);

  // Close menu on outside click
  useEffect(() => {
    if (!menuOpen) return;
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, [menuOpen]);

  // Prevent background scroll when menu is open
  useEffect(() => {
    if (menuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [menuOpen]);

  // Handle link click: set active and close menu
  const handleMenuClick = (id) => {
    setActiveId(id);
    setMenuOpen(false);
  };

  return (
    <header className="hero-header">
      <div className="hero-bg">
        <div className="hero-overlay" />
        <nav className="navbar">
          <div className="navbar-section navbar-left">
            <button
              className="icon-btn"
              aria-label="القائمة"
              aria-controls="mobile-menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen(true)}
            >
              <HamburgerIcon />
            </button>
          </div>
          <div className="navbar-section navbar-center">
            <img src={logoImg} alt="Logo" className="navbar-logo" />
          </div>
          <div className="navbar-section navbar-right">
          </div>
        </nav>

        {/* Mobile Hamburger Menu */}
        <aside
          ref={menuRef}
          id="mobile-menu"
          className={`mobile-menu${menuOpen ? ' open' : ''}`}
          aria-hidden={!menuOpen}
          tabIndex={-1}
          dir="rtl"
        >
          <button
            className="close-btn"
            aria-label="إغلاق القائمة"
            onClick={() => setMenuOpen(false)}
            tabIndex={menuOpen ? 0 : -1}
          >
            <CloseIcon />
          </button>
          <ul className="mobile-menu-list">
            {MENU_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className={`mobile-menu-link${activeId === item.id ? ' active' : ''}`}
                  onClick={() => handleMenuClick(item.id)}
                  tabIndex={menuOpen ? 0 : -1}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
        {menuOpen && <div className="menu-backdrop" onClick={() => setMenuOpen(false)} aria-hidden="true"></div>}

        <section className="hero-section">
          <div className="hero-content">
            <div className="hero-image">
              <img src={homeImg} alt="Rihal Transportation" />
            </div>
            <div className="hero-text">
              <h1>تجربة نقل راقية بسيارات عائلية حديثة</h1>
              <p>نوفّر لك خدمات نقل موثوقة بسيارات عائلية حديثة وسائقين محترفين، لرحلة مريحة وآمنة في كل وقت.</p>
              <a href="#contact" className="cta-button" aria-label="احجز رحلتك الآن">احجز رحلتك الآن</a>
            </div>
          </div>
        </section>
      </div>
    </header>
  );
};

export default HeroHeader;
