const CATEGORIES = [
  { id: 'electronics', name: 'Электроника', image: '../фото/Электро_кат.png' },
  { id: 'clothing',    name: 'Одежда',      image: '../фото/Одежда_кат.png' },
  { id: 'shoes',       name: 'Обувь',       image: '../фото/Обувь_кат.png' },
  { id: 'books',       name: 'Книги',       image: '../фото/Книги_кат.png' },
  { id: 'home',        name: 'Дом и сад',   image: '../фото/Дом_кат.png' },
  { id: 'beauty',      name: 'Красота',     image: '../фото/Красота_кат.png' },
];

const PRODUCTS = [
  { id: 1, categoryId: 'electronics', name: 'Айфон 13 ПРО', price: 34990,
    description: 'Смартфон iPhone 13 Pro 128 ГБ, золотистый',
    images: [
      '../фото/Электро_1-1.png',
      '../фото/Электро_1-2.png',
      '../фото/Электро_1-3.png',
    ] },
  { id: 2, categoryId: 'electronics', name: 'Беспроводные наушники', price: 3490,
    description: 'Беспроводные наушники с шумоподавлением. До 76 часов работы.',
    images: [
      '../фото/Электро_2-1.png',
      '../фото/Электро_2-2.png',
      '../фото/Электро_2-3.png',
    ] },
  { id: 3, categoryId: 'electronics', name: 'Часы настольные электронные', price: 444,
    description: 'Настольные электронные часы будильник с подсветкой',
    images: [
      '../фото/Электро_3-1.png',
      '../фото/Электро_3-2.png',
      '../фото/Электро_3-3.png',
    ] },


  { id: 4, categoryId: 'clothing', name: 'Футболка', price: 1290,
    description: 'Обычная футболка',
    images: [
      '../фото/Одежда_1-1.png',
      '../фото/Одежда_1-2.png',
      '../фото/Одежда_1-3.png',
    ] },
  { id: 5, categoryId: 'clothing', name: 'Джинсы чёрные', price: 3490,
    description: 'Классические джинсы чёрного цвета',
    images: [
      '../фото/Одежда_2-1.png',
      '../фото/Одежда_2-2.png',
      '../фото/Одежда_2-3.png',
    ] },
  { id: 6, categoryId: 'clothing', name: 'Худи оверсайз', price: 2990,
    description: 'Тёплое худи оверсайз с вместительными карманами, цвет серый',
    images: [
      '../фото/Одежда_3-1.png',
      '../фото/Одежда_3-2.png',
      '../фото/Одежда_3-3.png',
    ] },


  { id: 7, categoryId: 'shoes', name: 'Кроссовки', price: 5990,
    description: 'Лёгкие беговые кроссовки.',
    images: [
      '../фото/Обувь_1-1.png',
      '../фото/Обувь_1-2.png',
      '../фото/Обувь_1-3.png',
    ] },
  { id: 8, categoryId: 'shoes', name: 'Ботинки', price: 8490,
    description: 'Мужские ботинки из натуральной кожи.',
    images: [
      '../фото/Обувь_2-1.png',
      '../фото/Обувь_2-2.png',
      '../фото/Обувь_2-3.png',
    ] },
  { id: 9, categoryId: 'shoes', name: 'Сандали', price: 2190,
    description: 'Летние сандалии',
    images: [
      '../фото/Обувь_3-1.png',
      '../фото/Обувь_3-2.png',
      '../фото/Обувь_3-3.png',
    ] },

  { id: 10, categoryId: 'books', name: '«Преступление и наказание»', price: 1890,
    description: 'Ф. М. Достоевский. Жанр: социально-психологический, социально-философский роман.',
    images: [
      '../фото/Книги_1-1.png',
      '../фото/Книги_1-2.png',
      '../фото/Книги_1-3.png',
    ] },
  { id: 11, categoryId: 'books', name: '«Дом, в котором»', price: 2490,
    description: 'Мариам Петросян. Жанр: роман в стиле магического реализма.',
    images: [
      '../фото/Книги_2-1.png',
      '../фото/Книги_2-2.png',
      '../фото/Книги_2-3.png',
    ] },
  { id: 12, categoryId: 'books', name: '«Гарри Поттер и философский камень»', price: 1290,
    description: 'Дж. К. Роулинг. Фэнтези.',
    images: [
      '../фото/Книги_3-1.png',
      '../фото/Книги_3-2.png',
      '../фото/Книги_3-3.png',
    ] },

  { id: 13, categoryId: 'home', name: 'Настольная лампа', price: 1990,
    description: 'Стильная лампа, тёплый свет, подходит для рабочего стола.',
    images: [
      '../фото/Дом_1-1.png',
      '../фото/Дом_1-2.png',
      '../фото/Дом_1-3.png',
    ] },
  { id: 14, categoryId: 'home', name: 'Плед', price: 1590,
    description: 'Мягкий плед размером 150×200 см.',
    images: [
      '../фото/Дом_2-1.png',
      '../фото/Дом_2-2.png',
      '../фото/Дом_2-3.png',
    ] },
  { id: 15, categoryId: 'home', name: 'Очаг для костра', price: 990,
    description: 'Металлический очаг для костра, 47 см.',
    images: [
      '../фото/Дом_3-1.png',
      '../фото/Дом_3-2.png',
      '../фото/Дом_3-3.png',
    ] },

  { id: 16, categoryId: 'beauty', name: 'Крем для лица', price: 1290,
    description: 'Увлажняющий крем с гиалуроновой кислотой и пантенолом. Быстро впитывается, подходит для всех типов кожи, объём 50 мл.',
    images: [
      '../фото/Красота_1-1.png',
      '../фото/Красота_1-2.png',
      '../фото/Красота_1-3.png',
    ] },
  { id: 17, categoryId: 'beauty', name: 'Шампунь', price: 690,
    description: 'Восстанавливающий шампунь с кератином для повреждённых волос, объём 400 мл.',
    images: [
      '../фото/Красота_2-1.png',
      '../фото/Красота_2-2.png',
      '../фото/Красота_2-3.png',
    ] },
  { id: 18, categoryId: 'beauty', name: 'Парфюм', price: 4990,
    description: 'Вечерний аромат с нотами амбры, сандала и ванили, флакон 50 мл с распылителем.',
    images: [
      '../фото/Красота_3-1.png',
      '../фото/Красота_3-2.png',
      '../фото/Красота_3-3.png',
    ] },
];


function getProduct(id)          { return PRODUCTS.find(p => p.id === Number(id)); }
function getCategory(id)         { return CATEGORIES.find(c => c.id === id); }
function getCategoryProducts(id) { return PRODUCTS.filter(p => p.categoryId === id); }