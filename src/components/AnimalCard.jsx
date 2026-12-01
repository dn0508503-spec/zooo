import React, { useState } from 'react';

function AnimalCard({ item, lang, t, onAdd }) {
  const [hovered, setHovered] = useState(false);
  const info = item[lang];

  return (
    <div
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...styles.card,
        transform: hovered ? 'translateY(-6px)' : 'translateY(0)',
        borderColor: hovered ? (item.isZoo ? '#4fd1a5' : '#e8b954') : '#2c382f',
      }}
    >
      <div style={styles.imgBox}>
        <img src={item.image} alt={info.name} style={styles.image} />
        <span
          style={{
            ...styles.tag,
            backgroundColor: item.isZoo ? '#4fd1a5' : '#e8b954',
            color: '#141815',
          }}
        >
          {info.tag}
        </span>

        {item.isZoo && (
          <span style={styles.distanceBadge}>
            📍 {item.distance}
          </span>
        )}
      </div>

      <div style={styles.body}>
        <h3 style={styles.title}>{info.name}</h3>
        <p style={styles.desc}>{info.desc}</p>

        {item.isZoo && (
          <div style={styles.zooMeta}>
            <div style={styles.metaRow}>
              <span style={styles.metaLabel}>🕒 {t.workHours}</span>
              <span style={styles.metaValue}>{item.hours}</span>
            </div>
            <div style={styles.metaRow}>
              <span style={styles.metaLabel}>🎟 {t.adultTicket} / {t.childTicket}</span>
              <span style={styles.metaValue}>{item.priceText}</span>
            </div>
          </div>
        )}

        <div style={styles.footer}>
          <div>
            <span style={styles.priceLabel}>
              {item.isZoo ? `${t.adultTicket}` : ''}
            </span>
            <div style={styles.price}>
              {item.isZoo ? `$${item.priceNum}` : item.priceText}
            </div>
          </div>

          <button
            onClick={() => onAdd(item)}
            style={{
              ...styles.btn,
              backgroundColor: item.isZoo ? '#4fd1a5' : '#e8b954',
            }}
          >
            {item.isZoo ? `🎟 ${t.bookTicket}` : `+ ${t.buyBtn}`}
          </button>
        </div>
      </div>
    </div>
  );
}

const styles = {
  card: {
    backgroundColor: '#1b221d',
    borderRadius: '18px',
    border: '1px solid #2c382f',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
    transition: 'all 0.28s ease',
    boxShadow: '0 10px 24px rgba(0, 0, 0, 0.25)',
  },
  imgBox: {
    position: 'relative',
    height: '205px',
    overflow: 'hidden',
    backgroundColor: '#121613',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  tag: {
    position: 'absolute',
    top: '12px',
    left: '12px',
    padding: '5px 11px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: '800',
  },
  distanceBadge: {
    position: 'absolute',
    bottom: '12px',
    right: '12px',
    backgroundColor: 'rgba(20, 24, 21, 0.88)',
    color: '#4fd1a5',
    border: '1px solid #3c5446',
    padding: '4px 10px',
    borderRadius: '8px',
    fontSize: '12px',
    fontWeight: '700',
  },
  body: {
    padding: '18px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  title: {
    fontSize: '17px',
    fontWeight: '700',
    color: '#f4f1ea',
    marginBottom: '8px',
    lineHeight: '1.35',
  },
  desc: {
    fontSize: '13.5px',
    color: '#aeb9b0',
    lineHeight: '1.5',
    marginBottom: '14px',
    flex: 1,
  },
  zooMeta: {
    backgroundColor: '#141916',
    border: '1px solid #2a362d',
    borderRadius: '10px',
    padding: '10px 12px',
    marginBottom: '14px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  metaRow: {
    display: 'flex',
    justifyContent: 'space-between',
    fontSize: '12.5px',
  },
  metaLabel: {
    color: '#95a398',
  },
  metaValue: {
    color: '#f4f1ea',
    fontWeight: '600',
  },
  footer: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: '12px',
    borderTop: '1px solid #28332b',
    gap: '10px',
  },
  priceLabel: {
    display: 'block',
    fontSize: '11px',
    color: '#95a398',
  },
  price: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#e8b954',
  },
  btn: {
    border: 'none',
    color: '#141815',
    fontWeight: '700',
    fontSize: '13.5px',
    padding: '10px 15px',
    borderRadius: '11px',
    transition: 'opacity 0.2s',
  },
};

export default AnimalCard;