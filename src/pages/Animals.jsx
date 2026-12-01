import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import AnimalCard from '../components/AnimalCard';

function Animals({ lang, t, items, onAdd }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialTab = searchParams.get('tab') || 'all';

  const [activeFilter, setActiveFilter] = useState(initialTab);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const tabParam = searchParams.get('tab');
    if (tabParam) {
      setActiveFilter(tabParam);
    }
  }, [searchParams]);

  const handleFilterChange = (key) => {
    setActiveFilter(key);
    setSearchParams(key === 'all' ? {} : { tab: key });
  };

  const filters = [
    { key: 'all', label: t.filterAll },
    { key: 'zoos', label: `🎟 ${t.filterZoos}` },
    { key: 'pets', label: `🐾 ${t.filterPets}` },
    { key: 'exotic', label: `🦎 ${t.filterExotic}` },
    { key: 'birds', label: `🦜 ${t.filterBirds}` },
  ];

  const filteredItems = items.filter((item) => {
    const matchesCategory = activeFilter === 'all' || item.type === activeFilter;
    const text = `${item[lang].name} ${item[lang].desc} ${item[lang].tag}`.toLowerCase();
    const matchesSearch = text.includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const searchPlaceholder =
    lang === 'uz'
      ? "Hayvon yoki hayvonot bog‘ini qidirish..."
      : lang === 'ru'
      ? "Поиск животного или зоопарка..."
      : "Search animal or zoo...";

  return (
    <div style={styles.page}>
      <div style={styles.topPanel}>
        <div>
          <h1 style={styles.title}>{t.navAnimals}</h1>
          <p style={styles.subtitle}>{t.zoosSectionSub}</p>
        </div>

        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder={`🔍 ${searchPlaceholder}`}
          style={styles.searchInput}
        />
      </div>

      {/* Фильтры категорий */}
      <div style={styles.filterBar}>
        {filters.map((f) => {
          const isSelected = activeFilter === f.key;
          return (
            <button
              key={f.key}
              onClick={() => handleFilterChange(f.key)}
              style={{
                ...styles.filterBtn,
                backgroundColor: isSelected ? '#e8b954' : '#1b221d',
                color: isSelected ? '#141815' : '#d5dbd6',
                borderColor: isSelected ? '#e8b954' : '#2e3b31',
              }}
            >
              {f.label}
            </button>
          );
        })}
      </div>

      {/* Сетка карточек */}
      {filteredItems.length === 0 ? (
        <div style={styles.emptyBox}>
          {lang === 'uz'
            ? "Hech narsa topilmadi"
            : lang === 'ru'
            ? "Ничего не найдено"
            : "No results found"}
        </div>
      ) : (
        <div style={styles.grid}>
          {filteredItems.map((item) => (
            <AnimalCard
              key={item.id}
              item={item}
              lang={lang}
              t={t}
              onAdd={onAdd}
            />
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  page: {
    display: 'flex',
    flexDirection: 'column',
    gap: '26px',
  },
  topPanel: {
    backgroundColor: '#1b221d',
    border: '1px solid #2e3b31',
    borderRadius: '20px',
    padding: '26px',
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    alignItems: 'center',
    gap: '18px',
  },
  title: {
    fontSize: '28px',
    fontWeight: '800',
    color: '#e8b954',
    marginBottom: '6px',
  },
  subtitle: {
    color: '#a9b5ac',
    fontSize: '14.5px',
  },
  searchInput: {
    backgroundColor: '#141815',
    border: '1px solid #37473b',
    color: '#f4f1ea',
    padding: '12px 16px',
    borderRadius: '12px',
    fontSize: '14px',
    width: '300px',
    maxWidth: '100%',
    outline: 'none',
  },
  filterBar: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '10px',
  },
  filterBtn: {
    padding: '10px 18px',
    borderRadius: '11px',
    border: '1px solid #2e3b31',
    fontWeight: '700',
    fontSize: '14px',
    transition: 'all 0.2s ease',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(275px, 1fr))',
    gap: '22px',
  },
  emptyBox: {
    textAlign: 'center',
    padding: '50px 20px',
    backgroundColor: '#1b221d',
    borderRadius: '18px',
    border: '1px solid #2e3b31',
    color: '#9ca89e',
    fontSize: '16px',
  },
};

export default Animals;