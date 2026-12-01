export interface GalleryItem {
  id: number;
  title: string;
  masterName: string;
  description: string;
  imageUrl: string;
  sourceUrl: string;
  photographer: string;
}

export const galleryItems: GalleryItem[] = [
  {
    id: 1,
    title: 'Чистый фейд',
    masterName: 'Азамат',
    description: 'Плавный переход, аккуратный контур и форма, которая держит характер.',
    imageUrl: 'https://images.unsplash.com/photo-1654741599785-abb79b1b2bd2?auto=format&fit=crop&w=1600&q=80',
    sourceUrl: 'https://unsplash.com/photos/a-man-getting-his-hair-cut-by-another-man-ShJ6l8_b4us',
    photographer: 'Frankie Cordoba',
  },
  {
    id: 2,
    title: 'Классическая мужская стрижка',
    masterName: 'Данияр',
    description: 'Строгая классика без лишнего шума — точность в каждом движении.',
    imageUrl: 'https://images.unsplash.com/photo-1646733081654-3427b4294f9a?auto=format&fit=crop&w=1600&q=80',
    sourceUrl: 'https://unsplash.com/ko/%EC%82%AC%EC%A7%84/%EC%9D%B4%EB%B0%9C%EC%86%8C%EC%97%90%EC%84%9C-%EB%A8%B8%EB%A6%AC%EB%A5%BC-%EC%9E%90%EB%A5%B4%EB%8A%94-%EB%82%A8%EC%9E%90-z8WmazKGtTY',
    photographer: 'mostafa meraji',
  },
  {
    id: 3,
    title: 'Детализация ножницами',
    masterName: 'Ержан',
    description: 'Ручная работа для тех, кто понимает цену деталей.',
    imageUrl: 'https://images.unsplash.com/photo-1553521041-d168abd31de3?auto=format&fit=crop&w=1600&q=80',
    sourceUrl: 'https://unsplash.com/photos/shallow-focus-photo-of-man-holding-scissors-taZSJ6xmt48',
    photographer: 'Eugene Chystiakov',
  },
  {
    id: 4,
    title: 'Форма и текстура',
    masterName: 'Азамат',
    description: 'Стрижка, которая выглядит естественно и собранно даже без укладки.',
    imageUrl: 'https://images.unsplash.com/photo-1666622833860-562f3a5caa59?auto=format&fit=crop&w=1600&q=80',
    sourceUrl: 'https://unsplash.com/photos/a-person-cutting-a-hair-je0w3E2BENQ',
    photographer: 'Jonas Augustin',
  },
];
