import { Restaurant } from '@/types/restaurant';

export const mockRestaurants: Restaurant[] = [
  {
    id: 'mitchan-hatchobori',
    name: 'みっちゃん総本店 八丁堀本店',
    description: '昭和25年創業、広島風お好み焼きの元祖として知られる老舗中の老舗。初代・井畝満夫氏が考案した現在の広島風お好み焼きのスタイルを確立した歴史ある名店です。',
    address: '広島県広島市中区八丁堀6-7',
    area: '本通・八丁堀',
    phone: '082-221-5438',
    website: 'https://www.mitchan.co.jp/',
    openingHours: {
      monday: { isOpen: true, open: '11:00', close: '20:00' },
      tuesday: { isOpen: true, open: '11:00', close: '20:00' },
      wednesday: { isOpen: false },
      thursday: { isOpen: true, open: '11:00', close: '20:00' },
      friday: { isOpen: true, open: '11:00', close: '20:00' },
      saturday: { isOpen: true, open: '11:00', close: '20:00' },
      sunday: { isOpen: true, open: '11:00', close: '20:00' }
    },
    priceRange: '1000円～1500円',
    rating: 4.5,
    reviewCount: 1250,
    images: ['/images/mitchan-1.svg', '/images/mitchan-2.svg'],
    specialties: ['広島風お好み焼き', '元祖そば肉玉', '牡蠣入りお好み焼き'],
    features: ['老舗', '有名店', 'テーブル席', 'カウンター席', '観光客歓迎', 'おたふくソース', 'パリパリ麺', 'クレジットカード', '電子マネー'],
    coordinates: { lat: 34.3960, lng: 132.4596 },
    isOpen: true,
    lastUpdated: '2024-07-31'
  },
  {
    id: 'fugetsu',
    name: '風月',
    description: '関西風と広島風の両方のお好み焼きを提供する人気店。関西から広島に来た店主が両方の良さを融合させた独自のスタイルで多くのファンを獲得しています。',
    address: '広島県広島市中区本通9-8',
    area: '本通・八丁堀',
    phone: '082-248-8873',
    openingHours: {
      monday: { isOpen: true, open: '17:00', close: '23:00' },
      tuesday: { isOpen: true, open: '17:00', close: '23:00' },
      wednesday: { isOpen: true, open: '17:00', close: '23:00' },
      thursday: { isOpen: true, open: '17:00', close: '23:00' },
      friday: { isOpen: true, open: '17:00', close: '24:00' },
      saturday: { isOpen: true, open: '12:00', close: '24:00' },
      sunday: { isOpen: true, open: '12:00', close: '23:00' }
    },
    priceRange: '1000円～1500円',
    rating: 4.2,
    reviewCount: 890,
    images: ['/images/fugetsu-1.svg', '/images/fugetsu-2.svg'],
    specialties: ['関西風お好み焼き', '広島風お好み焼き', 'モダン焼き'],
    features: ['テーブル席', 'カウンター席', '深夜営業', 'QRコード', 'カープソース', 'もちもち麺'],
    coordinates: { lat: 34.3965, lng: 132.4580 },
    isOpen: false,
    lastUpdated: '2024-07-31'
  },
  {
    id: 'okonomimura-hiroshimamura',
    name: 'お好み村 ひろしま村',
    description: 'お好み村内でも特に人気の高い店舗の一つ。観光客にも地元の人にも愛される味で、お好み村の代表格として知られています。',
    address: '広島県広島市中区新天地5-13 お好み村3階',
    area: 'お好み村',
    phone: '082-241-2210',
    openingHours: {
      monday: { isOpen: true, open: '11:00', close: '21:00' },
      tuesday: { isOpen: true, open: '11:00', close: '21:00' },
      wednesday: { isOpen: true, open: '11:00', close: '21:00' },
      thursday: { isOpen: true, open: '11:00', close: '21:00' },
      friday: { isOpen: true, open: '11:00', close: '22:00' },
      saturday: { isOpen: true, open: '11:00', close: '22:00' },
      sunday: { isOpen: true, open: '11:00', close: '21:00' }
    },
    priceRange: '800円～1200円',
    rating: 4.3,
    reviewCount: 756,
    images: ['/images/hiroshimamura-1.svg', '/images/hiroshimamura-2.svg'],
    specialties: ['広島風お好み焼き', 'そば肉玉', 'うどん肉玉'],
    features: ['観光客歓迎', 'テーブル席', 'カウンター席', '英語メニュー', 'おたふくソース', 'パリパリ麺', '現金のみ'],
    coordinates: { lat: 34.3931, lng: 132.4580 },
    isOpen: true,
    lastUpdated: '2024-07-31'
  },
  {
    id: 'nagataya',
    name: '長田屋',
    description: '紙屋町エリアで長年愛され続ける隠れた名店。地元の常連客が多く、アットホームな雰囲気の中で本格的な広島風お好み焼きが味わえます。',
    address: '広島県広島市中区紙屋町1-2-22',
    area: '紙屋町',
    phone: '082-247-0787',
    openingHours: {
      monday: { isOpen: true, open: '11:30', close: '20:00' },
      tuesday: { isOpen: true, open: '11:30', close: '20:00' },
      wednesday: { isOpen: false },
      thursday: { isOpen: true, open: '11:30', close: '20:00' },
      friday: { isOpen: true, open: '11:30', close: '20:00' },
      saturday: { isOpen: true, open: '11:30', close: '20:00' },
      sunday: { isOpen: true, open: '11:30', close: '19:00' }
    },
    priceRange: '700円～1000円',
    rating: 4.4,
    reviewCount: 432,
    images: ['/images/nagataya-1.svg', '/images/nagataya-2.svg'],
    specialties: ['広島風お好み焼き', 'そば肉玉', 'イカ天入り'],
    features: ['地元密着', 'カウンター席', 'テーブル席', 'アットホーム', 'その他ソース', 'もちもち麺', '現金のみ'],
    coordinates: { lat: 34.3956, lng: 132.4563 },
    isOpen: true,
    lastUpdated: '2024-07-31'
  },
  {
    id: 'reichan',
    name: '麗ちゃん',
    description: '薬研堀・流川エリアの夜の街で営業する人気店。深夜まで営業しており、飲み会の後の締めとしても多くの人に利用されています。',
    address: '広島県広島市中区薬研堀10-6',
    area: '薬研堀・流川',
    phone: '082-248-1991',
    openingHours: {
      monday: { isOpen: true, open: '18:00', close: '02:00' },
      tuesday: { isOpen: true, open: '18:00', close: '02:00' },
      wednesday: { isOpen: true, open: '18:00', close: '02:00' },
      thursday: { isOpen: true, open: '18:00', close: '02:00' },
      friday: { isOpen: true, open: '18:00', close: '03:00' },
      saturday: { isOpen: true, open: '18:00', close: '03:00' },
      sunday: { isOpen: false }
    },
    priceRange: '1000円～1500円',
    rating: 4.1,
    reviewCount: 645,
    images: ['/images/reichan-1.svg', '/images/reichan-2.svg'],
    specialties: ['広島風お好み焼き', 'そば肉玉', '焼きそば'],
    features: ['深夜営業', 'カウンター席', 'テーブル席', '夜の街', 'カープソース', 'パリパリ麺', '現金のみ'],
    coordinates: { lat: 34.3925, lng: 132.4585 },
    isOpen: false,
    lastUpdated: '2024-07-31'
  },
  {
    id: 'sakura-hiroshimaeki',
    name: 'さくら',
    description: '広島駅周辺でアクセス抜群の立地にある人気店。ボリューム満点のお好み焼きと親しみやすい接客で観光客にも地元の人にも愛されています。',
    address: '広島県広島市南区松原町10-1',
    area: '広島駅周辺',
    phone: '082-261-7277',
    openingHours: {
      monday: { isOpen: true, open: '11:00', close: '21:00' },
      tuesday: { isOpen: true, open: '11:00', close: '21:00' },
      wednesday: { isOpen: true, open: '11:00', close: '21:00' },
      thursday: { isOpen: true, open: '11:00', close: '21:00' },
      friday: { isOpen: true, open: '11:00', close: '22:00' },
      saturday: { isOpen: true, open: '11:00', close: '22:00' },
      sunday: { isOpen: true, open: '11:00', close: '21:00' }
    },
    priceRange: '800円～1300円',
    rating: 4.0,
    reviewCount: 523,
    images: ['/images/sakura-1.svg', '/images/sakura-2.svg'],
    specialties: ['広島風お好み焼き', 'ダブルそば', '野菜増量'],
    features: ['ボリューム満点', 'テーブル席', 'カウンター席', '観光客歓迎', 'アクセス良好', 'おたふくソース', 'うどんあり', 'QRコード', '電子マネー'],
    coordinates: { lat: 34.3976, lng: 132.4755 },
    isOpen: true,
    lastUpdated: '2024-07-31'
  },
  {
    id: 'benkei-miyajima',
    name: '弁慶',
    description: '宮島口エリアで牡蠣入りお好み焼きが名物の店舗。広島名物の牡蠣をたっぷり使ったお好み焼きは絶品で、宮島観光と合わせて訪れる人が多い人気店です。',
    address: '広島県廿日市市宮島口1-5-11',
    area: '宮島口',
    phone: '0829-56-0456',
    openingHours: {
      monday: { isOpen: true, open: '10:00', close: '20:00' },
      tuesday: { isOpen: true, open: '10:00', close: '20:00' },
      wednesday: { isOpen: false },
      thursday: { isOpen: true, open: '10:00', close: '20:00' },
      friday: { isOpen: true, open: '10:00', close: '20:00' },
      saturday: { isOpen: true, open: '10:00', close: '21:00' },
      sunday: { isOpen: true, open: '10:00', close: '21:00' }
    },
    priceRange: '1200円～1800円',
    rating: 4.6,
    reviewCount: 812,
    images: ['/images/benkei-1.svg', '/images/benkei-2.svg'],
    specialties: ['牡蠣入りお好み焼き', '広島風お好み焼き', 'あなご入り'],
    features: ['牡蠣料理', '宮島観光', 'テーブル席', '観光客歓迎', '駐車場', 'その他ソース', 'もちもち麺', 'クレジットカード'],
    coordinates: { lat: 34.2966, lng: 132.3202 },
    isOpen: true,
    lastUpdated: '2024-07-31'
  },
  {
    id: 'daruma',
    name: 'だるま',
    description: '袋町・中町エリアにある、シンプルで深い味わいが自慢の老舗店。無駄を削ぎ落とした丁寧な調理で、お好み焼き本来の美味しさを追求している名店です。',
    address: '広島県広島市中区袋町5-25',
    area: '袋町・中町',
    phone: '082-247-3206',
    openingHours: {
      monday: { isOpen: true, open: '11:00', close: '19:00' },
      tuesday: { isOpen: true, open: '11:00', close: '19:00' },
      wednesday: { isOpen: false },
      thursday: { isOpen: true, open: '11:00', close: '19:00' },
      friday: { isOpen: true, open: '11:00', close: '19:00' },
      saturday: { isOpen: true, open: '11:00', close: '19:00' },
      sunday: { isOpen: false }
    },
    priceRange: '600円～1000円',
    rating: 4.7,
    reviewCount: 367,
    images: ['/images/daruma-1.svg', '/images/daruma-2.svg'],
    specialties: ['広島風お好み焼き', 'そば肉玉', 'シンプルな味'],
    features: ['老舗', 'カウンター席', 'テーブル席', '地元密着', 'こだわりの味', 'カープソース', 'パリパリ麺', '現金のみ'],
    coordinates: { lat: 34.3942, lng: 132.4571 },
    isOpen: false,
    lastUpdated: '2024-07-31'
  }
];

export const getFeaturedRestaurants = (): Restaurant[] => {
  return mockRestaurants.sort((a, b) => b.rating - a.rating).slice(0, 6);
};

export const getRestaurantById = (id: string): Restaurant | undefined => {
  return mockRestaurants.find(restaurant => restaurant.id === id);
};

export const getRestaurantsByArea = (area: string): Restaurant[] => {
  return mockRestaurants.filter(restaurant => restaurant.area === area);
};

export const getAllAreas = (): string[] => {
  return Array.from(new Set(mockRestaurants.map(restaurant => restaurant.area)));
};

export const getAllFeatures = (): string[] => {
  const features = mockRestaurants.flatMap(restaurant => restaurant.features);
  return Array.from(new Set(features)).sort();
};

export const getGroupedFeatures = () => {
  const allFeatures = getAllFeatures();
  
  const groups = {
    '店舗の特色': ['老舗', '有名店', '地元密着', 'アットホーム', 'こだわりの味'],
    'ソース': ['カープソース', 'おたふくソース', 'その他ソース'],
    '麺': ['パリパリ麺', 'もちもち麺', 'うどんあり'],
    '席・設備': ['テーブル席', 'カウンター席', '個室', '駐車場'],
    '営業・サービス': ['深夜営業', '観光客歓迎', '英語メニュー', 'テイクアウト可'],
    '喫煙環境': ['禁煙', '分煙'],
    '決済方法': ['クレジットカード', 'QRコード', '電子マネー', '現金のみ'],
    'その他': ['ボリューム満点', 'アクセス良好', '牡蠣料理', '宮島観光', '夜の街']
  };

  // 実際に存在する特徴のみを含むグループを作成
  const filteredGroups: { [key: string]: string[] } = {};
  
  Object.entries(groups).forEach(([groupName, features]) => {
    const existingFeatures = features.filter(feature => allFeatures.includes(feature));
    if (existingFeatures.length > 0) {
      filteredGroups[groupName] = existingFeatures;
    }
  });

  return filteredGroups;
};

export const getRestaurantsByFeatures = (features: string[]): Restaurant[] => {
  if (features.length === 0) return mockRestaurants;
  return mockRestaurants.filter(restaurant =>
    features.every(feature => restaurant.features.includes(feature as any))
  );
};

export const getRestaurantStats = () => {
  return {
    totalRestaurants: mockRestaurants.length,
    totalAreas: getAllAreas().length,
    averageRating: Number((mockRestaurants.reduce((sum, r) => sum + r.rating, 0) / mockRestaurants.length).toFixed(1)),
    totalViews: '12.3k', // 模擬的な閲覧数
  };
};