import React from 'react';
import { NavLink } from 'react-router-dom';

function Header({ lang, setLang, t, cartCount, openCart }) {
  const linkStyle = ({ isActive }) => ({
    padding: '8px 14px',
    borderRadius: '10px',
    fontWeight: '600',
    fontSize: '14px',
    transition: 'all 0.25s ease',
    backgroundColor: isActive ? '#263329' : 'transparent',
    color: isActive ? '#e8b954' : '#d5dbd6',
    border: isActive ? '1px solid #3f5444' : '1px solid transparent',
  });

  return (
    <header style={styles.header}>
      <div style={styles.container}>
        <NavLink to="/" style={styles.logo}>
          <span style={styles.logoIcon}>🐾</span>
          <span style={styles.logoText}>{t.brand}</span>
        </NavLink>

        <nav style={styles.nav}>
          <NavLink to="/" style={linkStyle}>{t.navHome}</NavLink>
          <NavLink to="/animals" style={linkStyle}>{t.navAnimals}</NavLink>
          <NavLink to="/shop" style={linkStyle}>{t.navShop}</NavLink>
          <NavLink to="/guide" style={linkStyle}>{t.navGuide}</NavLink>
          <NavLink to="/about" style={linkStyle}>{t.navAbout}</NavLink>
        </nav>

        <div style={styles.controls}>
          <div style={styles.langGroup}>
            {['uz', 'ru', 'en'].map((code) => (
              <button
                key={code}
                onClick={() => setLang(code)}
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

          <button onClick={openCart} style={styles.cartBtn}>
            <span>🛒</span>
            <span style={styles.badge}>{cartCount}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

const styles = {
  header: {
    position: 'sticky',
    top: 0,
    zIndex: 900,
    backgroundColor: 'rgba(20, 24, 21, 0.94)',
    backdropFilter: 'blur(10px)',
    borderBottom: '1px solid #2a362d',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '14px 20px',
    display: 'flex',
    flexWrap: 'wrap',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '14px',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
  },
  logoIcon: {
    fontSize: '26px',
  },
  logoText: {
    fontSize: '21px',
    fontWeight: '800',
    letterSpacing: '1px',
    color: '#e8b954',
  },
  nav: {
    display: 'flex',
    alignItems: 'center',
    gap: '6px',
    flexWrap: 'wrap',
  },
  controls: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  langGroup: {
    display: 'flex',
    backgroundColor: '#1c241e',
    padding: '4px',
    borderRadius: '10px',
    border: '1px solid #2f3e33',
    gap: '4px',
  },
  langBtn: {
    border: 'none',
    padding: '5px 10px',
    borderRadius: '7px',
    fontSize: '12px',
    fontWeight: '700',
    transition: '0.2s',
  },
  cartBtn: {
    display: 'flex',
    alignItems: 'center',
    gap: '8px',
    backgroundColor: '#232e26',
    border: '1px solid #3c4f41',
    color: '#f4f1ea',
    padding: '7px 14px',
    borderRadius: '10px',
    fontSize: '15px',
    fontWeight: '600',
  },
  badge: {
    backgroundColor: '#4fd1a5',
    color: '#102119',
    borderRadius: '999px',
    padding: '1px 8px',
    fontSize: '12px',
    fontWeight: '800',
  },
};

export default Header;