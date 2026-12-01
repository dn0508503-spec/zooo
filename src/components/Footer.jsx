import React from 'react';
import { Link } from 'react-router-dom';

function Footer({ t }) {
  return (
    <footer style={styles.footer}>
      <div style={styles.container}>
        <div style={styles.top}>
          <div>
            <div style={styles.brand}>🐾 {t.brand}</div>
            <p style={styles.address}>📍 {t.address}</p>
          </div>

          <div style={styles.links}>
            <Link to="/" style={styles.link}>{t.navHome}</Link>
            <Link to="/animals" style={styles.link}>{t.navAnimals}</Link>
            <Link to="/shop" style={styles.link}>{t.navShop}</Link>
            <Link to="/guide" style={styles.link}>{t.navGuide}</Link>
            <Link to="/about" style={styles.link}>{t.navAbout}</Link>
          </div>
        </div>

        <div style={styles.bottom}>
          <span>© 2026 {t.brand} — {t.footerText}</span>
          <span style={{ color: '#e8b954', fontWeight: '700' }}>MADE BY DILDORA</span>
        </div>
      </div>
    </footer>
  );
}

const styles = {
  footer: {
    backgroundColor: '#101411',
    borderTop: '1px solid #263129',
    padding: '32px 20px 24px',
    marginTop: 'auto',
  },
  container: {
    maxWidth: '1240px',
    margin: '0 auto',
  },
  top: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '20px',
    paddingBottom: '22px',
    borderBottom: '1px solid #222c24',
  },
  brand: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#e8b954',
    marginBottom: '6px',
  },
  address: {
    fontSize: '14px',
    color: '#9aa69c',
  },
  links: {
    display: 'flex',
    gap: '18px',
    flexWrap: 'wrap',
  },
  link: {
    color: '#cbd4cd',
    fontSize: '14px',
    fontWeight: '600',
  },
  bottom: {
    paddingTop: '18px',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: '12px',
    fontSize: '13px',
    color: '#88948b',
  },
};

export default Footer;