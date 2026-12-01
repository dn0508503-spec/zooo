import React, { useState } from 'react';
import { Link } from 'react-router-dom';

function PetGuide({ lang }) {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [openTip, setOpenTip] = useState(0);

  const content = {
    uz: {
      title: "Interaktiv Tanlov va Parvarish Gidi",
      sub: "3 ta qisqa savolga javob bering — biz sizga eng mos hayvon yoki dam olish bog‘ini tavsiya qilamiz!",
      stepLabel: "Savol",
      restart: "Qaytadan boshlash",
      goCatalog: "Katalogda ko‘rish →",
      resultTitle: "Siz uchun ideal tavsiya:",
      tipsTitle: "Hayvonlarni parvarish qilish bo‘yicha foydali maslahatlar",
      questions: [
        {
          q: "Bo‘sh vaqtingizni qanday o‘tkazishni yoqtirasiz?",
          options: [
            { text: "🏡 Uyda tinch dam olish va film ko‘rish", tag: "calm" },
            { text: "🏃 Parkda faol sayr qilish va yugurish", tag: "active" },
            { text: "🎟 Oilaviy dam olish va tabiatni tomosha qilish", tag: "zoo" },
          ],
        },
        {
          q: "Uyingizdagi sharoit qanday?",
          options: [
            { text: "🏢 Ixcham kvartira", tag: "small" },
            { text: "🌳 Keng hovli yoki katta xonadon", tag: "big" },
            { text: "🌿 Hozircha hayvon boqishga joy yo‘q", tag: "visit" },
          ],
        },
        {
          q: "Qaysi turdagi jonzotlar sizni ko‘proq qiziqtiradi?",
          options: [
            { text: "🐱 Yumshoq va mehribon uy hayvonlari", tag: "fluffy" },
            { text: "🦎 Noodatiy ekzotik jonzotlar va baliqlar", tag: "exotic" },
            { text: "🦁 Yovvoyi tabiat va yirik hayvonlar", tag: "wild" },
          ],
        },
      ],
      tips: [
        {
          icon: "🥣",
          title: "To‘g‘ri ovqatlantirish rejimi",
          text: "Har bir hayvon turi uchun maxsus muvozanatlangan ozuqa va har doim toza ichimlik suvi bo‘lishi shart. Inson taomlaridan shirin va sho‘r ovqatlarni bermang.",
        },
        {
          icon: "💉",
          title: "Veterinar ko‘rigi va emlash",
          text: "Mushuk va kuchukchalarni birinchi oylardan boshlab rejali emlash va parazitlardan himoya qilish ularning uzoq va sog‘lom umr ko‘rishini ta’minlaydi.",
        },
        {
          icon: "🎟",
          title: "Hayvonot bog‘iga tashrif qoidalari",
          text: "Bog‘larda hayvonlarga ruxsatsiz ovqat bermang, shisha to‘siqlarni taqillatmang va suratga olishda kamera chirog‘ini (flash) o‘chirib qo‘ying.",
        },
        {
          icon: "🌡️",
          title: "Ekzotik jonzotlar uchun harorat",
          text: "Gekkon, xameleon va toshbaqalar uchun terrariumda +26°C dan +30°C gacha iliq zona va UV-yoritish bo‘lishi juda muhim.",
        },
      ],
    },
    ru: {
      title: "Интерактивный Подбор и Гид по Уходу",
      sub: "Ответьте на 3 коротких вопроса — мы подберём идеального питомца или зоопарк для отдыха!",
      stepLabel: "Вопрос",
      restart: "Пройти заново",
      goCatalog: "Перейти в каталог →",
      resultTitle: "Идеальная рекомендация для вас:",
      tipsTitle: "Полезные советы по уходу и посещению зоопарков",
      questions: [
        {
          q: "Как вы предпочитаете проводить свободное время?",
          options: [
            { text: "🏡 Уютные вечера дома с книгой или фильмом", tag: "calm" },
            { text: "🏃 Активные прогулки и пробежки в парке", tag: "active" },
            { text: "🎟 Выходные на природе и экскурсии", tag: "zoo" },
          ],
        },
        {
          q: "Какие у вас жилищные условия?",
          options: [
            { text: "🏢 Уютная городская квартира", tag: "small" },
            { text: "🌳 Просторный дом или большая квартира", tag: "big" },
            { text: "🌿 Пока не готов заводить питомца дома", tag: "visit" },
          ],
        },
        {
          q: "Кто вызывает у вас наибольший восторг?",
          options: [
            { text: "🐱 Пушистые и ласковые питомцы", tag: "fluffy" },
            { text: "🦎 Необычная экзотика, рептилии и рыбки", tag: "exotic" },
            { text: "🦁 Величественные дикие животные", tag: "wild" },
          ],
        },
      ],
      tips: [
        {
          icon: "🥣",
          title: "Сбалансированное питание",
          text: "Выбирайте специализированные корма по возрасту и породе питомца. Следите, чтобы в миске всегда была свежая фильтрованная вода.",
        },
        {
          icon: "💉",
          title: "Плановые прививки и осмотр",
          text: "Своевременная вакцинация и профилактика защищают кошек и собак от инфекций и укрепляют иммунитет с первых месяцев жизни.",
        },
        {
          icon: "🎟",
          title: "Этикет в зоопарках и океанариумах",
          text: "Не кормите животных принесённой с собой едой, не стучите по стеклу вольеров и отключайте вспышку на телефоне при съёмке.",
        },
        {
          icon: "🌡️",
          title: "Микроклимат для экзотики",
          text: "Рептилиям и амфибиям необходима тёплая зона (+26…+30°C) в террариуме и специальная ультрафиолетовая лампа.",
        },
      ],
    },
    en: {
      title: "Interactive Pet Match & Care Guide",
      sub: "Answer 3 quick questions and we will recommend the best companion or weekend zoo for you!",
      stepLabel: "Question",
      restart: "Start Again",
      goCatalog: "View in Catalog →",
      resultTitle: "Your Ideal Match:",
      tipsTitle: "Essential Pet Care & Zoo Visiting Tips",
      questions: [
        {
          q: "How do you enjoy spending your free time?",
          options: [
            { text: "🏡 Relaxing quietly at home", tag: "calm" },
            { text: "🏃 Active walks and outdoor runs", tag: "active" },
            { text: "🎟 Weekend family trips and sightseeing", tag: "zoo" },
          ],
        },
        {
          q: "What is your living space like?",
          options: [
            { text: "🏢 Cozy city apartment", tag: "small" },
            { text: "🌳 Spacious house or large apartment", tag: "big" },
            { text: "🌿 Not ready to keep a pet at home yet", tag: "visit" },
          ],
        },
        {
          q: "Which animals fascinate you the most?",
          options: [
            { text: "🐱 Fluffy and affectionate pets", tag: "fluffy" },
            { text: "🦎 Unique exotic reptiles and aquarium fish", tag: "exotic" },
            { text: "🦁 Majestic wildlife and big cats", tag: "wild" },
          ],
        },
      ],
      tips: [
        {
          icon: "🥣",
          title: "Balanced Daily Nutrition",
          text: "Feed species-specific nutrition suited to your pet's age and keep fresh, clean drinking water available at all times.",
        },
        {
          icon: "💉",
          title: "Routine Vet Checkups",
          text: "Early vaccinations and regular wellness checkups keep kittens and puppies energetic, healthy, and protected.",
        },
        {
          icon: "🎟",
          title: "Zoo & Oceanarium Etiquette",
          text: "Avoid feeding animals outside snacks, never tap on glass enclosures, and turn off camera flash when taking photos.",
        },
        {
          icon: "🌡️",
          title: "Terrarium Climate Control",
          text: "Geckos, chameleons, and turtles thrive when provided with a 26–30°C basking zone and proper UVB lighting.",
        },
      ],
    },
  }[lang];

  const handleSelect = (tag) => {
    const updated = [...answers, tag];
    setAnswers(updated);
    setStep(step + 1);
  };

  const resetQuiz = () => {
    setStep(0);
    setAnswers([]);
  };

  const getRecommendation = () => {
    if (answers.includes('zoo') || answers.includes('visit') || answers.includes('wild')) {
      return {
        emoji: '🦁',
        link: '/animals?tab=zoos',
        title:
          lang === 'uz'
            ? 'Toshkent Markaziy Hayvonot Bog‘i va Okeanarium'
            : lang === 'ru'
            ? 'Ташкентский Центральный Зоопарк и Океанариум'
            : 'Tashkent Central Zoo & Oceanarium',
        desc:
          lang === 'uz'
            ? 'Siz uchun eng yaxshi tanlov — dam olish kunlari yaqin hayvonot bog‘lariga tashrif buyurish ($4 dan).'
            : lang === 'ru'
            ? 'Лучший выбор для вас — яркая экскурсия в ближайшие зоопарки и океанариум (билеты от $4).'
            : 'Best match for you — a weekend visit to the nearest zoos and oceanarium (tickets from $4).',
      };
    }
    if (answers.includes('exotic')) {
      return {
        emoji: '🦎',
        link: '/animals?tab=exotic',
        title:
          lang === 'uz'
            ? 'Leopard Gekkon yoki Akvarium Baliqlari'
            : lang === 'ru'
            ? 'Пятнистый Эублефар или Аквариумные рыбки'
            : 'Leopard Gecko or Aquarium Fish Trio',
        desc:
          lang === 'uz'
            ? 'Kam joy egallaydigan, shovqinsiz va kuzatish juda qiziqarli bo‘lgan ekzotik do‘stlar!'
            : lang === 'ru'
            ? 'Тихие, компактные и невероятно интересные в наблюдении экзотические питомцы!'
            : 'Quiet, space-saving, and fascinating exotic companions for your home!',
      };
    }
    if (answers.includes('active')) {
      return {
        emoji: '🐕',
        link: '/animals?tab=pets',
        title:
          lang === 'uz'
            ? 'Oltin Retriver yoki Sibir Xaskisi'
            : lang === 'ru'
            ? 'Золотистый Ретривер или Сибирский Хаски'
            : 'Golden Retriever or Siberian Husky',
        desc:
          lang === 'uz'
            ? 'Sizning faol hayot tarzingizga mos, sodiq va har kuni sayr qilishga tayyor do‘st!'
            : lang === 'ru'
            ? 'Верный и энергичный компаньон, который с радостью поддержит любые ваши прогулки!'
            : 'Loyal, energetic companion always ready to join your outdoor adventures!',
      };
    }
    return {
      emoji: '🐱',
      link: '/animals?tab=pets',
      title:
        lang === 'uz'
          ? 'Britaniya kalta junli yoki Shotlandiya mushukchasi'
          : lang === 'ru'
          ? 'Британский или Шотландский вислоухий котёнок'
          : 'British Shorthair or Scottish Fold Kitten',
      desc:
        lang === 'uz'
          ? 'Uyingizga iliqlik va xotirjamlik olib kiruvchi mehribon, yumshoq do‘st!'
          : lang === 'ru'
          ? 'Ласковый, спокойный и плюшевый друг, который создаст дома атмосферу уюта!'
          : 'Gentle, calm, and plush companion that brings warmth and coziness to your home!',
    };
  };

  const result = step >= content.questions.length ? getRecommendation() : null;

  return (
    <div style={styles.page}>
      <style>{`
        @keyframes fadeScaleIn {
          0% { opacity: 0; transform: scale(0.95) translateY(14px); }
          100% { opacity: 1; transform: scale(1) translateY(0); }
        }
        @keyframes floatIcon {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-8px); }
        }
        .quiz-step-anim {
          animation: fadeScaleIn 0.4s ease both;
        }
        .quiz-opt-btn {
          transition: transform 0.2s ease, background-color 0.2s ease, border-color 0.2s ease;
        }
        .quiz-opt-btn:hover {
          transform: translateX(8px);
          background-color: #253228 !important;
          border-color: #e8b954 !important;
        }
        .floating-emoji {
          display: inline-block;
          animation: floatIcon 2.6s ease-in-out infinite;
        }
      `}</style>

      {/* Интерактивный тест-подборщик */}
      <section style={styles.quizBox}>
        <div style={styles.quizHeader}>
          <h1 style={styles.title}>✨ {content.title}</h1>
          <p style={styles.sub}>{content.sub}</p>
        </div>

        {/* Индикатор прогресса */}
        <div style={styles.progressBar}>
          {content.questions.map((_, idx) => (
            <div
              key={idx}
              style={{
                ...styles.progressSegment,
                backgroundColor: idx <= step ? '#4fd1a5' : '#2a362d',
              }}
            />
          ))}
        </div>

        {step < content.questions.length ? (
          <div key={step} className="quiz-step-anim" style={styles.questionCard}>
            <span style={styles.stepTag}>
              {content.stepLabel} {step + 1} / {content.questions.length}
            </span>
            <h2 style={styles.questionText}>{content.questions[step].q}</h2>

            <div style={styles.optionsList}>
              {content.questions[step].options.map((opt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSelect(opt.tag)}
                  className="quiz-opt-btn"
                  style={styles.optionBtn}
                >
                  <span>{opt.text}</span>
                  <span style={{ color: '#e8b954', fontWeight: '800' }}>→</span>
                </button>
              ))}
            </div>
          </div>
        ) : (
          <div className="quiz-step-anim" style={styles.resultCard}>
            <span className="floating-emoji" style={{ fontSize: '54px' }}>
              {result.emoji}
            </span>
            <div style={styles.resultLabel}>{content.resultTitle}</div>
            <h2 style={styles.resultTitle}>{result.title}</h2>
            <p style={styles.resultDesc}>{result.desc}</p>

            <div style={styles.resultActions}>
              <Link to={result.link} style={styles.primaryBtn}>
                {content.goCatalog}
              </Link>
              <button onClick={resetQuiz} style={styles.secondaryBtn}>
                ↻ {content.restart}
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Анимированные карточки советов */}
      <section style={styles.tipsSection}>
        <h2 style={styles.sectionTitle}>📘 {content.tipsTitle}</h2>
        <div style={styles.tipsGrid}>
          {content.tips.map((tip, idx) => {
            const isOpen = openTip === idx;
            return (
              <div
                key={idx}
                onClick={() => setOpenTip(isOpen ? -1 : idx)}
                style={{
                  ...styles.tipCard,
                  borderColor: isOpen ? '#4fd1a5' : '#2c382f',
                }}
              >
                <div style={styles.tipTop}>
                  <span style={styles.tipIcon}>{tip.icon}</span>
                  <h3 style={styles.tipTitle}>{tip.title}</h3>
                  <span style={{ color: '#e8b954', fontWeight: '800', fontSize: '18px' }}>
                    {isOpen ? '−' : '+'}
                  </span>
                </div>
                <p
                  style={{
                    ...styles.tipBody,
                    maxHeight: isOpen ? '160px' : '0px',
                    opacity: isOpen ? 1 : 0,
                    marginTop: isOpen ? '12px' : '0px',
                  }}
                >
                  {tip.text}
                </p>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    gap: '36px',
  },
  quizBox: {
    backgroundColor: '#1b221d',
    border: '1px solid #2e3b31',
    borderRadius: '24px',
    padding: '32px',
    display: 'flex',
    flexDirection: 'column',
    gap: '22px',
  },
  quizHeader: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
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
  progressBar: {
    display: 'grid',
    gridTemplateColumns: 'repeat(3, 1fr)',
    gap: '10px',
  },
  progressSegment: {
    height: '6px',
    borderRadius: '999px',
    transition: 'background-color 0.35s ease',
  },
  questionCard: {
    backgroundColor: '#141815',
    border: '1px solid #2c382f',
    borderRadius: '18px',
    padding: '26px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
  },
  stepTag: {
    alignSelf: 'flex-start',
    backgroundColor: '#233026',
    color: '#4fd1a5',
    padding: '5px 12px',
    borderRadius: '8px',
    fontSize: '12.5px',
    fontWeight: '700',
  },
  questionText: {
    fontSize: '21px',
    fontWeight: '700',
    color: '#f4f1ea',
  },
  optionsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  optionBtn: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#1b221d',
    border: '1px solid #324136',
    color: '#f4f1ea',
    padding: '15px 18px',
    borderRadius: '14px',
    fontSize: '15px',
    fontWeight: '600',
    textAlign: 'left',
  },
  resultCard: {
    backgroundColor: '#141815',
    border: '1px solid #4fd1a5',
    borderRadius: '18px',
    padding: '32px 24px',
    textAlign: 'center',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    gap: '12px',
  },
  resultLabel: {
    color: '#4fd1a5',
    fontSize: '13.5px',
    fontWeight: '700',
    textTransform: 'uppercase',
    letterSpacing: '0.8px',
  },
  resultTitle: {
    fontSize: '24px',
    fontWeight: '800',
    color: '#e8b954',
  },
  resultDesc: {
    color: '#c2ccc4',
    fontSize: '15px',
    maxWidth: '580px',
    lineHeight: '1.6',
  },
  resultActions: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '12px',
    marginTop: '10px',
  },
  primaryBtn: {
    backgroundColor: '#e8b954',
    color: '#141815',
    padding: '12px 22px',
    borderRadius: '12px',
    fontWeight: '800',
    fontSize: '14.5px',
  },
  secondaryBtn: {
    backgroundColor: '#232e26',
    color: '#f4f1ea',
    border: '1px solid #3c4f41',
    padding: '12px 20px',
    borderRadius: '12px',
    fontWeight: '700',
    fontSize: '14.5px',
  },
  tipsSection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
  },
  sectionTitle: {
    fontSize: '23px',
    fontWeight: '800',
    color: '#f4f1ea',
  },
  tipsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(270px, 1fr))',
    gap: '16px',
  },
  tipCard: {
    backgroundColor: '#1b221d',
    border: '1px solid #2c382f',
    borderRadius: '16px',
    padding: '20px',
    cursor: 'pointer',
    transition: 'border-color 0.25s ease',
  },
  tipTop: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  tipIcon: {
    fontSize: '24px',
  },
  tipTitle: {
    flex: 1,
    fontSize: '16px',
    fontWeight: '700',
    color: '#f4f1ea',
  },
  tipBody: {
    color: '#aeb9b0',
    fontSize: '14px',
    lineHeight: '1.55',
    overflow: 'hidden',
    transition: 'all 0.35s ease',
  },
};

export default PetGuide;