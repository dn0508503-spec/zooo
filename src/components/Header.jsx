import React, { useState, useEffect } from 'react';
import { NavLink, useLocation } from 'react-router-dom';

function Header({ lang, setLang, t, cartCount, openCart }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
  }, [location.pathname]);

  const linkStyle = ({ isActive }) => ({
    padding: '9px 14px',
    borderRadius: '10px',
    fontWeight: '600',
    fontSize: '14px',
    transition: 'all 0.25s ease',
    backgroundColor: isActive ? '#263329' : 'transparent',
    color: isActive ? '#e8b954' : '#d5dbd6',
    border: isActive ? '1px solid #3f5444' : '1px solid transparent',
    display: 'block',
  });

  return (
    <header style={styles.header}>
      <style>{`
        .desktop-nav {
          display: flex;
          align-items: center;
          gap: 6px;
        }
        .mobile-burger-btn {
          display: none;
        }
        .mobile-drawer-menu {
          display: none;
        }
        @media (max-width: 920px) {
          .desktop-nav {
            display: none !important;
          }
          .mobile-burger-btn {
            display: flex !important;
            align-items: center;
            justify-content: center;
          }
          .mobile-drawer-menu {
            display: flex !important;
            flex-direction: column;
            gap: 8px;
            padding: 14px 16px 18px;
            background-color: #18201a;
            border-top: 1px solid #2a362d;
            animation: slideDownMenu 0.25s ease forwards;
          }
        }
        @media (max-width: 480px) {
          .header-logo-text {
            font-size: 17px !important;
          }
          .header-lang-btn {
            padding: 4px 7px !important;
            font-size: 11px !important;
          }
          .header-cart-btn {
            padding: 6px 10px !important;
            font-size: 13px !important;
          }
        }
        @keyframes slideDownMenu {
          from { opacity: 0; transform: translateY(-8px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={styles.container}>
        <NavLink to="/" style={styles.logo}>
          <span style={styles.logoIcon}>🐾</span>
          <span className="header-logo-text" style={styles.logoText}>{t.brand}</span>
        </NavLink>

        {/* Навигация для ПК */}
        <nav className="desktop-nav">
          <NavLink to="/" style={linkStyle}>{t.navHome}</NavLink>
          <NavLink to="/animals" style={linkStyle}>{t.navAnimals}</NavLink>
          <NavLink to="/shop" style={linkStyle}>{t.navShop}</NavLink>
          <NavLink to="/guide" style={linkStyle}>{t.navGuide}</NavLink>
          <NavLink to="/about" style={linkStyle}>{t.navAbout}</NavLink>
        </nav>

        <div style={styles.controls}>
          {/* Переключатель 3 языков */}
          <div style={styles.langGroup}>
            {['uz', 'ru', 'en'].map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
                className="header-lang-btn"
                style={{
                  ...styles.langBtn,
                  backgroundColor: lang === code ? '#e8b954' : 'transparent',
                  color: lang === code ? '#141815' : '#b7c2b9',
                }}
              >
                {code.toUpperCase()}
              </button>
            ))}
          </div>

          {/* Корзина */}
          <button onClick={openCart} className="header-cart-btn" style={styles.cartBtn}>
            <span>🛒</span>
            <span style={styles.badge}>{cartCount}</span>
          </button>

          {/* Кнопка меню для телефона */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="mobile-burger-btn"
            style={styles.burgerBtn}
            aria-label="Menu"
          >
            {menuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Выпадающее меню для телефона */}
      {menuOpen && (
        <nav className="mobile-drawer-menu">
          <NavLink to="/" style={linkStyle}>{t.navHome}</NavLink>
          <NavLink to="/animals" style={linkStyle}>{t.navAnimals}</NavLink>
          <NavLink to="/shop" style={linkStyle}>{t.navShop}</NavLink>
          <NavLink to="/guide" style={linkStyle}>{t.navGuide}</NavLink>
          <NavLink to="/about" style={linkStyle}>{t.navAbout}</NavLink>
        </nav>
      )}
    </header>
  );
}

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 900,
    backgroundColor: 'rgba(20, 24, 21, 0.96)',
    backdropFilter: 'blur(12px)',
    borderBottom: '1px solid #2a362d',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '12px 16px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '10px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    flexShrink: 0,
  },
  logoIcon: {
    fontSize: '23px',
  },
  logoText: {
    fontSize: '20px',
    fontWeight: '800',
    letterSpacing: '0.8px',
    color: '#e8b954',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
  },
  langGroup: {
    display: 'flex',
    backgroundColor: '#1c241e',
    padding: '3px',
    borderRadius: '9px',
    border: '1px solid #2f3e33',
    gap: '2px',
  },
  langBtn: {
    border: 'none',
    padding: '5px 9px',
    borderRadius: '7px',
    fontSize: '12px',
    fontWeight: '700',
    transition: '0.2s',
  },
  cartBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    backgroundColor: '#232e26',
    border: '1px solid #3c4f41',
    color: '#f4f1ea',
    padding: '7px 12px',
    borderRadius: '10px',
    fontSize: '14px',
    fontWeight: '600',
  },
  badge: {
    backgroundColor: '#4fd1a5',
    color: '#102119',
    borderRadius: '999px',
    padding: '1px 7px',
    fontSize: '11.5px',
    fontWeight: '800',
  },
  burgerBtn: {
    backgroundColor: '#232e26',
    border: '1px solid #3c4f41',
    color: '#e8b954',
    width: '36px',
    height: '36px',
    borderRadius: '10px',
    fontSize: '18px',
    fontWeight: '700',
  },
};

export default Header;