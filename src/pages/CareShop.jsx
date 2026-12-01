import React, { useState } from 'react';

const shopProducts = [
  {
    id: 101,
    category: 'food',
    priceNum: 28,
    priceText: '$28',
    badge: 'HIT',
    image: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Royal Canin Premium mushuklar ozuqasi (2 kg)', desc: 'Vitaminlarga boy muvozanatli quruq ozuqa, junni yaltiratadi.' },
    ru: { name: 'Корм Royal Canin Premium для кошек (2 кг)', desc: 'Сбалансированный сухой корм с витаминами для блестящей шерсти.' },
    en: { name: 'Royal Canin Premium Cat Food (2 kg)', desc: 'Balanced vitamin-rich dry food for healthy coat and digestion.' }
  },
  {
    id: 102,
    category: 'houses',
    priceNum: 55,
    priceText: '$55',
    badge: 'NEW',
    image: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Ko‘p qavatli tirnoqcharx va uy majmuasi', desc: 'Mushuklar o‘ynashi va dam olishi uchun yumshoq plyushli uy.' },
    ru: { name: 'Игровой домик-когтеточка для кошек', desc: 'Мягкий многоуровневый комплекс для отдыха и активных игр.' },
    en: { name: 'Multi-Level Cat Tree & Condo', desc: 'Plush scratching tower and cozy hideout for active indoor cats.' }
  },
  {
    id: 103,
    category: 'aquarium',
    priceNum: 90,
    priceText: '$90',
    badge: 'LED',
    image: 'https://images.unsplash.com/photo-1520302519878-3fba118457f1?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'LED yoritgichli panoramali akvarium (40 L)', desc: 'Jim ishlovchi filtr va tungi ko‘k chiroqli zamonaviy akvarium.' },
    ru: { name: 'Панорамный аквариум с LED-подсветкой (40 л)', desc: 'Бесшумный фильтр и красивая ночная подсветка для рыбок.' },
    en: { name: 'Panoramic LED Aquarium Kit (40 L)', desc: 'Whisper-quiet filtration system with soothing blue night lighting.' }
  },
  {
    id: 104,
    category: 'toys',
    priceNum: 19,
    priceText: '$19',
    badge: 'TOP',
    image: 'https://images.unsplash.com/photo-1576201836106-db1758fd1c97?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Kuchuklar uchun interaktiv o‘yinchoqlar to‘plami', desc: 'Tishlarni mustahkamlovchi arqon va rezina to‘plar (5 dona).' },
    ru: { name: 'Набор интерактивных игрушек для собак', desc: 'Прочные канаты и мячики для активных прогулок и дрессировки (5 шт).' },
    en: { name: 'Interactive Dog Toy Bundle (5 pcs)', desc: 'Durable chew ropes and bounce balls for training and playtime.' }
  },
  {
    id: 105,
    category: 'houses',
    priceNum: 68,
    priceText: '$68',
    badge: 'ECO',
    image: 'https://images.unsplash.com/photo-1555169062-013468b47731?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'To‘tiqushlar uchun keng qafas va arg‘imchoq', desc: 'Korella va to‘lqinli to‘tiqushlar uchun o‘yinchoqli qulay qafas.' },
    ru: { name: 'Просторная клетка с качелями для попугаев', desc: 'Удобная клетка с жёрдочками и кормушками для корелл и волнистых.' },
    en: { name: 'Spacious Parrot Cage with Swing', desc: 'Comfortable wire cage with wooden perches and feeding bowls.' }
  },
  {
    id: 106,
    category: 'food',
    priceNum: 34,
    priceText: '$34',
    badge: 'PRO',
    image: 'https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Kuchukchalar uchun tabiiy go‘shtli ozuqa (3 kg)', desc: 'Suyak va mushaklarni mustahkamlovchi kalsiyga boy ratsion.' },
    ru: { name: 'Натуральный корм для щенков с говядиной (3 кг)', desc: 'Богат кальцием и белком для здорового роста и энергии.' },
    en: { name: 'Natural Puppy Beef Formula (3 kg)', desc: 'Rich in calcium and protein to support healthy puppy growth.' }
  },
  {
    id: 107,
    category: 'houses',
    priceNum: 42,
    priceText: '$42',
    badge: 'COZY',
    image: 'https://images.unsplash.com/photo-1591946614720-90a587da4a36?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Ortopedik yumshoq yotoqcha (Mushuk va itlar uchun)', desc: 'Issiq, yuvilishi oson va juda yumshoq dam olish yostiqchasi.' },
    ru: { name: 'Ортопедическая мягкая лежанка для питомцев', desc: 'Тёплая, уютная лежанка со съёмным чехлом для лёгкой стирки.' },
    en: { name: 'Orthopedic Plush Pet Bed', desc: 'Warm, ultra-soft resting cushion with machine-washable cover.' }
  },
  {
    id: 108,
    category: 'aquarium',
    priceNum: 78,
    priceText: '$78',
    badge: 'EXO',
    image: 'https://images.unsplash.com/photo-1504450874802-0ba2bcd9b5ae?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Gekkon va toshbaqalar uchun shisha terrarium', desc: 'Issiqlik lampasi va shamollatish panjarasiga ega tayyor terrarium.' },
    ru: { name: 'Стеклянный террариум с лампой обогрева', desc: 'Идеальный микроклимат для эублефаров, хамелеонов и черепашек.' },
    en: { name: 'Glass Reptile Terrarium with Heat Lamp', desc: 'Ventilated glass habitat with basking lamp for geckos and turtles.' }
  }
];

function CareShop({ lang, t, onAdd }) {
  const [cat, setCat] = useState('all');

  const ui = {
    uz: {
      title: "ZOO MARKET — Ozuqalar va Aksessuarlar",
      sub: "Sevimli hayvonlaringiz uchun sifatli ozuqalar, yumshoq uychalar, akvariumlar va o‘yinchoqlar",
      all: "Barcha mahsulotlar",
      food: "🥩 Ozuqalar",
      houses: "🏠 Uycha va Qafaslar",
      aquarium: "🐠 Akvarium & Terrarium",
      toys: "🎾 O‘yinchoqlar",
    },
    ru: {
      title: "ZOO MARKET — Корма и Аксессуары",
      sub: "Качественные корма, уютные домики, аквариумы и игрушки для ваших любимцев",
      all: "Все товары",
      food: "🥩 Корма",
      houses: "🏠 Домики и Клетки",
      aquarium: "🐠 Аквариум и Террариум",
      toys: "🎾 Игрушки",
    },
    en: {
      title: "ZOO MARKET — Pet Food & Accessories",
      sub: "Premium nutrition, cozy beds, aquariums, and fun toys for your companions",
      all: "All Products",
      food: "🥩 Pet Food",
      houses: "🏠 Beds & Cages",
      aquarium: "🐠 Aquarium & Terrarium",
      toys: "🎾 Toys",
    },
  }[lang];

  const categories = [
    { key: 'all', label: ui.all },
    { key: 'food', label: ui.food },
    { key: 'houses', label: ui.houses },
    { key: 'aquarium', label: ui.aquarium },
    { key: 'toys', label: ui.toys },
  ];

  const visibleProducts = shopProducts.filter(
    (p) => cat === 'all' || p.category === cat
  );

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes cardSlideUp {
          0% { opacity: 0; transform: translateY(22px) scale(0.97); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        @keyframes badgePulse {
          0%, 100% { transform: scale(1); box-shadow: 0 0 0 rgba(79, 209, 165, 0); }
          50% { transform: scale(1.06); box-shadow: 0 0 14px rgba(79, 209, 165, 0.45); }
        }
        .shop-card-anim {
          animation: cardSlideUp 0.45s ease both;
          transition: transform 0.28s ease, border-color 0.28s ease, box-shadow 0.28s ease;
        }
        .shop-card-anim:hover {
          transform: translateY(-7px);
          border-color: #4fd1a5 !important;
          box-shadow: 0 14px 30px rgba(0, 0, 0, 0.35);
        }
        .shop-card-anim:hover .shop-img-zoom {
          transform: scale(1.07);
        }
        .shop-img-zoom {
          transition: transform 0.45s ease;
        }
        .badge-glow {
          animation: badgePulse 2.5s infinite ease-in-out;
        }
      `}</style>

      <section style={styles.banner}>
        <h1 style={styles.title}>🛍️ {ui.title}</h1>
        <p style={styles.sub}>{ui.sub}</p>

        <div style={styles.tabs}>
          {categories.map((c) => (
            <button
              key={c.key}
              onClick={() => setCat(c.key)}
              style={{
                ...styles.tabBtn,
                backgroundColor: cat === c.key ? '#4fd1a5' : '#141815',
                color: cat === c.key ? '#102119' : '#d5dbd6',
                borderColor: cat === c.key ? '#4fd1a5' : '#2f3e33',
              }}
            >
              {c.label}
            </button>
          ))}
        </div>
      </section>

      <div style={styles.grid}>
        {visibleProducts.map((item, idx) => (
          <div
            key={item.id}
            className="shop-card-anim"
            style={{
              ...styles.card,
              animationDelay: `${idx * 0.06}s`,
            }}
          >
            <div style={styles.imgWrap}>
              <img
                src={item.image}
                alt={item[lang].name}
                className="shop-img-zoom"
                style={styles.img}
              />
              <span className="badge-glow" style={styles.badge}>
                {item.badge}
              </span>
            </div>

            <div style={styles.body}>
              <h3 style={styles.cardTitle}>{item[lang].name}</h3>
              <p style={styles.cardDesc}>{item[lang].desc}</p>

              <div style={styles.footer}>
                <span style={styles.price}>{item.priceText}</span>
                <button
                  onClick={() => onAdd(item)}
                  style={styles.addBtn}
                >
                  + {t.buyBtn}
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
  },
  banner: {
    backgroundColor: '#1b221d',
    border: '1px solid #2e3b31',
    borderRadius: '22px',
    padding: '30px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#e8b954',
  },
  sub: {
    color: '#aeb9b0',
    fontSize: '15px',
  },
  tabs: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
    marginTop: '8px',
  },
  tabBtn: {
    padding: '10px 16px',
    borderRadius: '11px',
    border: '1px solid #2f3e33',
    fontWeight: '700',
    fontSize: '13.5px',
    transition: 'all 0.2s',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(275px, 1fr))',
    gap: '22px',
  },
  card: {
    backgroundColor: '#1b221d',
    border: '1px solid #2c382f',
    borderRadius: '18px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  imgWrap: {
    position: 'relative',
    height: '200px',
    overflow: 'hidden',
    backgroundColor: '#121613',
  },
  img: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  badge: {
    position: 'absolute',
    top: '12px',
    left: '12px',
    backgroundColor: '#4fd1a5',
    color: '#102119',
    fontWeight: '800',
    fontSize: '11.5px',
    padding: '4px 10px',
    borderRadius: '8px',
  },
  body: {
    padding: '18px',
    display: 'flex',
    flexDirection: 'column',
    flex: 1,
  },
  cardTitle: {
    fontSize: '16.5px',
    fontWeight: '700',
    color: '#f4f1ea',
    marginBottom: '8px',
    lineHeight: '1.35',
  },
  cardDesc: {
    fontSize: '13.5px',
    color: '#9faaa1',
    lineHeight: '1.5',
    flex: 1,
    marginBottom: '16px',
  },
  footer: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingTop: '12px',
    borderTop: '1px solid #28332b',
  },
  price: {
    fontSize: '21px',
    fontWeight: '800',
    color: '#e8b954',
  },
  addBtn: {
    backgroundColor: '#e8b954',
    color: '#141815',
    border: 'none',
    padding: '10px 16px',
    borderRadius: '11px',
    fontWeight: '800',
    fontSize: '13.5px',
  },
};

export default CareShop;