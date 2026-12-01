import React from 'react';
import { Link } from 'react-router-dom';
import AnimalCard from '../components/AnimalCard';

function Home({ lang, t, items, onAdd }) {
  const nearestZoos = items.filter((item) => item.isZoo);
  const featuredAnimals = items.filter((item) => !item.isZoo).slice(0, 6);

  return (
    <div style={styles.page}>
      {/* Hero Banner */}
      <section style={styles.hero}>
        <div style={styles.heroContent}>
          <span style={styles.badge}>🌿 {t.heroBadge}</span>
          <h1 style={styles.heroTitle}>{t.heroTitle}</h1>
          <p style={styles.heroSub}>{t.heroSub}</p>

          <div style={styles.heroBtns}>
            <Link to="/animals" style={styles.primaryBtn}>
              🐾 {t.exploreAnimals}
            </Link>
            <a href="#nearest-zoos" style={styles.secondaryBtn}>
              📍 {t.exploreZoos}
            </a>
          </div>
        </div>

        <div style={styles.heroCard}>
          <img
            src="https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=900&q=80"
            alt="Zoo World"
            style={styles.heroImg}
          />
          <div style={styles.heroFloat}>
            <div style={{ color: '#e8b954', fontWeight: '800', fontSize: '15px' }}>
              🎟 {t.zoosSectionTitle}
            </div>
            <div style={{ color: '#cbd4cd', fontSize: '13px', marginTop: '4px' }}>
              $2 – $10 • 09:00 – 20:00
            </div>
          </div>
        </div>
      </section>

      {/* Ближайшие зоопарки и стоимость посещения */}
      <section id="nearest-zoos" style={styles.section}>
        <div style={styles.sectionHeader}>
          <div>
            <h2 style={styles.sectionTitle}>🦁 {t.zoosSectionTitle}</h2>
            <p style={styles.sectionSub}>{t.zoosSectionSub}</p>
          </div>
          <Link to="/animals?tab=zoos" style={styles.seeAllLink}>
            {t.filterZoos} →
          </Link>
        </div>

        <div style={styles.grid}>
          {nearestZoos.map((zoo) => (
            <AnimalCard
              key={zoo.id}
              item={zoo}
              lang={lang}
              t={t}
              onAdd={onAdd}
            />
          ))}
        </div>
      </section>

      {/* Популярные животные и стоимость */}
      <section style={styles.section}>
        <div style={styles.sectionHeader}>
          <div>
            <h2 style={styles.sectionTitle}>🦜 {t.featuredTitle}</h2>
          </div>
          <Link to="/animals" style={styles.seeAllLink}>
            {t.filterAll} ({items.length}) →
          </Link>
        </div>

        <div style={styles.grid}>
          {featuredAnimals.map((animal) => (
            <AnimalCard
              key={animal.id}
              item={animal}
              lang={lang}
              t={t}
              onAdd={onAdd}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    gap: '48px',
  },
  hero: {
    backgroundColor: '#1b221d',
    border: '1px solid #2e3b31',
    borderRadius: '24px',
    padding: '36px',
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
    alignItems: 'center',
    gap: '32px',
    boxShadow: '0 16px 36px rgba(0, 0, 0, 0.3)',
  },
  heroContent: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'flex-start',
    gap: '18px',
  },
  badge: {
    backgroundColor: '#253128',
    color: '#4fd1a5',
    border: '1px solid #394d3e',
    padding: '6px 14px',
    borderRadius: '999px',
    fontSize: '13px',
    fontWeight: '700',
  },
  heroTitle: {
    fontSize: 'clamp(26px, 4vw, 38px)',
    lineHeight: '1.2',
    fontWeight: '800',
    color: '#f4f1ea',
  },
  heroSub: {
    fontSize: '15.5px',
    lineHeight: '1.6',
    color: '#b3beb5',
  },
  heroBtns: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '12px',
    marginTop: '6px',
  },
  primaryBtn: {
    backgroundColor: '#e8b954',
    color: '#141815',
    padding: '13px 22px',
    borderRadius: '12px',
    fontWeight: '800',
    fontSize: '14.5px',
  },
  secondaryBtn: {
    backgroundColor: '#242f27',
    color: '#4fd1a5',
    border: '1px solid #3c5243',
    padding: '13px 22px',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '14.5px',
  },
  heroCard: {
    position: 'relative',
    borderRadius: '18px',
    overflow: 'hidden',
    border: '1px solid #344438',
    height: '300px',
  },
  heroImg: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  heroFloat: {
    position: 'absolute',
    bottom: '14px',
    left: '14px',
    right: '14px',
    backgroundColor: 'rgba(20, 24, 21, 0.9)',
    backdropFilter: 'blur(8px)',
    border: '1px solid #36473b',
    borderRadius: '14px',
    padding: '12px 16px',
  },
  section: {
    display: 'flex',
    flexDirection: 'column',
    gap: '22px',
  },
  sectionHeader: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'flex-end',
    gap: '12px',
  },
  sectionTitle: {
    fontSize: '25px',
    fontWeight: '800',
    color: '#f4f1ea',
  },
  sectionSub: {
    color: '#9ca89e',
    fontSize: '14.5px',
    marginTop: '6px',
  },
  seeAllLink: {
    color: '#e8b954',
    fontWeight: '700',
    fontSize: '14.5px',
    padding: '8px 14px',
    borderRadius: '10px',
    backgroundColor: '#1c241e',
    border: '1px solid #2e3b31',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(275px, 1fr))',
    gap: '22px',
  },
};

export default Home;