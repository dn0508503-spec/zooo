import React, { useState } from 'react';

function About({ lang, t }) {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');

  const labels = {
    uz: {
      tableTitle: "Yaqin hayvonot bog‘lari bo‘yicha qisqacha jadval",
      colZoo: "Hayvonot bog‘i",
      colDist: "Masofa",
      colHours: "Ish vaqti",
      colPrice: "Chipta (Kattalar / Bolalar)",
      formTitle: "Savol yoki band qilish uchun yozing",
      namePh: "Ismingiz",
      phonePh: "Telefon raqamingiz (+998...)",
      msgPh: "Qaysi hayvon yoki bog‘ sizni qiziqtirmoqda?",
      sendBtn: "Xabar yuborish",
      sentAlert: "Xabaringiz yuborildi! Operatorimiz tez orada javob beradi.",
    },
    ru: {
      tableTitle: "Сводная таблица ближайших зоопарков и цен",
      colZoo: "Зоопарк",
      colDist: "Расстояние",
      colHours: "Часы работы",
      colPrice: "Билет (Взрослый / Детский)",
      formTitle: "Напишите нам для консультации или брони",
      namePh: "Ваше имя",
      phonePh: "Ваш телефон (+998...)",
      msgPh: "Какое животное или зоопарк вас интересует?",
      sendBtn: "Отправить сообщение",
      sentAlert: "Сообщение отправлено! Наш оператор скоро свяжется с вами.",
    },
    en: {
      tableTitle: "Quick Guide to Nearest Zoos & Ticket Rates",
      colZoo: "Zoo Name",
      colDist: "Distance",
      colHours: "Opening Hours",
      colPrice: "Ticket (Adult / Child)",
      formTitle: "Send a Visit or Pet Inquiry",
      namePh: "Your Name",
      phonePh: "Phone Number",
      msgPh: "Which animal or zoo are you interested in?",
      sendBtn: "Send Message",
      sentAlert: "Message sent! Our team will get back to you shortly.",
    },
  }[lang];

  const zooRows = [
    {
      name: lang === 'uz' ? 'Toshkent Markaziy Hayvonot Bog‘i' : lang === 'ru' ? 'Ташкентский Центральный Зоопарк' : 'Tashkent Central Zoo',
      dist: '2.4 km',
      hours: '09:00 - 19:00',
      price: '$4 / $2',
    },
    {
      name: lang === 'uz' ? 'Safari & Kontakt Zoopark "Green Park"' : lang === 'ru' ? 'Контактный Зоопарк «Green Park»' : 'Green Park Petting Zoo',
      dist: '4.1 km',
      hours: '10:00 - 20:00',
      price: '$6 / $3',
    },
    {
      name: lang === 'uz' ? 'Ekzotik Qushlar va Reptiliyalar Bog‘i' : lang === 'ru' ? 'Парк Экзотических Птиц и Рептилий' : 'Exotic Birds & Reptiles Sanctuary',
      dist: '6.8 km',
      hours: '09:30 - 18:30',
      price: '$8 / $4',
    },
    {
      name: lang === 'uz' ? 'Ochiq Tabiat Safari Qo‘riqxonasi' : lang === 'ru' ? 'Сафари-заповедник на открытом воздухе' : 'Open-Air Nature Safari Reserve',
      dist: '9.5 km',
      hours: '09:00 - 18:00',
      price: '$10 / $5',
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    alert(labels.sentAlert);
    setName('');
    setPhone('');
    setMessage('');
  };

  return (
    <div style={styles.page}>
      {/* О нас и статистика */}
      <section style={styles.aboutCard}>
        <h1 style={styles.title}>🌿 {t.aboutTitle}</h1>
        <p style={styles.desc}>{t.aboutDesc}</p>

        <div style={styles.statsGrid}>
          <div style={styles.statBox}>
            <span style={styles.statEmoji}>🐾</span>
            <div style={styles.statText}>{t.stat1}</div>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statEmoji}>🏞️</span>
            <div style={styles.statText}>{t.stat2}</div>
          </div>
          <div style={styles.statBox}>
            <span style={styles.statEmoji}>💛</span>
            <div style={styles.statText}>{t.stat3}</div>
          </div>
        </div>
      </section>

      {/* Таблица сравнения ближайших зоопарков */}
      <section style={styles.tableCard}>
        <h2 style={styles.subTitle}>🎟 {labels.tableTitle}</h2>
        <div style={{ overflowX: 'auto' }}>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>{labels.colZoo}</th>
                <th style={styles.th}>{labels.colDist}</th>
                <th style={styles.th}>{labels.colHours}</th>
                <th style={styles.th}>{labels.colPrice}</th>
              </tr>
            </thead>
            <tbody>
              {zooRows.map((row, idx) => (
                <tr key={idx} style={styles.tr}>
                  <td style={{ ...styles.td, fontWeight: '700', color: '#f4f1ea' }}>{row.name}</td>
                  <td style={{ ...styles.td, color: '#4fd1a5', fontWeight: '600' }}>📍 {row.dist}</td>
                  <td style={styles.td}>{row.hours}</td>
                  <td style={{ ...styles.td, color: '#e8b954', fontWeight: '800' }}>{row.price}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Контакты и форма */}
      <section style={styles.contactGrid}>
        <div style={styles.infoCard}>
          <h2 style={styles.subTitle}>📍 {t.contactTitle}</h2>
          <p style={styles.infoLine}><strong>Адрес:</strong> {t.address}</p>
          <p style={styles.infoLine}><strong>Телефон:</strong> +998 (90) 123-45-67</p>
          <p style={styles.infoLine}><strong>График:</strong> 09:00 – 21:00</p>
          <p style={styles.infoLine}><strong>Email:</strong> info@zooworld.uz</p>
        </div>

        <form onSubmit={handleSubmit} style={styles.formCard}>
          <h2 style={styles.subTitle}>✉️ {labels.formTitle}</h2>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={labels.namePh}
            style={styles.input}
          />
          <input
            type="text"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder={labels.phonePh}
            style={styles.input}
          />
          <textarea
            rows="3"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={labels.msgPh}
            style={styles.input}
          />
          <button type="submit" style={styles.submitBtn}>
            {labels.sendBtn}
          </button>
        </form>
      </section>
    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    gap: '32px',
  },
  aboutCard: {
    backgroundColor: '#1b221d',
    border: '1px solid #2e3b31',
    borderRadius: '22px',
    padding: '32px',
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#e8b954',
    marginBottom: '14px',
  },
  desc: {
    fontSize: '15.5px',
    lineHeight: '1.65',
    color: '#c2ccc4',
    maxWidth: '820px',
    marginBottom: '26px',
  },
  statsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
    gap: '16px',
  },
  statBox: {
    backgroundColor: '#141815',
    border: '1px solid #2c382f',
    borderRadius: '14px',
    padding: '18px',
    display: 'flex',
    alignItems: 'center',
    gap: '14px',
  },
  statEmoji: {
    fontSize: '28px',
  },
  statText: {
    fontSize: '16px',
    fontWeight: '700',
    color: '#4fd1a5',
  },
  tableCard: {
    backgroundColor: '#1b221d',
    border: '1px solid #2e3b31',
    borderRadius: '22px',
    padding: '28px',
  },
  subTitle: {
    fontSize: '20px',
    fontWeight: '800',
    color: '#f4f1ea',
    marginBottom: '18px',
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse',
    textAlign: 'left',
  },
  th: {
    padding: '12px 14px',
    borderBottom: '1px solid #324136',
    color: '#9ca89e',
    fontSize: '13.5px',
  },
  tr: {
    borderBottom: '1px solid #253028',
  },
  td: {
    padding: '14px',
    fontSize: '14.5px',
    color: '#cbd4cd',
  },
  contactGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(290px, 1fr))',
    gap: '24px',
  },
  infoCard: {
    backgroundColor: '#1b221d',
    border: '1px solid #2e3b31',
    borderRadius: '22px',
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  infoLine: {
    fontSize: '15px',
    color: '#c2ccc4',
    lineHeight: '1.5',
  },
  formCard: {
    backgroundColor: '#1b221d',
    border: '1px solid #2e3b31',
    borderRadius: '22px',
    padding: '28px',
    display: 'flex',
    flexDirection: 'column',
    gap: '14px',
  },
  input: {
    backgroundColor: '#141815',
    border: '1px solid #344438',
    borderRadius: '12px',
    padding: '12px 14px',
    color: '#f4f1ea',
    fontSize: '14px',
    fontFamily: 'inherit',
    outline: 'none',
  },
  submitBtn: {
    backgroundColor: '#4fd1a5',
    color: '#102119',
    border: 'none',
    borderRadius: '12px',
    padding: '13px',
    fontWeight: '800',
    fontSize: '15px',
  },
};

export default About;