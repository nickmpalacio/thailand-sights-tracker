export interface Sight {
  id: string;
  name: string;
  category: 'temple' | 'market' | 'viewpoint' | 'beach' | 'palace' | 'park' | 'museum' | 'landmark' | 'waterfall';
  location: string;
  coordinates: {
    lat: number;
    lng: number;
  };
  description: string;
}

export const sights: Sight[] = [
  // Bangkok - Temples
  {
    id: 'wat-phra-kaew',
    name: 'Wat Phra Kaew (Temple of the Emerald Buddha)',
    category: 'temple',
    location: 'Bangkok',
    coordinates: { lat: 13.7505, lng: 100.4914 },
    description: 'Sacred temple in Grand Palace complex, home to Emerald Buddha'
  },
  {
    id: 'wat-pho',
    name: 'Wat Pho (Temple of the Reclining Buddha)',
    category: 'temple',
    location: 'Bangkok',
    coordinates: { lat: 13.7465, lng: 100.4927 },
    description: 'Famous for its giant reclining Buddha and traditional massage school'
  },
  {
    id: 'wat-arun',
    name: 'Wat Arun (Temple of Dawn)',
    category: 'temple',
    location: 'Bangkok',
    coordinates: { lat: 13.7437, lng: 100.4886 },
    description: 'Stunning riverside temple with ornate spires'
  },
  {
    id: 'wat-saket',
    name: 'Wat Saket (Golden Mount)',
    category: 'temple',
    location: 'Bangkok',
    coordinates: { lat: 13.7545, lng: 100.5067 },
    description: 'Temple on artificial hill with panoramic city views'
  },
  {
    id: 'wat-traimit',
    name: 'Wat Traimit (Temple of the Golden Buddha)',
    category: 'temple',
    location: 'Bangkok',
    coordinates: { lat: 13.7406, lng: 100.5153 },
    description: 'Home to world\'s largest solid gold Buddha statue'
  },
  {
    id: 'wat-benchamabophit',
    name: 'Wat Benchamabophit (Marble Temple)',
    category: 'temple',
    location: 'Bangkok',
    coordinates: { lat: 13.7656, lng: 100.5155 },
    description: 'Beautiful temple built with Italian marble'
  },

  // Bangkok - Palaces & Landmarks
  {
    id: 'grand-palace',
    name: 'Grand Palace',
    category: 'palace',
    location: 'Bangkok',
    coordinates: { lat: 13.7500, lng: 100.4917 },
    description: 'Historic palace complex and former royal residence'
  },
  {
    id: 'jim-thompson-house',
    name: 'Jim Thompson House',
    category: 'museum',
    location: 'Bangkok',
    coordinates: { lat: 13.7469, lng: 100.5336 },
    description: 'Traditional Thai house and museum of Southeast Asian art'
  },
  {
    id: 'democracy-monument',
    name: 'Democracy Monument',
    category: 'landmark',
    location: 'Bangkok',
    coordinates: { lat: 13.7570, lng: 100.5016 },
    description: 'Historic monument commemorating transition to democracy'
  },

  // Bangkok - Markets
  {
    id: 'chatuchak',
    name: 'Chatuchak Weekend Market',
    category: 'market',
    location: 'Bangkok',
    coordinates: { lat: 13.7998, lng: 100.5499 },
    description: 'Massive weekend market with over 15,000 stalls'
  },
  {
    id: 'damnoen-saduak',
    name: 'Damnoen Saduak Floating Market',
    category: 'market',
    location: 'Ratchaburi (near Bangkok)',
    coordinates: { lat: 13.5187, lng: 99.9548 },
    description: 'Famous floating market with vendors in boats'
  },
  {
    id: 'maeklong-railway',
    name: 'Maeklong Railway Market',
    category: 'market',
    location: 'Samut Songkhram',
    coordinates: { lat: 13.4124, lng: 99.9965 },
    description: 'Market on active train tracks that folds up when trains pass'
  },

  // Bangkok - Parks & Viewpoints
  {
    id: 'lumpini-park',
    name: 'Lumpini Park',
    category: 'park',
    location: 'Bangkok',
    coordinates: { lat: 13.7307, lng: 100.5418 },
    description: 'Large green space in heart of Bangkok'
  },
  {
    id: 'mahanakhon-skywalk',
    name: 'King Power Mahanakhon SkyWalk',
    category: 'viewpoint',
    location: 'Bangkok',
    coordinates: { lat: 13.7244, lng: 100.5294 },
    description: 'Highest observation deck in Thailand with glass floor'
  },

  // Chiang Mai
  {
    id: 'doi-suthep',
    name: 'Wat Phra That Doi Suthep',
    category: 'temple',
    location: 'Chiang Mai',
    coordinates: { lat: 18.8048, lng: 98.9218 },
    description: 'Sacred mountain temple overlooking Chiang Mai'
  },
  {
    id: 'wat-chedi-luang',
    name: 'Wat Chedi Luang',
    category: 'temple',
    location: 'Chiang Mai',
    coordinates: { lat: 18.7868, lng: 98.9873 },
    description: 'Ancient temple with massive ruined chedi'
  },
  {
    id: 'wat-phra-singh',
    name: 'Wat Phra Singh',
    category: 'temple',
    location: 'Chiang Mai',
    coordinates: { lat: 18.7877, lng: 98.9830 },
    description: 'Important Buddhist temple housing Phra Singh Buddha'
  },
  {
    id: 'sunday-walking-street',
    name: 'Chiang Mai Sunday Walking Street',
    category: 'market',
    location: 'Chiang Mai',
    coordinates: { lat: 18.7883, lng: 98.9867 },
    description: 'Popular Sunday market in old city'
  },

  // Phuket
  {
    id: 'big-buddha-phuket',
    name: 'Big Buddha Phuket',
    category: 'temple',
    location: 'Phuket',
    coordinates: { lat: 7.8926, lng: 98.3076 },
    description: 'Massive white marble Buddha statue with panoramic views'
  },
  {
    id: 'wat-chalong',
    name: 'Wat Chalong',
    category: 'temple',
    location: 'Phuket',
    coordinates: { lat: 7.8933, lng: 98.3510 },
    description: 'Most important Buddhist temple in Phuket'
  },
  {
    id: 'patong-beach',
    name: 'Patong Beach',
    category: 'beach',
    location: 'Phuket',
    coordinates: { lat: 7.8965, lng: 98.2965 },
    description: 'Popular beach with vibrant nightlife'
  },
  {
    id: 'phi-phi-viewpoint',
    name: 'Phi Phi Viewpoint',
    category: 'viewpoint',
    location: 'Phi Phi Islands',
    coordinates: { lat: 7.7407, lng: 98.7784 },
    description: 'Stunning viewpoint overlooking the twin bays'
  },

  // Koh Samui
  {
    id: 'big-buddha-samui',
    name: 'Big Buddha Temple (Wat Phra Yai)',
    category: 'temple',
    location: 'Koh Samui',
    coordinates: { lat: 9.5380, lng: 100.0619 },
    description: '12-meter golden Buddha statue, iconic Samui landmark'
  },
  {
    id: 'wat-plai-laem',
    name: 'Wat Plai Laem',
    category: 'temple',
    location: 'Koh Samui',
    coordinates: { lat: 9.5484, lng: 100.0553 },
    description: 'Colorful temple with 18-arm Guanyin statue and lake'
  },
  {
    id: 'chaweng-beach',
    name: 'Chaweng Beach',
    category: 'beach',
    location: 'Koh Samui',
    coordinates: { lat: 9.5302, lng: 100.0623 },
    description: 'Most famous beach in Koh Samui with white sand'
  },
  {
    id: 'lamai-beach',
    name: 'Lamai Beach',
    category: 'beach',
    location: 'Koh Samui',
    coordinates: { lat: 9.4663, lng: 100.0462 },
    description: 'Second largest beach, quieter than Chaweng'
  },
  {
    id: 'fisherman-village',
    name: 'Fisherman\'s Village (Bophut)',
    category: 'market',
    location: 'Koh Samui',
    coordinates: { lat: 9.5428, lng: 100.0363 },
    description: 'Charming old town with Friday night walking street market'
  },
  {
    id: 'namuang-waterfall',
    name: 'Na Muang Waterfall',
    category: 'waterfall',
    location: 'Koh Samui',
    coordinates: { lat: 9.4895, lng: 99.9859 },
    description: 'Beautiful purple rock waterfall in jungle setting'
  },
  {
    id: 'hin-ta-hin-yai',
    name: 'Hin Ta & Hin Yai Rocks (Grandfather & Grandmother Rocks)',
    category: 'landmark',
    location: 'Koh Samui',
    coordinates: { lat: 9.4581, lng: 100.0518 },
    description: 'Unusual rock formations on Lamai Beach'
  },
  {
    id: 'ang-thong-marine-park',
    name: 'Ang Thong National Marine Park',
    category: 'park',
    location: 'Near Koh Samui',
    coordinates: { lat: 9.6167, lng: 99.6167 },
    description: 'Pristine archipelago with emerald lagoon and viewpoints'
  },

  // Krabi
  {
    id: 'railay-beach',
    name: 'Railay Beach',
    category: 'beach',
    location: 'Krabi',
    coordinates: { lat: 8.0115, lng: 98.8391 },
    description: 'Beautiful limestone beach accessible only by boat'
  },
  {
    id: 'tiger-cave-temple',
    name: 'Tiger Cave Temple (Wat Tham Suea)',
    category: 'temple',
    location: 'Krabi',
    coordinates: { lat: 8.1262, lng: 98.9217 },
    description: 'Temple complex with 1,237 steps to summit'
  },

  // Ayutthaya
  {
    id: 'wat-mahathat-ayutthaya',
    name: 'Wat Mahathat',
    category: 'temple',
    location: 'Ayutthaya',
    coordinates: { lat: 14.3569, lng: 100.5681 },
    description: 'Famous for Buddha head entwined in tree roots'
  },
  {
    id: 'wat-phra-si-sanphet',
    name: 'Wat Phra Si Sanphet',
    category: 'temple',
    location: 'Ayutthaya',
    coordinates: { lat: 14.3564, lng: 100.5589 },
    description: 'Most important temple in ancient Ayutthaya'
  },
  {
    id: 'wat-chaiwatthanaram',
    name: 'Wat Chaiwatthanaram',
    category: 'temple',
    location: 'Ayutthaya',
    coordinates: { lat: 14.3430, lng: 100.5457 },
    description: 'Khmer-style temple complex on riverside'
  },

  // Other Popular Destinations
  {
    id: 'white-temple',
    name: 'White Temple (Wat Rong Khun)',
    category: 'temple',
    location: 'Chiang Rai',
    coordinates: { lat: 19.8242, lng: 99.7632 },
    description: 'Stunning contemporary white temple'
  },
  {
    id: 'blue-temple',
    name: 'Blue Temple (Wat Rong Suea Ten)',
    category: 'temple',
    location: 'Chiang Rai',
    coordinates: { lat: 19.9097, lng: 99.8407 },
    description: 'Striking blue temple with intricate details'
  },
  {
    id: 'erawan-waterfall',
    name: 'Erawan Waterfall',
    category: 'waterfall',
    location: 'Kanchanaburi',
    coordinates: { lat: 14.3697, lng: 99.1443 },
    description: 'Seven-tiered waterfall in national park'
  },
  {
    id: 'bridge-river-kwai',
    name: 'Bridge over the River Kwai',
    category: 'landmark',
    location: 'Kanchanaburi',
    coordinates: { lat: 14.0425, lng: 99.5050 },
    description: 'Historic WWII railway bridge'
  },
];
