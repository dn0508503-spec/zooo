import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import Animals from './pages/Animals';
import CareShop from './pages/CareShop';
import PetGuide from './pages/PetGuide';
import About from './pages/About';
import './App.css';

export const translations = {
  uz: {
    brand: "ZOO WORLD",
    navHome: "Bosh sahifa",
    navAnimals: "Hayvonlar & Bog‘lar",
    navShop: "Zootovarlar",
    navGuide: "Tanlov & Gid",
    navAbout: "Biz haqimizda",
    heroBadge: "Ekzotik olam va yaqin hayvonot bog‘lari",
    heroTitle: "Do‘stona hayvonlar va eng yaqin hayvonot bog‘lari bir joyda",
    heroSub: "Uy hayvonlari narxlari bilan tanishing, parvarish mahsulotlarini tanlang va sizga eng yaqin hayvonot bog‘lariga chiptalarni oldindan band qiling.",
    exploreAnimals: "Hayvonlarni ko‘rish",
    exploreZoos: "Yaqin bog‘lar",
    featuredTitle: "Mashhur hayvonlar va narxlar",
    zoosSectionTitle: "Sizga eng yaqin hayvonot bog‘lari va tashrif narxlari",
    zoosSectionSub: "Dam olish kunlari uchun eng qulay manzillar, masofa va kirish chiptalari narxlari",
    filterAll: "Barchasi",
    filterPets: "Uy hayvonlari",
    filterExotic: "Ekzotik",
    filterBirds: "Qushlar",
    filterZoos: "Hayvonot bog‘lari",
    sortDefault: "Saralash: Standart",
    sortPriceAsc: "Narx: Arzondan qimmatga",
    sortPriceDesc: "Narx: Qimmatdan arzonga",
    buyBtn: "Tanlash",
    bookTicket: "Chipta olish",
    distance: "Masofa:",
    workHours: "Ish vaqti:",
    adultTicket: "Kattalar:",
    childTicket: "Bolalar:",
    cartTitle: "Tanlanganlar",
    emptyCart: "Hozircha hech narsa tanlanmagan",
    total: "Jami:",
    checkout: "Buyurtma berish",
    orderSuccess: "Buyurtmangiz qabul qilindi! Tez orada bog‘lanamiz.",
    aboutTitle: "ZOO WORLD — Tabiat va mehr maskani",
    aboutDesc: "Biz nafaqat sog‘lom va parvarishlangan uy hayvonlarini taqdim etamiz, balki shahringizdagi eng yaxshi hayvonot bog‘lari haqida aniq ma’lumot va chiptalarni ham birlashtiramiz.",
    stat1: "120+ Hayvon turlari",
    stat2: "6+ Hamkor bog‘lar",
    stat3: "4,500+ Mamnun mijozlar",
    contactTitle: "Bog‘lanish va Manzil",
    address: "Toshkent sh., Yunusobod tumani, Bog‘ishamol ko‘chasi 42",
    footerText: "Barcha huquqlar himoyalangan."
  },
  ru: {
    brand: "ZOO WORLD",
    navHome: "Главная",
    navAnimals: "Животные и Зоопарки",
    navShop: "Зоотовары",
    navGuide: "Подбор и Гид",
    navAbout: "О нас",
    heroBadge: "Экзотический мир и ближайшие зоопарки",
    heroTitle: "Дружелюбные питомцы и ближайшие зоопарки в одном месте",
    heroSub: "Узнайте стоимость животных, выберите товары для ухода и забронируйте билеты на посещение ближайших зоопарков.",
    exploreAnimals: "Смотреть животных",
    exploreZoos: "Ближайшие зоопарки",
    featuredTitle: "Популярные животные и стоимость",
    zoosSectionTitle: "Ближайшие зоопарки и стоимость посещения",
    zoosSectionSub: "Лучшие локации для отдыха, расстояние до них и актуальные цены на входные билеты",
    filterAll: "Все",
    filterPets: "Питомцы",
    filterExotic: "Экзотика",
    filterBirds: "Птицы",
    filterZoos: "Зоопарки",
    sortDefault: "Сортировка: По умолчанию",
    sortPriceAsc: "Цена: Сначала дешевле",
    sortPriceDesc: "Цена: Сначала дороже",
    buyBtn: "Выбрать",
    bookTicket: "Купить билет",
    distance: "Расстояние:",
    workHours: "Время работы:",
    adultTicket: "Взрослый:",
    childTicket: "Детский:",
    cartTitle: "Выбранное",
    emptyCart: "Пока ничего не выбрано",
    total: "Итого:",
    checkout: "Оформить заказ",
    orderSuccess: "Ваш заказ принят! Мы скоро свяжемся с вами.",
    aboutTitle: "ZOO WORLD — Территория заботы и природы",
    aboutDesc: "Мы не только помогаем обрести здоровых и ухоженных питомцев, но и объединяем лучшие зоопарки города с актуальными ценами на посещение.",
    stat1: "120+ Видов животных",
    stat2: "6+ Парков-партнеров",
    stat3: "4,500+ Довольных клиентов",
    contactTitle: "Контакты и Адрес",
    address: "г. Ташкент, Юнусабадский район, ул. Богишамол 42",
    footerText: "Все права защищены."
  },
  en: {
    brand: "ZOO WORLD",
    navHome: "Home",
    navAnimals: "Animals & Zoos",
    navShop: "Pet Shop",
    navGuide: "Pet Match",
    navAbout: "About Us",
    heroBadge: "Exotic world & nearest zoos",
    heroTitle: "Friendly pets and nearest zoos all in one place",
    heroSub: "Explore animal prices, pick quality care items, and book visiting tickets for the closest zoos around you.",
    exploreAnimals: "Explore Animals",
    exploreZoos: "Nearest Zoos",
    featuredTitle: "Featured Animals & Prices",
    zoosSectionTitle: "Nearest Zoos & Visiting Prices",
    zoosSectionSub: "Top weekend destinations, distance from city center, and entry ticket prices",
    filterAll: "All",
    filterPets: "Pets",
    filterExotic: "Exotic",
    filterBirds: "Birds",
    filterZoos: "Zoos",
    sortDefault: "Sort: Default",
    sortPriceAsc: "Price: Low to High",
    sortPriceDesc: "Price: High to Low",
    buyBtn: "Select",
    bookTicket: "Get Ticket",
    distance: "Distance:",
    workHours: "Hours:",
    adultTicket: "Adult:",
    childTicket: "Child:",
    cartTitle: "Selected Items",
    emptyCart: "Nothing selected yet",
    total: "Total:",
    checkout: "Checkout",
    orderSuccess: "Order received! We will contact you shortly.",
    aboutTitle: "ZOO WORLD — Home of Nature & Care",
    aboutDesc: "We connect animal lovers with healthy pets and provide up-to-date visiting guides and ticket prices for the nearest zoos.",
    stat1: "120+ Animal Species",
    stat2: "6+ Partner Zoos",
    stat3: "4,500+ Happy Visitors",
    contactTitle: "Contact & Location",
    address: "42 Bogishamol Street, Yunusabad District, Tashkent",
    footerText: "All rights reserved."
  }
};

export const animalsAndZoosData = [
  {
    id: 1,
    type: 'pets',
    priceNum: 180,
    priceText: '$180',
    image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Britaniya kalta junli mushugi', tag: 'Uy hayvoni', desc: 'Mehribon, sokin va bolalar bilan tez til topishadigan zotdor mushukcha.' },
    ru: { name: 'Британская короткошёрстная', tag: 'Питомец', desc: 'Ласковый, спокойный котёнок с плюшевой шерстью, отлично ладит с детьми.' },
    en: { name: 'British Shorthair Kitten', tag: 'Pet', desc: 'Affectionate, calm kitten with plush fur, great with families and kids.' }
  },
  {
    id: 2,
    type: 'pets',
    priceNum: 320,
    priceText: '$320',
    image: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Oltin Retriver kuchukchasi', tag: 'Uy hayvoni', desc: 'Sodiq, aqlli va faol do‘st. Barcha emlashlari o‘z vaqtida qilingan.' },
    ru: { name: 'Щенок Золотистого ретривера', tag: 'Питомец', desc: 'Верный, умный и активный друг. Все прививки сделаны по возрасту.' },
    en: { name: 'Golden Retriever Puppy', tag: 'Pet', desc: 'Loyal, smart, and active companion. Fully vaccinated with health passport.' }
  },
  {
    id: 3,
    type: 'birds',
    priceNum: 95,
    priceText: '$95',
    image: 'https://images.unsplash.com/photo-1552728089-57bdde30beb3?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Korella to‘tiqushi', tag: 'Qush', desc: 'Qo‘shiq aytishni va so‘zlarni o‘rganishni yaxshi ko‘radigan quvnoq qush.' },
    ru: { name: 'Попугай Корелла', tag: 'Птица', desc: 'Весёлый попугай, который любит петь и быстро запоминает мелодии.' },
    en: { name: 'Cockatiel Parrot', tag: 'Bird', desc: 'Cheerful parrot that loves whistling melodies and socializing.' }
  },
  {
    id: 4,
    type: 'exotic',
    priceNum: 140,
    priceText: '$140',
    image: 'https://images.unsplash.com/photo-1504450874802-0ba2bcd9b5ae?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Leopard Gekkon', tag: 'Ekzotik', desc: 'Parvarishi oson, terrarium uchun juda mos va chiroyli rangli kaltakesak.' },
    ru: { name: 'Пятнистый эублефар', tag: 'Экзотика', desc: 'Неприхотливая в уходе ящерица с ярким окрасом для домашнего террариума.' },
    en: { name: 'Leopard Gecko', tag: 'Exotic', desc: 'Easy-to-care-for terrarium lizard with striking spotted patterns.' }
  },
  {
    id: 5,
    type: 'pets',
    priceNum: 65,
    priceText: '$65',
    image: 'https://images.unsplash.com/photo-1585110396000-c9ffd4e4b308?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Pakana quyoncha (Lop)', tag: 'Uy hayvoni', desc: 'Yumshoq quloqli, toza va juda yoqimtoy mitti uy quyonchasi.' },
    ru: { name: 'Карликовый вислоухий кролик', tag: 'Питомец', desc: 'Мягкий, чистоплотный и очень милый декоративный кролик.' },
    en: { name: 'Holland Lop Bunny', tag: 'Pet', desc: 'Soft-eared, clean, and gentle miniature bunny ideal for apartments.' }
  },
  {
    id: 6,
    type: 'exotic',
    priceNum: 110,
    priceText: '$110',
    image: 'https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Qirollik oltin baliqlari to‘plami', tag: 'Akvarium', desc: 'Katta akvariumlar uchun 4 ta sog‘lom va yorqin rangli oltin baliqlar.' },
    ru: { name: 'Набор королевских золотых рыбок', tag: 'Аквариум', desc: '4 здоровые и яркие рыбки для украшения домашнего аквариума.' },
    en: { name: 'Royal Goldfish Trio', tag: 'Aquarium', desc: 'Vibrant, healthy ornamental goldfish set for freshwater tanks.' }
  },
  {
    id: 7,
    type: 'birds',
    priceNum: 450,
    priceText: '$450',
    image: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Ko‘k-sariq Ara to‘tiqushi', tag: 'Ekzotik qush', desc: 'Juda aqlli, uzoq umr ko‘ruvchi va yorqin patli yirik to‘tiqush.' },
    ru: { name: 'Сине-жёлтый Ара', tag: 'Экзотика', desc: 'Крупный, невероятно умный попугай с ярким оперением.' },
    en: { name: 'Blue-and-Yellow Macaw', tag: 'Exotic Bird', desc: 'Highly intelligent, colorful large parrot with a playful personality.' }
  },
  {
    id: 8,
    type: 'exotic',
    priceNum: 85,
    priceText: '$85',
    image: 'https://images.unsplash.com/photo-1425082661705-1834bfd09dca?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Suriya oltin xamyagi', tag: 'Kemiruvchi', desc: 'Kechqurunlari faol bo‘ladigan, bolalar uchun qiziqarli mitti do‘st.' },
    ru: { name: 'Сирийский золотистый хомяк', tag: 'Грызун', desc: 'Забавный и активный малыш, за которым очень интересно наблюдать.' },
    en: { name: 'Syrian Golden Hamster', tag: 'Small Pet', desc: 'Cute, active little companion that loves running wheels and tunnels.' }
  },
  {
    id: 9,
    type: 'pets',
    priceNum: 210,
    priceText: '$210',
    image: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Shotlandiya bukik quloq mushugi', tag: 'Uy hayvoni', desc: 'Katta yumaloq ko‘zli, juda muloyim va uy sharoitiga mos mushukcha.' },
    ru: { name: 'Шотландский вислоухий котёнок', tag: 'Питомец', desc: 'Очаровательный котёнок с круглыми глазками и мягким характером.' },
    en: { name: 'Scottish Fold Kitten', tag: 'Pet', desc: 'Charming round-eyed kitten with a gentle, affectionate temperament.' }
  },
  {
    id: 10,
    type: 'pets',
    priceNum: 390,
    priceText: '$390',
    image: 'https://images.unsplash.com/photo-1605568427561-40dd23c2acea?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Sibir Xaskisi kuchukchasi', tag: 'Uy hayvoni', desc: 'Moviy ko‘zli, baquvvat va sayr qilishni yaxshi ko‘radigan zotdor kuchuk.' },
    ru: { name: 'Щенок Сибирского хаски', tag: 'Питомец', desc: 'Голубоглазый, энергичный и дружелюбный щенок с документами.' },
    en: { name: 'Siberian Husky Puppy', tag: 'Pet', desc: 'Blue-eyed, energetic, and friendly puppy ready for outdoor adventures.' }
  },
  {
    id: 11,
    type: 'pets',
    priceNum: 350,
    priceText: '$350',
    image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Fransuz buldogi', tag: 'Uy hayvoni', desc: 'Kvartira uchun juda qulay, quvnoq va egasiga sodiq ixcham it zoti.' },
    ru: { name: 'Французский бульдог', tag: 'Питомец', desc: 'Компактный, весёлый и преданный компаньон, идеальный для квартиры.' },
    en: { name: 'French Bulldog', tag: 'Pet', desc: 'Compact, playful, and loyal companion perfectly suited for apartment living.' }
  },
  {
    id: 12,
    type: 'pets',
    priceNum: 290,
    priceText: '$290',
    image: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Pomeran shpits kuchukchasi', tag: 'Uy hayvoni', desc: 'Mitti ayiqchaga o‘xshash paxmoq, aqlli va juda quvnoq kuchukcha.' },
    ru: { name: 'Померанский шпиц', tag: 'Питомец', desc: 'Пушистый, как медвежонок, сообразительный и жизнерадостный малыш.' },
    en: { name: 'Pomeranian Spitz', tag: 'Pet', desc: 'Fluffy teddy-bear lookalike puppy with a bright, cheerful personality.' }
  },
  {
    id: 13,
    type: 'exotic',
    priceNum: 75,
    priceText: '$75',
    image: 'https://images.unsplash.com/photo-1437622368342-7a3d73a34c8f?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Qizil quloqli suv toshbaqasi', tag: 'Ekzotik', desc: 'Akvaterrarium uchun uzoq umr ko‘radigan qiziqarli mitti toshbaqa.' },
    ru: { name: 'Красноухая черепашка', tag: 'Экзотика', desc: 'Неприхотливая и интересная в наблюдении черепашка для акватеррариума.' },
    en: { name: 'Red-Eared Slider Turtle', tag: 'Exotic', desc: 'Long-lived, fascinating aquatic turtle for home aquaterrariums.' }
  },
  {
    id: 14,
    type: 'exotic',
    priceNum: 130,
    priceText: '$130',
    image: 'https://images.unsplash.com/photo-1584553421349-3557471bed79?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Afrika mitti tipratikani', tag: 'Ekzotik', desc: 'Qo‘lga tez o‘rganadigan, hidsiz va juda yoqimtoy mitti uy tipratikani.' },
    ru: { name: 'Африканский карликовый ёжик', tag: 'Экзотика', desc: 'Ручной, милый и тихий питомец, который легко помещается на ладони.' },
    en: { name: 'African Pygmy Hedgehog', tag: 'Exotic', desc: 'Tame, quiet, and adorable pocket-sized pet that loves gentle handling.' }
  },
  {
    id: 15,
    type: 'exotic',
    priceNum: 195,
    priceText: '$195',
    image: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Yaman xameleoni', tag: 'Ekzotik', desc: 'Kayfiyatiga qarab rangini o‘zgartiruvchi noodatiy va yorqin reptiliya.' },
    ru: { name: 'Йеменский хамелеон', tag: 'Экзотика', desc: 'Удивительная рептилия, меняющая оттенки окраса в зависимости от настроения.' },
    en: { name: 'Veiled Chameleon', tag: 'Exotic', desc: 'Remarkable color-shifting reptile suited for vertical tropical terrariums.' }
  },
  {
    id: 16,
    type: 'exotic',
    priceNum: 150,
    priceText: '$150',
    image: 'https://images.unsplash.com/photo-1535591273668-578e31182c4f?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Masxaraboz baliqlar juftligi (Nemo)', tag: 'Akvarium', desc: 'Dengiz akvariumlari uchun yorqin to‘q sariq rangli ekzotik baliqlar.' },
    ru: { name: 'Пара рыбок-клоунов (Немо)', tag: 'Аквариум', desc: 'Яркие морские рыбки, которые станут украшением любого аквариума.' },
    en: { name: 'Ocellaris Clownfish Pair', tag: 'Aquarium', desc: 'Vibrant marine clownfish duo that brings reef colors to your tank.' }
  },
  {
    id: 17,
    type: 'birds',
    priceNum: 45,
    priceText: '$45',
    image: 'https://images.unsplash.com/photo-1522926193341-e9ffd686c60f?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'To‘lqinli mitti to‘tiqushlar juftligi', tag: 'Qush', desc: 'Rang-barang patli, bir-biriga mehribon va parvarishi oson qushchalar.' },
    ru: { name: 'Пара волнистых попугайчиков', tag: 'Птица', desc: 'Дружная и яркая парочка, за которой легко ухаживать даже новичкам.' },
    en: { name: 'Budgerigar Parrot Pair', tag: 'Bird', desc: 'Colorful, affectionate budgie pair easy to care for in any home.' }
  },
  {
    id: 18,
    type: 'birds',
    priceNum: 70,
    priceText: '$70',
    image: 'https://images.unsplash.com/photo-1444464666168-49d633b86797?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Sariq kanareyka sayroqi qushi', tag: 'Qush', desc: 'Ertalabdan yoqimli kuy chalib uyqudan uyg‘otuvchi xushovoz qush.' },
    ru: { name: 'Певчая жёлтая канарейка', tag: 'Птица', desc: 'Звонкоголосая солнечная птичка, наполняющая дом мелодичным пением.' },
    en: { name: 'Singing Yellow Canary', tag: 'Bird', desc: 'Melodious songbird with bright plumage that fills your room with music.' }
  },
  {
    id: 19,
    type: 'zoos',
    isZoo: true,
    priceNum: 4,
    priceText: '$4 / $2',
    distance: '2.4 km',
    hours: '09:00 - 19:00',
    image: 'https://images.unsplash.com/photo-1534567153574-2b12153a87f0?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Toshkent Markaziy Hayvonot Bog‘i', tag: 'Eng yaqin bog‘', desc: '350 dan ortiq hayvon turlari, akvarium va terrarium pavilonlari mavjud.' },
    ru: { name: 'Ташкентский Центральный Зоопарк', tag: 'Ближайший', desc: 'Более 350 видов животных, большой аквариум и павильон экзотики.' },
    en: { name: 'Tashkent Central Zoo', tag: 'Nearest Zoo', desc: 'Home to 350+ animal species, large aquarium, and exotic reptile houses.' }
  },
  {
    id: 20,
    type: 'zoos',
    isZoo: true,
    priceNum: 6,
    priceText: '$6 / $3',
    distance: '4.1 km',
    hours: '10:00 - 20:00',
    image: 'https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Safari & Kontakt Zoopark "Green Park"', tag: 'Kontakt bog‘', desc: 'Hayvonlarni ovqatlantirish va yaqindan suratga tushish imkoniyati.' },
    ru: { name: 'Контактный Зоопарк «Green Park»', tag: 'Контактный', desc: 'Можно покормить дружелюбных животных и сделать фото вблизи.' },
    en: { name: 'Green Park Petting Zoo', tag: 'Interactive', desc: 'Feed friendly animals up close and enjoy guided family tours.' }
  },
  {
    id: 21,
    type: 'zoos',
    isZoo: true,
    priceNum: 7,
    priceText: '$7 / $3.5',
    distance: '5.3 km',
    hours: '10:00 - 21:00',
    image: 'https://images.unsplash.com/photo-1518837695005-2083093ee35b?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Toshkent Okeanarium va Dengiz Bog‘i', tag: 'Okeanarium', desc: 'Suv osti shisha tunneli, akulalar, skatlar va noyob dengiz jonzotlari.' },
    ru: { name: 'Океанариум и Морской Парк', tag: 'Океанариум', desc: 'Подводный стеклянный тоннель, скаты, акулы и редкие коралловые рыбы.' },
    en: { name: 'City Oceanarium & Marine Park', tag: 'Oceanarium', desc: 'Walk-through glass tunnel featuring rays, sharks, and vibrant reef life.' }
  },
  {
    id: 22,
    type: 'zoos',
    isZoo: true,
    priceNum: 8,
    priceText: '$8 / $4',
    distance: '6.8 km',
    hours: '09:30 - 18:30',
    image: 'https://images.unsplash.com/photo-1546182990-dffeafbe841d?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Ekzotik Qushlar va Reptiliyalar Bog‘i', tag: 'Ekzo-bog‘', desc: 'Noyob to‘tiqushlar, sherlar va tropik o‘simliklar olami.' },
    ru: { name: 'Парк Экзотических Птиц и Хищников', tag: 'Экзо-парк', desc: 'Редкие попугаи, львы, сурикаты и тропическая оранжерея.' },
    en: { name: 'Exotic Birds & Wildlife Sanctuary', tag: 'Sanctuary', desc: 'Rare macaws, big cats, and lush tropical greenhouse walk.' }
  },
  {
    id: 23,
    type: 'zoos',
    isZoo: true,
    priceNum: 5,
    priceText: '$5 / $2.5',
    distance: '7.9 km',
    hours: '09:00 - 19:30',
    image: 'https://images.unsplash.com/photo-1497206365907-f5e630693df0?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Flamingo & Botanika Eko-Zooparki', tag: 'Eko-bog‘', desc: 'Pushti flamingolar, oqqushlar ko‘li va soya-salqin sayr xiyobonlari.' },
    ru: { name: 'Эко-Зоопарк «Розовый Фламинго»', tag: 'Эко-парк', desc: 'Озеро с розовыми фламинго, лебедями и тенистыми аллеями для прогулок.' },
    en: { name: 'Flamingo & Botanical Eco-Zoo', tag: 'Eco-Zoo', desc: 'Scenic lake with pink flamingos, swans, and shaded botanical trails.' }
  },
  {
    id: 24,
    type: 'zoos',
    isZoo: true,
    priceNum: 10,
    priceText: '$10 / $5',
    distance: '9.5 km',
    hours: '09:00 - 18:00',
    image: 'https://images.unsplash.com/photo-1575550959106-5a7defe28b56?auto=format&fit=crop&w=800&q=80',
    uz: { name: 'Ochiq Tabiat Safari Qo‘riqxonasi', tag: 'Safari', desc: 'Keng maydonda erkin yuruvchi kiyiklar, zebralar va tuyaqushlar.' },
    ru: { name: 'Сафари-заповедник на открытом воздухе', tag: 'Сафари', desc: 'Олени, зебры и страусы на просторной природной территории.' },
    en: { name: 'Open-Air Nature Safari Reserve', tag: 'Safari', desc: 'Spacious open habitat featuring deer, zebras, and ostriches.' }
  }
];

function App() {
  const [lang, setLang] = useState('uz');
  const [cart, setCart] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const t = translations[lang];

  const addToCart = (item) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === item.id);
      if (existing) {
        return prev.map((i) => (i.id === item.id ? { ...i, qty: i.qty + 1 } : i));
      }
      return [...prev, { ...item, qty: 1 }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) => {
    setCart((prev) => prev.filter((item) => item.id !== id));
  };

  const clearCart = () => setCart([]);

  return (
    <Router>
      <div style={appStyles.wrapper}>
        <style>{`
          * { box-sizing: border-box; margin: 0; padding: 0; }
          body {
            background-color: #141815;
            color: #f4f1ea;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
            overflow-x: hidden;
          }
          a { text-decoration: none; color: inherit; }
          button, select, input, textarea { font-family: inherit; }
          button { cursor: pointer; }
        `}</style>

        <Header
          lang={lang}
          setLang={setLang}
          t={t}
          cartCount={cart.reduce((sum, i) => sum + i.qty, 0)}
          openCart={() => setIsCartOpen(true)}
        />

        <main style={appStyles.main}>
          <Routes>
            <Route
              path="/"
              element={<Home lang={lang} t={t} items={animalsAndZoosData} onAdd={addToCart} />}
            />
            <Route
              path="/animals"
              element={<Animals lang={lang} t={t} items={animalsAndZoosData} onAdd={addToCart} />}
            />
            <Route
              path="/shop"
              element={<CareShop lang={lang} t={t} onAdd={addToCart} />}
            />
            <Route
              path="/guide"
              element={<PetGuide lang={lang} />}
            />
            <Route
              path="/about"
              element={<About lang={lang} t={t} />}
            />
          </Routes>
        </main>

        <Footer t={t} />

        {isCartOpen && (
          <div style={appStyles.drawerOverlay} onClick={() => setIsCartOpen(false)}>
            <div style={appStyles.drawer} onClick={(e) => e.stopPropagation()}>
              <div style={appStyles.drawerHeader}>
                <h3 style={{ color: '#e8b954', fontSize: '20px' }}>{t.cartTitle}</h3>
                <button style={appStyles.closeBtn} onClick={() => setIsCartOpen(false)}>✕</button>
              </div>

              <div style={appStyles.drawerBody}>
                {cart.length === 0 ? (
                  <p style={{ color: '#9ca89e', textAlign: 'center', marginTop: '40px' }}>{t.emptyCart}</p>
                ) : (
                  cart.map((item) => (
                    <div key={item.id} style={appStyles.cartItem}>
                      <img src={item.image} alt={item[lang].name} style={appStyles.cartImg} />
                      <div style={{ flex: 1 }}>
                        <div style={{ fontWeight: '600', fontSize: '14px', color: '#f4f1ea' }}>
                          {item[lang].name}
                        </div>
                        <div style={{ color: '#4fd1a5', fontSize: '13px', marginTop: '4px' }}>
                          ${item.priceNum} × {item.qty}
                        </div>
                      </div>
                      <button style={appStyles.removeBtn} onClick={() => removeFromCart(item.id)}>
                        🗑
                      </button>
                    </div>
                  ))
                )}
              </div>

              {cart.length > 0 && (
                <div style={appStyles.drawerFooter}>
                  <div style={appStyles.totalRow}>
                    <span>{t.total}</span>
                    <span style={{ color: '#e8b954', fontWeight: '700', fontSize: '20px' }}>
                      ${cart.reduce((sum, i) => sum + i.priceNum * i.qty, 0)}
                    </span>
                  </div>
                  <button
                    style={appStyles.checkoutBtn}
                    onClick={() => {
                      alert(t.orderSuccess);
                      clearCart();
                      setIsCartOpen(false);
                    }}
                  >
                    {t.checkout}
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </Router>
  );
}

const appStyles = {
  wrapper: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    backgroundColor: '#141815',
  },
  main: {
    flex: 1,
    width: '100%',
    maxWidth: '1240px',
    margin: '0 auto',
    padding: '24px 20px 60px',
  },
  drawerOverlay: {
    position: 'fixed',
    inset: 0,
    backgroundColor: 'rgba(10, 14, 11, 0.78)',
    zIndex: 1000,
    display: 'flex',
    justifyContent: 'flex-end',
  },
  drawer: {
    width: '360px',
    maxWidth: '90vw',
    height: '100%',
    backgroundColor: '#1c241e',
    borderLeft: '1px solid #2f3e33',
    display: 'flex',
    flexDirection: 'column',
    padding: '22px',
  },
  drawerHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingBottom: '16px',
    borderBottom: '1px solid #2f3e33',
  },
  closeBtn: {
    background: 'transparent',
    border: '1px solid #3c4f41',
    color: '#f4f1ea',
    width: '32px',
    height: '32px',
    borderRadius: '8px',
    fontSize: '16px',
  },
  drawerBody: {
    flex: 1,
    overflowY: 'auto',
    padding: '16px 0',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  cartItem: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    backgroundColor: '#141815',
    padding: '10px',
    borderRadius: '12px',
    border: '1px solid #2a362d',
  },
  cartImg: {
    width: '54px',
    height: '54px',
    borderRadius: '8px',
    objectFit: 'cover',
  },
  removeBtn: {
    background: 'transparent',
    border: 'none',
    color: '#e07a5f',
    fontSize: '16px',
  },
  drawerFooter: {
    borderTop: '1px solid #2f3e33',
    paddingTop: '16px',
  },
  totalRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '14px',
    fontSize: '16px',
  },
  checkoutBtn: {
    width: '100%',
    padding: '13px',
    borderRadius: '12px',
    border: 'none',
    backgroundColor: '#4fd1a5',
    color: '#102119',
    fontWeight: '700',
    fontSize: '15px',
  }
};

export default App;
