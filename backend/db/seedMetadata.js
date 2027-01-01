const REGION_META = {
  'Andhra Pradesh': { type: 'State', zone: 'South', capital: 'Amaravati', bestSeason: 'Oct–Feb', description: 'Coastal beaches, ancient temple towns, Eastern Ghats valleys, and rich culinary heritage.' },
  'Arunachal Pradesh': { type: 'State', zone: 'Northeast', capital: 'Itanagar', bestSeason: 'Oct–Apr', description: 'Snow-capped Himalayan passes, Buddhist monasteries, and lush tribal valleys.' },
  'Assam': { type: 'State', zone: 'Northeast', capital: 'Dispur', bestSeason: 'Nov–Apr', description: 'Home to Kaziranga rhinos, Brahmaputra river culture, and emerald tea gardens.' },
  'Bihar': { type: 'State', zone: 'East', capital: 'Patna', bestSeason: 'Oct–Mar', description: 'Cradle of Buddhism and ancient learning with UNESCO heritage sites.' },
  'Chhattisgarh': { type: 'State', zone: 'Central', capital: 'Raipur', bestSeason: 'Oct–Mar', description: 'Roaring waterfalls, dense forests, caves, and vibrant indigenous art traditions.' },
  'Goa': { type: 'State', zone: 'West', capital: 'Panaji', bestSeason: 'Nov–Feb', description: 'Sunlit beaches, Indo-Portuguese architecture, seafood, and coastal culture.' },
  'Gujarat': { type: 'State', zone: 'West', capital: 'Gandhinagar', bestSeason: 'Oct–Mar', description: 'White desert landscapes, Asiatic lions, stepwells, and historic trade towns.' },
  'Haryana': { type: 'State', zone: 'North', capital: 'Chandigarh', bestSeason: 'Oct–Mar', description: 'Historic plains, modern hubs, and weekend heritage getaways near Delhi.' },
  'Himachal Pradesh': { type: 'State', zone: 'North', capital: 'Shimla', bestSeason: 'Mar–Jun, Oct–Dec', description: 'Colonial hill stations, pine valleys, adventure sports, and alpine trails.' },
  'Jharkhand': { type: 'State', zone: 'East', capital: 'Ranchi', bestSeason: 'Oct–Mar', description: 'Plateau waterfalls, rolling hills, wildlife sanctuaries, and mineral-rich landscapes.' },
  'Karnataka': { type: 'State', zone: 'South', capital: 'Bengaluru', bestSeason: 'Oct–Mar', description: 'Ancient ruins of Hampi, royal palaces, coffee hills, and India’s tech capital.' },
  'Kerala': { type: 'State', zone: 'South', capital: 'Thiruvananthapuram', bestSeason: 'Sep–Mar', description: 'Emerald backwaters, misty tea estates, Ayurvedic retreats, and palm-lined shores.' },
  'Madhya Pradesh': { type: 'State', zone: 'Central', capital: 'Bhopal', bestSeason: 'Oct–Mar', description: 'Heart of India featuring UNESCO temples, forts, and premier tiger reserves.' },
  'Maharashtra': { type: 'State', zone: 'West', capital: 'Mumbai', bestSeason: 'Oct–Mar', description: 'Dynamic metropolis, Sahyadri forts, rock-cut caves, and Konkan coastline.' },
  'Manipur': { type: 'State', zone: 'Northeast', capital: 'Imphal', bestSeason: 'Oct–Mar', description: 'Floating national parks, serene lakes, handloom crafts, and classical dance heritage.' },
  'Meghalaya': { type: 'State', zone: 'Northeast', capital: 'Shillong', bestSeason: 'Oct–May', description: 'Abode of clouds with living root bridges, waterfalls, and crystal-clear rivers.' },
  'Mizoram': { type: 'State', zone: 'Northeast', capital: 'Aizawl', bestSeason: 'Oct–Mar', description: 'Steep green hills, bamboo groves, community hospitality, and misty viewpoints.' },
  'Nagaland': { type: 'State', zone: 'Northeast', capital: 'Kohima', bestSeason: 'Oct–May', description: 'Highland ridges, Hornbill heritage, trekking trails, and distinct tribal culture.' },
  'Odisha': { type: 'State', zone: 'East', capital: 'Bhubaneswar', bestSeason: 'Oct–Mar', description: 'Kalinga temple architecture, golden beaches, classical dance, and Chilika lagoon.' },
  'Punjab': { type: 'State', zone: 'North', capital: 'Chandigarh', bestSeason: 'Oct–Mar', description: 'Vibrant hospitality, iconic Golden Temple, heritage forts, and celebrated cuisine.' },
  'Rajasthan': { type: 'State', zone: 'West', capital: 'Jaipur', bestSeason: 'Oct–Mar', description: 'Desert citadels, royal palaces, colorful bazaars, and timeless Rajasthani folk arts.' },
  'Sikkim': { type: 'State', zone: 'Northeast', capital: 'Gangtok', bestSeason: 'Mar–Jun, Sep–Dec', description: 'Kanchenjunga vistas, serene monasteries, organic farms, and alpine lakes.' },
  'Tamil Nadu': { type: 'State', zone: 'South', capital: 'Chennai', bestSeason: 'Nov–Feb', description: 'Towering Dravidian temples, French quarters, misty hill stations, and filter coffee.' },
  'Telangana': { type: 'State', zone: 'South', capital: 'Hyderabad', bestSeason: 'Oct–Mar', description: 'Nizam-era monuments, famed biryani, bustling tech corridors, and historic forts.' },
  'Tripura': { type: 'State', zone: 'Northeast', capital: 'Agartala', bestSeason: 'Oct–Mar', description: 'Water palaces, ancient rock carvings, bamboo craft, and serene northeastern lakes.' },
  'Uttar Pradesh': { type: 'State', zone: 'North', capital: 'Lucknow', bestSeason: 'Oct–Mar', description: 'Taj Mahal, timeless ghats of Varanasi, Mughal marvels, and Nawabi culinary culture.' },
  'Uttarakhand': { type: 'State', zone: 'North', capital: 'Dehradun', bestSeason: 'Mar–Jun, Sep–Nov', description: 'Sacred Himalayan rivers, yoga retreats, national parks, and trekking routes.' },
  'West Bengal': { type: 'State', zone: 'East', capital: 'Kolkata', bestSeason: 'Oct–Mar', description: 'Colonial literature, Himalayan tea hills, Sundarbans mangroves, and Durga Puja arts.' },
  'Andaman & Nicobar': { type: 'Union Territory', zone: 'Islands', capital: 'Sri Vijaya Puram', bestSeason: 'Nov–May', description: 'Turquoise coral reefs, white-sand island beaches, and historic maritime heritage.' },
  'Chandigarh': { type: 'Union Territory', zone: 'North', capital: 'Chandigarh', bestSeason: 'Oct–Mar', description: 'India’s iconic planned city known for modernist architecture, gardens, and Sukhna Lake.' },
  'Dadra & Nagar Haveli and Daman & Diu': { type: 'Union Territory', zone: 'West', capital: 'Daman', bestSeason: 'Oct–Mar', description: 'Coastal forts, quiet Arabian Sea beaches, and forested riverfront retreats.' },
  'Delhi': { type: 'Union Territory', zone: 'North', capital: 'New Delhi', bestSeason: 'Oct–Mar', description: 'Centuries of empire meeting modern India across monuments, museums, and food streets.' },
  'Jammu & Kashmir': { type: 'Union Territory', zone: 'North', capital: 'Srinagar', bestSeason: 'Apr–Oct', description: 'Snow-ringed lakes, houseboats, Mughal gardens, saffron fields, and alpine meadows.' },
  'Ladakh': { type: 'Union Territory', zone: 'North', capital: 'Leh', bestSeason: 'May–Sep', description: 'High-altitude desert valleys, azure lakes, mountain passes, and dramatic monasteries.' },
  'Lakshadweep': { type: 'Union Territory', zone: 'Islands', capital: 'Kavaratti', bestSeason: 'Oct–May', description: 'Pristine coral atolls, tranquil turquoise lagoons, and eco-conscious diving escapes.' },
  'Puducherry': { type: 'Union Territory', zone: 'South', capital: 'Puducherry', bestSeason: 'Oct–Mar', description: 'French colonial boulevards, seaside promenades, cafés, and peaceful ashram spaces.' },
};

const CITY_META = {
  'Visakhapatnam': { category: 'Beach', cost: 2800, days: 3, bestSeason: 'Oct–Feb', rating: 4.6, lat: 17.6868, lng: 83.2185 },
  'Tirupati': { category: 'Spiritual', cost: 2200, days: 2, bestSeason: 'Sep–Feb', rating: 4.8, lat: 13.6288, lng: 79.4192 },
  'Tawang': { category: 'Hill Station', cost: 3400, days: 4, bestSeason: 'Mar–Oct', rating: 4.7, lat: 27.5861, lng: 91.8594 },
  'Ziro Valley': { category: 'Nature', cost: 2900, days: 3, bestSeason: 'Mar–Oct', rating: 4.6, lat: 27.5449, lng: 93.8196 },
  'Kaziranga': { category: 'Wildlife', cost: 4200, days: 2, bestSeason: 'Nov–Apr', rating: 4.8, lat: 26.5775, lng: 93.1711 },
  'Guwahati': { category: 'Spiritual', cost: 2600, days: 2, bestSeason: 'Oct–Apr', rating: 4.4, lat: 26.1445, lng: 91.7362 },
  'Bodh Gaya': { category: 'Spiritual', cost: 2000, days: 2, bestSeason: 'Oct–Mar', rating: 4.7, lat: 24.6961, lng: 84.9870 },
  'Nalanda': { category: 'Heritage', cost: 1900, days: 1, bestSeason: 'Oct–Mar', rating: 4.5, lat: 25.1357, lng: 85.4430 },
  'Jagdalpur': { category: 'Nature', cost: 2100, days: 2, bestSeason: 'Jul–Feb', rating: 4.5, lat: 19.0785, lng: 82.0217 },
  'Baga Beach': { category: 'Beach', cost: 4500, days: 3, bestSeason: 'Nov–Feb', rating: 4.5, lat: 15.5553, lng: 73.7517 },
  'Panaji': { category: 'Heritage', cost: 3900, days: 2, bestSeason: 'Nov–Feb', rating: 4.6, lat: 15.4909, lng: 73.8278 },
  'Rann of Kutch': { category: 'Adventure', cost: 4300, days: 2, bestSeason: 'Nov–Feb', rating: 4.8, lat: 23.7337, lng: 69.8597 },
  'Gir National Park': { category: 'Wildlife', cost: 4600, days: 2, bestSeason: 'Dec–Mar', rating: 4.7, lat: 21.1243, lng: 70.8242 },
  'Manali': { category: 'Hill Station', cost: 3600, days: 4, bestSeason: 'Mar–Jun, Dec–Feb', rating: 4.6, lat: 32.2396, lng: 77.1887 },
  'Shimla': { category: 'Hill Station', cost: 3500, days: 3, bestSeason: 'Mar–Jun, Dec–Jan', rating: 4.5, lat: 31.1048, lng: 77.1734 },
  'Hampi': { category: 'Heritage', cost: 2400, days: 3, bestSeason: 'Oct–Feb', rating: 4.9, lat: 15.3350, lng: 76.4600 },
  'Coorg': { category: 'Nature', cost: 3800, days: 3, bestSeason: 'Oct–Mar', rating: 4.7, lat: 12.3375, lng: 75.8069 },
  'Mysuru': { category: 'Heritage', cost: 2700, days: 2, bestSeason: 'Oct–Feb', rating: 4.6, lat: 12.2958, lng: 76.6394 },
  'Alleppey': { category: 'Nature', cost: 4400, days: 2, bestSeason: 'Sep–Mar', rating: 4.8, lat: 9.4981, lng: 76.3388 },
  'Munnar': { category: 'Hill Station', cost: 3600, days: 3, bestSeason: 'Sep–Mar', rating: 4.7, lat: 10.0889, lng: 77.0595 },
  'Khajuraho': { category: 'Heritage', cost: 2900, days: 2, bestSeason: 'Oct–Mar', rating: 4.7, lat: 24.8318, lng: 79.9199 },
  'Mumbai': { category: 'City', cost: 4800, days: 3, bestSeason: 'Nov–Feb', rating: 4.6, lat: 19.0760, lng: 72.8777 },
  'Lonavala': { category: 'Hill Station', cost: 3400, days: 2, bestSeason: 'Jul–Feb', rating: 4.4, lat: 18.7557, lng: 73.4091 },
  'Cherrapunji': { category: 'Nature', cost: 3100, days: 2, bestSeason: 'Oct–May', rating: 4.7, lat: 25.2702, lng: 91.7323 },
  'Shillong': { category: 'Hill Station', cost: 3200, days: 3, bestSeason: 'Oct–May', rating: 4.6, lat: 25.5788, lng: 91.8933 },
  'Puri': { category: 'Spiritual', cost: 2400, days: 2, bestSeason: 'Oct–Feb', rating: 4.6, lat: 19.8135, lng: 85.8312 },
  'Konark': { category: 'Heritage', cost: 2200, days: 1, bestSeason: 'Oct–Mar', rating: 4.7, lat: 19.8876, lng: 86.0945 },
  'Amritsar': { category: 'Spiritual', cost: 2500, days: 2, bestSeason: 'Oct–Mar', rating: 4.9, lat: 31.6340, lng: 74.8723 },
  'Jaipur': { category: 'Heritage', cost: 3300, days: 3, bestSeason: 'Oct–Mar', rating: 4.8, lat: 26.9124, lng: 75.7873 },
  'Udaipur': { category: 'Heritage', cost: 3900, days: 3, bestSeason: 'Sep–Mar', rating: 4.9, lat: 24.5854, lng: 73.7125 },
  'Jaisalmer': { category: 'Adventure', cost: 3400, days: 2, bestSeason: 'Oct–Mar', rating: 4.7, lat: 26.9157, lng: 70.9083 },
  'Gangtok': { category: 'Hill Station', cost: 3500, days: 3, bestSeason: 'Mar–Jun, Sep–Dec', rating: 4.7, lat: 27.3389, lng: 88.6065 },
  'Chennai': { category: 'City', cost: 3100, days: 2, bestSeason: 'Nov–Feb', rating: 4.4, lat: 13.0827, lng: 80.2707 },
  'Ooty': { category: 'Hill Station', cost: 3200, days: 3, bestSeason: 'Oct–Jun', rating: 4.6, lat: 11.4102, lng: 76.6950 },
  'Hyderabad': { category: 'City', cost: 3000, days: 3, bestSeason: 'Oct–Mar', rating: 4.7, lat: 17.3850, lng: 78.4867 },
  'Agra': { category: 'Heritage', cost: 2900, days: 2, bestSeason: 'Oct–Mar', rating: 4.8, lat: 27.1767, lng: 78.0081 },
  'Varanasi': { category: 'Spiritual', cost: 2400, days: 3, bestSeason: 'Oct–Mar', rating: 4.8, lat: 25.3176, lng: 82.9739 },
  'Rishikesh': { category: 'Adventure', cost: 2700, days: 3, bestSeason: 'Sep–Nov, Feb–May', rating: 4.8, lat: 30.0869, lng: 78.2676 },
  'Kolkata': { category: 'City', cost: 2800, days: 3, bestSeason: 'Oct–Mar', rating: 4.6, lat: 22.5726, lng: 88.3639 },
  'Darjeeling': { category: 'Hill Station', cost: 3300, days: 3, bestSeason: 'Mar–May, Oct–Dec', rating: 4.7, lat: 27.0410, lng: 88.2663 },
  'Havelock Island': { category: 'Beach', cost: 5200, days: 3, bestSeason: 'Nov–May', rating: 4.8, lat: 11.9761, lng: 92.9876 },
  'Chandigarh': { category: 'City', cost: 2900, days: 2, bestSeason: 'Oct–Mar', rating: 4.5, lat: 30.7333, lng: 76.7794 },
  'Daman': { category: 'Beach', cost: 2600, days: 2, bestSeason: 'Oct–Mar', rating: 4.2, lat: 20.3974, lng: 72.8328 },
  'Puducherry': { category: 'Beach', cost: 3100, days: 2, bestSeason: 'Oct–Mar', rating: 4.6, lat: 11.9416, lng: 79.8083 },
  'New Delhi': { category: 'Heritage', cost: 3500, days: 3, bestSeason: 'Oct–Mar', rating: 4.6, lat: 28.6139, lng: 77.2090 },
  'Srinagar': { category: 'Nature', cost: 4300, days: 4, bestSeason: 'Apr–Oct', rating: 4.9, lat: 34.0837, lng: 74.7973 },
  'Leh': { category: 'Adventure', cost: 4800, days: 5, bestSeason: 'May–Sep', rating: 4.9, lat: 34.1526, lng: 77.5771 },
  'Port Blair': { category: 'Beach', cost: 4400, days: 3, bestSeason: 'Nov–May', rating: 4.7, lat: 11.6234, lng: 92.7265 },
  'Silvassa': { category: 'Nature', cost: 2400, days: 2, bestSeason: 'Oct–Mar', rating: 4.3, lat: 20.2763, lng: 73.0083 },
  'Diu': { category: 'Beach', cost: 2700, days: 2, bestSeason: 'Oct–Mar', rating: 4.5, lat: 20.7144, lng: 70.9874 },
  'Ahmedabad': { category: 'Heritage', cost: 2800, days: 2, bestSeason: 'Oct–Mar', rating: 4.6, lat: 23.0225, lng: 72.5714 },
  'Dwarka': { category: 'Spiritual', cost: 2500, days: 2, bestSeason: 'Oct–Mar', rating: 4.7, lat: 22.2442, lng: 68.9685 },
  'Kurukshetra': { category: 'Spiritual', cost: 2100, days: 1, bestSeason: 'Oct–Mar', rating: 4.4, lat: 29.9695, lng: 76.8783 },
  'Ranchi': { category: 'Nature', cost: 2300, days: 2, bestSeason: 'Oct–Mar', rating: 4.4, lat: 23.3441, lng: 85.3096 },
  'Bangalore': { category: 'City', cost: 3900, days: 2, bestSeason: 'Oct–Feb', rating: 4.5, lat: 12.9716, lng: 77.5946 },
  'Kavaratti': { category: 'Beach', cost: 5400, days: 3, bestSeason: 'Oct–May', rating: 4.8, lat: 10.5669, lng: 72.6420 },
  'Bhopal': { category: 'Heritage', cost: 2500, days: 2, bestSeason: 'Oct–Mar', rating: 4.5, lat: 23.2599, lng: 77.4126 },
  'Pune': { category: 'City', cost: 3100, days: 2, bestSeason: 'Oct–Feb', rating: 4.5, lat: 18.5204, lng: 73.8567 },
  'Imphal': { category: 'Nature', cost: 2700, days: 2, bestSeason: 'Oct–Mar', rating: 4.5, lat: 24.8170, lng: 93.9368 },
  'Aizawl': { category: 'Hill Station', cost: 2800, days: 3, bestSeason: 'Oct–Mar', rating: 4.6, lat: 23.7271, lng: 92.7176 },
  'Kohima': { category: 'Hill Station', cost: 2900, days: 3, bestSeason: 'Oct–May', rating: 4.6, lat: 25.6751, lng: 94.1086 },
  'Bhubaneswar': { category: 'Heritage', cost: 2400, days: 2, bestSeason: 'Oct–Mar', rating: 4.6, lat: 20.2961, lng: 85.8245 },
  'Madurai': { category: 'Spiritual', cost: 2300, days: 2, bestSeason: 'Oct–Mar', rating: 4.7, lat: 9.9252, lng: 78.1198 },
  'Agartala': { category: 'Heritage', cost: 2200, days: 2, bestSeason: 'Oct–Mar', rating: 4.4, lat: 23.8315, lng: 91.2868 },
  'Nainital': { category: 'Hill Station', cost: 3200, days: 3, bestSeason: 'Mar–Jun, Oct–Dec', rating: 4.7, lat: 29.3919, lng: 79.4542 },
};

const EXTRA_REGIONS = [
  {
    name: 'Delhi',
    places: [
      {
        city: 'New Delhi',
        img: 'https://images.pexels.com/photos/789750/pexels-photo-789750.jpeg',
        spots: [
          { name: 'India Gate & Kartavya Path', points: ['Iconic national war memorial', 'Evening illuminated promenade', 'Popular family gathering spot', 'Surrounded by Lutyens gardens'] },
          { name: 'Qutub Minar', points: ['UNESCO World Heritage Site', '73-metre victory tower built in 1193', 'Intricate Indo-Islamic carvings', 'Iron Pillar in the complex'] },
          { name: 'Humayun’s Tomb', points: ['Inspiration behind the Taj Mahal', 'Mughal charbagh garden design', 'UNESCO heritage monument', 'Great for sunrise photography'] },
        ],
      },
    ],
  },
  {
    name: 'Jammu & Kashmir',
    places: [
      {
        city: 'Srinagar',
        img: 'https://images.pexels.com/photos/3626466/pexels-photo-3626466.jpeg',
        spots: [
          { name: 'Dal Lake', points: ['Famous shikara boat rides', 'Iconic wooden houseboats', 'Floating vegetable market at dawn', 'Snow-capped Zabarwan backdrop'] },
          { name: 'Nishat & Shalimar Bagh', points: ['Terraced Mughal gardens', 'Chinar trees and cascading fountains', 'Panoramic views over Dal Lake', 'Vibrant autumn foliage'] },
        ],
      },
    ],
  },
  {
    name: 'Ladakh',
    places: [
      {
        city: 'Leh',
        img: 'https://images.pexels.com/photos/3392154/pexels-photo-3392154.jpeg',
        spots: [
          { name: 'Pangong Tso Lake', points: ['High-altitude lake at 4,350m', 'Color-shifting turquoise waters', 'Iconic mountain backdrop', 'Best visited May–September'] },
          { name: 'Nubra Valley & Khardung La', points: ['Scenic high-altitude desert pass', 'Double-humped Bactrian camels', 'Diskit Monastery views', 'Popular road-trip corridor'] },
        ],
      },
    ],
  },
];

function inferCategory(city, spots) {
  const text = `${city} ${(spots || []).map((s) => `${s.name} ${(s.points || []).join(' ')}`).join(' ')}`.toLowerCase();
  if (/beach|island|lagoon|coast/.test(text)) return 'Beach';
  if (/temple|monastery|shakti|pilgrim|ghat|church|mosque|golden/.test(text)) return 'Spiritual';
  if (/national park|rhino|tiger|lion|wildlife|safari|bird/.test(text)) return 'Wildlife';
  if (/hill|valley|mountain|pass|lake|waterfall|falls|meadow/.test(text)) return 'Hill Station';
  if (/fort|palace|unesco|ruins|heritage|monument|university|tomb/.test(text)) return 'Heritage';
  if (/trek|rafting|adventure|desert|biker/.test(text)) return 'Adventure';
  return 'Nature';
}

module.exports = { REGION_META, CITY_META, EXTRA_REGIONS, inferCategory };
