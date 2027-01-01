/**
 * TourHub v3.0 — Living Encyclopedia Knowledge Engine for India (28 States + 8 UTs, 53+ Places)
 *
 * Supplies rich Wikipedia-style place guides, 12-month seasonal suitability scores,
 * regional cuisine, transit access, culture/etiquette, tourism styles, supplementary
 * curated attractions (so zero destination pages ever feel empty), and editorial thoughts.
 */

const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

const MONTH_SHORT = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

const MONTH_INDEX = {
  jan: 1, february: 2, feb: 2, mar: 3, apr: 4, may: 5, jun: 6,
  jul: 7, aug: 8, sep: 9, sept: 9, oct: 10, nov: 11, dec: 12,
};

const TOURISM_STYLES = [
  'All',
  'Heritage & Culture',
  'Nature & Hills',
  'Beaches & Coast',
  'Spiritual & Wellness',
  'Adventure & Trekking',
  'Wildlife & Safari',
  'Food & City Life',
  'Family Friendly',
  'Couples & Scenic',
  'Solo & Backpacker',
];

const REGION_CULTURE = {
  'Andhra Pradesh': {
    food: ['Andhra Spicy Meals & Pesarattu', 'Gongura Mutton / Pachadi', 'Visakhapatnam Bamboo Chicken', 'Tirupati Laddu'],
    reach: { air: 'Visakhapatnam (VTZ), Tirupati (TIR), Vijayawada (VGA)', rail: 'Visakhapatnam Jn, Tirupati, Vijayawada Jn', road: 'NH-16 coastal highway connects Vizag, Vijayawada & Chennai' },
    culture: 'Known for Kuchipudi classical dance, Carnatic music, warm Telugu hospitality, and vibrant coastal fishing communities.',
    etiquette: 'Dress modestly at hill temples like Tirumala; carry cash for local stalls and beach promenades.',
    festivals: { 1: 'Sankranti', 10: 'Dasara / Brahmotsavam' },
  },
  'Arunachal Pradesh': {
    food: ['Thukpa (Himalayan noodle soup)', 'Momos & Zan', 'Apong (millet beverage)', 'Smoked bamboo shoot curries'],
    reach: { air: 'Donyi Polo Airport (HGI) or Guwahati (GAU) + drive', rail: 'Naharlagun / Harmuti railway stations', road: 'Sela Pass highway (permit required — obtain ILP online)' },
    culture: 'Home to 26+ indigenous tribes and ancient Tibetan Buddhist monasteries set in dramatic Eastern Himalayan valleys.',
    etiquette: 'Indian citizens need an Inner Line Permit (ILP); always ask before photographing locals or monastery interiors.',
    festivals: { 2: 'Losar', 9: 'Ziro Music Festival' },
  },
  'Assam': {
    food: ['Assamese Thali (Khar & Tenga)', 'Masor Tenga (sour fish curry)', 'Pitha & fresh Assam CTC tea', 'Duck curry with ash gourd'],
    reach: { air: 'Guwahati (GAU), Jorhat (JRH), Dibrugarh (DIB)', rail: 'Guwahati Jn, Furkating Jn (for Kaziranga)', road: 'NH-27 & NH-37 connect Guwahati to Kaziranga in ~4.5 hrs' },
    culture: 'Celebrated for Bihu folk traditions, Sattriya dance, river-island monasteries, and world-renowned single-origin tea gardens.',
    etiquette: 'Safari parks close May–Oct for monsoon breeding; speak softly on jeep/elephant safaris.',
    festivals: { 1: 'Magh Bihu', 4: 'Rongali Bihu' },
  },
  'Bihar': {
    food: ['Litti Chokha', 'Khaja & Thekua', 'Sattu Paratha', 'Malpua'],
    reach: { air: 'Gaya (GAY), Patna (PAT)', rail: 'Gaya Jn, Patna Jn, Rajgir', road: 'Well connected by NH-19 and Bodh Gaya–Nalanda corridor' },
    culture: 'Ancient heartland of Buddhism, Jainism, and early scholarship (Nalanda Mahavihara) with deep spiritual serenity.',
    etiquette: 'Remove shoes before entering Mahabodhi Temple and meditation halls; keep voices hushed inside prayer spaces.',
    festivals: { 1: 'Kalachakra / Kagyu Monlam', 5: 'Buddha Purnima', 11: 'Chhath Puja' },
  },
  'Chhattisgarh': {
    food: ['Chila & Fara', 'Bastar tribal Bamboo curry', 'Muthia & Aamat', 'Mahua sweets'],
    reach: { air: 'Raipur (RPR), Jagdalpur (JGB)', rail: 'Jagdalpur & Raipur Jn', road: 'NH-30 links Raipur to Bastar plateau & Chitrakote Falls' },
    culture: 'Rich indigenous Bastar heritage famed for Dhokra brass craft, woodcarving, cascading waterfalls, and living cave ecosystems.',
    etiquette: 'Respect local weekly Haat markets; hire certified local guides for Kanger Valley caves.',
    festivals: { 10: 'Bastar Dussehra (75-day festival)' },
  },
  'Goa': {
    food: ['Goan Fish Curry & Rice', 'Bebinca (layered dessert)', 'Xacuti & Vindaloo', 'Poi bread with chorizo or bhaji'],
    reach: { air: 'Mopa (GOX) & Dabolim (GOI)', rail: 'Madgaon Jn, Thivim, Karmali', road: 'NH-66 Konkan coastal highway & overnight buses from Mumbai/Bengaluru' },
    culture: 'Distinctive blend of Konkani traditions and Indo-Portuguese architecture, jazz cafés, Latin quarters, and relaxed coastal pacing.',
    etiquette: 'Wear proper attire inside churches and villages (beachwear stays on the sand); avoid littering on turtle-nesting beaches.',
    festivals: { 2: 'Goa Carnival', 12: 'Christmas & New Year coastal vibe' },
  },
  'Gujarat': {
    food: ['Gujarati Thali (Dal, Kadhi, Farsan)', 'Khaman Dhokla & Undhiyu', 'Kutchi Dabeli', 'Fafda-Jalebi'],
    reach: { air: 'Ahmedabad (AMD), Bhuj (BHJ), Rajkot (HSR)', rail: 'Ahmedabad Jn, Bhuj, Junagadh', road: 'Expressways connect Ahmedabad to Kutch, Gir & Dwarka' },
    culture: 'Vibrant textile crafts (Bandhani, Ajrakh), Jain marble temples, UNESCO stepwells, salt deserts, and warm hospitality.',
    etiquette: 'Gujarat is a dry state; vegetarian cuisine is predominant. Book Gir safari permits weeks ahead.',
    festivals: { 1: 'Rann Utsav & Uttarayan Kite Festival', 10: 'Navratri Garba', 11: 'Rann Utsav opening' },
  },
  'Himachal Pradesh': {
    food: ['Himachali Dham', 'Siddu (steamed stuffed bread)', 'Trout fish curry', 'Chana Madra'],
    reach: { air: 'Bhuntar/Kullu (KUU), Shimla (SLV), Chandigarh (IXC)', rail: 'Kalka–Shimla UNESCO toy train; Chandigarh for Manali', road: 'NH-3 & NH-5 mountain highways (check weather in winter/monsoon)' },
    culture: 'Peaceful Pahadi hill villages, cedar forests, colonial ridge towns, Tibetan cafés, and dramatic Himalayan passes.',
    etiquette: 'Carry reusable water bottles to protect fragile mountain towns; start road trips early to beat mountain fog.',
    festivals: { 1: 'Snow season', 10: 'Kullu Dussehra' },
  },
  'Karnataka': {
    food: ['Bisi Bele Bath & Mysore Pak', 'Benne Dosa & Filter Coffee', 'Coorg Pandi Curry / Akki Roti', 'Neer Dosa'],
    reach: { air: 'Bengaluru (BLR), Mysuru (MYQ), Hubballi (HBX)', rail: 'KSR Bengaluru, Hosapete (for Hampi), Mysuru Jn', road: 'Expressways link Bengaluru to Mysuru (2.5 hrs) & Coorg (5.5 hrs)' },
    culture: 'Seamless blend of Vijayanagara stonework, royal Wodeyar pageantry, Western Ghats coffee estates, and modern innovation.',
    etiquette: 'Carry sun protection & water at Hampi’s open granite ruins; dress respectfully at active temples.',
    festivals: { 10: 'Mysuru Dasara', 11: 'Hampi Utsav' },
  },
  'Kerala': {
    food: ['Kerala Sadya on banana leaf', 'Appam with Stew', 'Karimeen Pollichathu (pearl spot)', 'Malabar Parotta & Tea'],
    reach: { air: 'Kochi (COK), Thiruvananthapuram (TRV), Kozhikode (CCJ)', rail: 'Ernakulam Jn, Alappuzha, Kottayam', road: 'Scenic coastal NH-66 and Western Ghats hill roads to Munnar' },
    culture: 'Matrilineal heritage, Kathakali & Kalaripayattu, serene palm-fringed backwaters, Ayurvedic wellness, and spice trade history.',
    etiquette: 'Ask before boarding local ferries or photographing church/temple festivals; choose eco-certified houseboats.',
    festivals: { 8: 'Onam & Nehru Trophy Boat Race', 9: 'Onam season' },
  },
  'Madhya Pradesh': {
    food: ['Indori Poha & Jalebi', 'Dal Bafla', 'Bhutte Ka Kees', 'Bhopali Suleimani Chai'],
    reach: { air: 'Khajuraho (HJR), Bhopal (BHO), Indore (IDR)', rail: 'Khajuraho, Bhopal Jn, Satna', road: 'Well-connected central highway corridors across heritage circuits' },
    culture: 'Heart of India with timeless Chandela stone sculpture, Mughal/Afghan architecture, Gond folk art, and premier forests.',
    etiquette: 'Hire an ASI-certified historian guide at Khajuraho to truly appreciate the symbolism and iconography.',
    festivals: { 2: 'Khajuraho Dance Festival' },
  },
  'Maharashtra': {
    food: ['Vada Pav & Misal Pav', 'Puran Poli', 'Malvani Seafood', 'Lonavala Chikki'],
    reach: { air: 'Mumbai (BOM), Pune (PNQ)', rail: 'Mumbai CSMT/Central, Pune Jn, Lonavala', road: 'Mumbai–Pune Expressway & scenic Konkan coast routes' },
    culture: 'Cosmopolitan film & financial capital paired with ancient Sahyadri hill forts, rock-cut caves, and lively coastal towns.',
    etiquette: 'Avoid peak Mumbai local train rush hours (8:30–10:30 AM & 6–8:30 PM); watch tides on Konkan beaches.',
    festivals: { 8: 'Ganesh Chaturthi', 9: 'Ganesh Chaturthi & post-monsoon greenery' },
  },
  'Meghalaya': {
    food: ['Jadoh (spiced rice)', 'Dohneiiong', 'Tungrymbai', 'Pukhlein & wild honey'],
    reach: { air: 'Shillong (SHL) or Guwahati (GAU, ~3 hrs drive)', rail: 'Guwahati Jn (nearest major station)', road: 'Scenic pine-lined NH-6 climbs from Guwahati to Shillong' },
    culture: 'Matrilineal Khasi, Jaintia, and Garo societies famous for living root bridges, waterfalls, music cafés, and clean villages.',
    etiquette: 'Stay on marked trails near living root bridges; bring waterproof shoes and respect village cleanliness rules.',
    festivals: { 4: 'Shad Suk Mynsiem', 11: 'Cherry Blossom Festival' },
  },
  'Odisha': {
    food: ['Pakhala Bhata', 'Chhena Poda (caramelized cheese)', 'Dalma', 'Temple Mahaprasad'],
    reach: { air: 'Bhubaneswar (BBI)', rail: 'Puri, Bhubaneswar, Khurda Road Jn', road: 'Marine Drive links Puri and Konark along golden coastline' },
    culture: 'Masterpiece Kalinga stone architecture, Odissi classical dance, Pattachitra painting, and sacred seaside temple life.',
    etiquette: 'Non-Hindus cannot enter the inner sanctum of Jagannath Temple (great views from nearby rooftops).',
    festivals: { 6: 'Rath Yatra', 7: 'Rath Yatra', 12: 'Konark Dance Festival' },
  },
  'Punjab': {
    food: ['Amritsari Kulcha & Lassi', 'Makki di Roti & Sarson da Saag', 'Pinni & Kulfi', 'Community Langar meal'],
    reach: { air: 'Amritsar (ATQ), Chandigarh (IXC)', rail: 'Amritsar Jn (excellent overnight trains from Delhi)', road: 'NH-44 Grand Trunk Road connects Delhi–Chandigarh–Amritsar' },
    culture: 'Extraordinary warmth, Sikh spiritual heritage, spirited Bhangra & Gidda folk culture, and legendary culinary generosity.',
    etiquette: 'Cover your head and wash feet before entering the Golden Temple complex; scarves are provided freely at entry.',
    festivals: { 4: 'Baisakhi', 11: 'Guru Nanak Gurpurab' },
  },
  'Rajasthan': {
    food: ['Dal Baati Churma', 'Pyaz Kachori & Mirchi Vada', 'Ker Sangri', 'Ghewar & Masala Chai'],
    reach: { air: 'Jaipur (JAI), Udaipur (UDR), Jodhpur (JDH), Jaisalmer (JSA)', rail: 'Jaipur Jn, Udaipur City, Jaisalmer', road: 'Smooth desert highways link Jaipur–Jodhpur–Jaisalmer–Udaipur' },
    culture: 'Grand Rajput palaces, havelis, stepwells, desert folk music, miniature painting, block printing, and royal hospitality.',
    etiquette: 'Visit forts before 9 AM in shoulder months; dress respectfully in old bazaars and verify camel safari ethics.',
    festivals: { 1: 'Jaipur Literature Festival', 2: 'Jaisalmer Desert Festival', 3: 'Holi / Elephant Festival', 11: 'Pushkar Camel Fair' },
  },
  'Sikkim': {
    food: ['Thukpa & Phagshapa', 'Gundruk soup', 'Fresh Temi organic tea', 'Sikkimese Momos'],
    reach: { air: 'Pakyong (PYG) or Bagdogra (IXB, ~4.5 hrs drive)', rail: 'New Jalpaiguri (NJP)', road: 'NH-10 winds alongside the turquoise Teesta River' },
    culture: 'India’s first fully organic state blending Bhutia, Lepcha, and Nepali heritage beneath snow-crowned Kanchenjunga.',
    etiquette: 'Restricted Area Permits are required for Nathula Pass & North Sikkim; bring passport-size photos & valid photo ID.',
    festivals: { 2: 'Losar', 10: 'Clear mountain vista season' },
  },
  'Tamil Nadu': {
    food: ['Madurai Idli, Pongal & Filter Coffee', 'Chettinad curries', 'Kothu Parotta', 'Ooty handmade chocolate'],
    reach: { air: 'Chennai (MAA), Coimbatore (CJB), Madurai (IXM)', rail: 'Chennai Central/Egmore, Madurai Jn, Mettupalayam (Nilgiri train)', road: 'Excellent four-lane highways across temples & Nilgiri hills' },
    culture: 'Soaring Dravidian gopurams, Bharatanatyam, Carnatic sabhas, bronze sculpture, French coastal heritage, and Nilgiri tea estates.',
    etiquette: 'Traditional modest dress is preferred inside historic temples; check noon closing hours (usually 12:30–4:00 PM).',
    festivals: { 1: 'Pongal', 12: 'Chennai Music & Dance Season' },
  },
  'Telangana': {
    food: ['Hyderabadi Dum Biryani', 'Irani Chai & Osmania Biscuits', 'Haleem (seasonal)', 'Double Ka Meetha'],
    reach: { air: 'Hyderabad (HYD)', rail: 'Secunderabad Jn, Hyderabad Deccan, Kachiguda', road: 'Outer Ring Road & NH-44/NH-65 connect across Deccan plateau' },
    culture: 'Deccan Nizam heritage, pearl bazaars, Telugu cinema culture, historic hill forts, and a vibrant café/tech skyline.',
    etiquette: 'Explore Old City Charminar early morning for photography or after dusk for bustling street food and lights.',
    festivals: { 3: 'Ramadan food trail', 10: 'Bathukamma & Bonalu' },
  },
  'Uttar Pradesh': {
    food: ['Banarasi Chaat & Paan', 'Agra Petha & Bedai', 'Lucknowi Galouti Kebab / Tunday', 'Malaiyyo (winter sweet)'],
    reach: { air: 'Varanasi (VNS), Agra (AGR), Lucknow (LKO), Delhi (DEL)', rail: 'Agra Cantt, Varanasi Jn, Lucknow Charbagh', road: 'Yamuna Expressway reaches Agra from Delhi in ~3.5 hrs' },
    culture: 'Timeless Mughal architecture, ancient living river ghats, classical Hindustani music, and storied literary traditions.',
    etiquette: 'Taj Mahal is closed on Fridays; book online tickets ahead and carry minimal bags for smooth security.',
    festivals: { 11: 'Dev Deepawali (Varanasi)' },
  },
  'Uttarakhand': {
    food: ['Aloo ke Gutke', 'Kafuli & Garhwali Thali', 'Bal Mithai', 'Organic Ayurvedic café bowls'],
    reach: { air: 'Dehradun Jolly Grant (DED), Pantnagar (PGH)', rail: 'Haridwar Jn, Rishikesh, Kathgodam (for Nainital)', road: 'Scenic Ganga valley & Kumaon hill routes' },
    culture: 'Spiritual cradle of yoga, sacred confluences, Himalayan lakes, wildlife corridors, and slow riverside village life.',
    etiquette: 'Avoid plastic along the Ganga; use licensed river-rafting operators with certified guides.',
    festivals: { 3: 'International Yoga Festival (Rishikesh)' },
  },
  'West Bengal': {
    food: ['Kolkata Biryani & Kathi Rolls', 'Rosogolla & Mishti Doi', 'Kosha Mangsho', 'Darjeeling first-flush tea'],
    reach: { air: 'Kolkata (CCU), Bagdogra (IXB)', rail: 'Howrah Jn, Sealdah, New Jalpaiguri (NJP)', road: 'Well connected via NH-19 & historic hill roads to Darjeeling' },
    culture: 'Literary & artistic capital celebrated for Tagore, colonial architecture, Durga Puja artistry, and mist-wrapped tea hills.',
    etiquette: 'Experience Kolkata’s classic yellow taxis or metro early morning; verify Darjeeling Toy Train bookings ahead.',
    festivals: { 10: 'Durga Puja' },
  },
  'Delhi': {
    food: ['Old Delhi Chaat & Parathas', 'Chole Bhature', 'Butter Chicken & Kebabs', 'Kulfi Falooda'],
    reach: { air: 'Indira Gandhi International Airport (DEL)', rail: 'New Delhi (NDLS), Old Delhi (DLI), Hazrat Nizamuddin (NZM)', road: 'Extensive Delhi Metro links nearly every major monument' },
    culture: 'Layered capital spanning seven historical cities, Mughal tombs, Lutyens boulevards, museums, and contemporary art districts.',
    etiquette: 'Use Delhi Metro to skip traffic; carry a mask on high-AQI winter mornings (Nov–Jan).',
    festivals: { 1: 'Republic Day Parade', 11: 'Autumn heritage walks' },
  },
  'Jammu & Kashmir': {
    food: ['Kashmiri Wazwan', 'Rogan Josh & Yakhni', 'Saffron Kahwa', 'Noon Chai & Bakarkhani'],
    reach: { air: 'Srinagar (SXR)', rail: 'Banihal / Jammu Tawi / Udhampur-Srinagar rail link', road: 'NH-44 mountain highway connects Jammu and Srinagar' },
    culture: 'Poetry-filled valleys famed for houseboat craftsmanship, papier-mâché art, Pashmina weaving, and saffron meadows.',
    etiquette: 'Postpaid SIM cards work reliably (prepaid from other states do not); pack layers even in summer evenings.',
    festivals: { 4: 'Tulip Festival (Srinagar)' },
  },
  'Ladakh': {
    food: ['Thukpa & Skyu', 'Butter Tea (Po Cha)', 'Apricot jams & momos', 'Ladakhi Tsampa'],
    reach: { air: 'Leh Kushok Bakula Rimpochee (IXL)', rail: 'No direct rail (nearest Jammu / Chandigarh)', road: 'Manali–Leh & Srinagar–Leh highways (open roughly Jun–Sep)' },
    culture: 'High-altitude Buddhist desert plateau known for stark mountain beauty, cliffside monasteries, and warm resilience.',
    etiquette: 'Acclimatize strictly for 24–48 hours in Leh before driving over high passes; respect fragile water resources.',
    festivals: { 6: 'Hemis Festival', 9: 'Ladakh Festival' },
  },
  'Andaman & Nicobar': {
    food: ['Grilled reef seafood', 'Coconut prawn curry', 'Fresh tropical fruit bowls', 'Coastal South Indian thali'],
    reach: { air: 'Veer Savarkar Airport, Sri Vijaya Puram (IXZ)', rail: 'Island territory (no rail)', road: 'Government & private high-speed ferries connect Swaraj Dweep (Havelock) & Shaheed Dweep' },
    culture: 'Pristine Bay of Bengal islands with living coral reefs, mangrove creeks, and poignant maritime history.',
    etiquette: 'Never touch or stand on live corals; carry reef-safe sunscreen and book ferries 1–2 weeks in advance.',
    festivals: { 1: 'Island Tourism Festival' },
  },
  'Lakshadweep': {
    food: ['Tuna curries & Mas Huni', 'Mus Kavaab', 'Coconut-milk rice cakes', 'Fresh grilled lobster'],
    reach: { air: 'Agatti Island (AGX) from Kochi', rail: 'No rail (access via Kochi)', road: 'Inter-island boats & entry permits required via SPORTS' },
    culture: 'Quiet emerald coral atolls preserving sustainable fishing traditions and calm turquoise lagoons.',
    etiquette: 'Entry permit mandatory for all non-residents; follow strict eco-waste rules on every island.',
    festivals: { 12: 'Calm sea diving peak' },
  },
  'Puducherry': {
    food: ['French croissants & artisan bakeries', 'Creole seafood curries', 'South Indian filter coffee', 'Wood-fired pizzas'],
    reach: { air: 'Puducherry (PNY) or Chennai (MAA, ~3 hrs drive)', rail: 'Puducherry station', road: 'Scenic East Coast Road (ECR) from Chennai via Mahabalipuram' },
    culture: 'Yellow-walled French Quarter lanes, seaside boulevards, Auroville sustainability community, and tranquil yoga spaces.',
    etiquette: 'Rent a bicycle or scooter to soak in White Town calmly; respect silent meditation zones at Sri Aurobindo Ashram.',
    festivals: { 8: 'Aurobindo Day / Heritage walks' },
  },
  'Chandigarh': {
    food: ['Chole Bhature & Amritsari Kulcha', 'Tandoori platters', 'Cold coffee & bakery snacks in Sector 17'],
    reach: { air: 'Chandigarh (IXC)', rail: 'Chandigarh Jn (Vande Bharat / Shatabdi from Delhi)', road: 'NH-44 & gateway to Himachal hills' },
    culture: 'India’s iconic Le Corbusier-planned garden city blending clean modernist architecture, lakeside evenings, and Punjabi spirit.',
    etiquette: 'Boating at Sukhna Lake is best around sunset; ideal base stopover en route to Shimla or Manali.',
    festivals: { 2: 'Rose Festival' },
  },
  'Dadra & Nagar Haveli and Daman & Diu': {
    food: ['Fresh coastal seafood', 'Portuguese-influenced fish curries', 'Gujarati snacks'],
    reach: { air: 'Diu (DIU) or Surat (STV)', rail: 'Vapi (for Daman/Silvassa), Veraval (for Diu)', road: 'Smooth coastal highways along Arabian Sea' },
    culture: 'Peaceful former Portuguese coastal enclaves with sea forts, quiet promenades, and wooded tribal riverfronts.',
    festivals: { 12: 'Diu Festival' },
  },
  'Manipur': {
    food: ['Eromba', 'Kangshoi', 'Chak-Hao (black rice kheer)'],
    reach: { air: 'Imphal (IMF)', rail: 'Jiribam / Dimapur nearby', road: 'Check current local travel advisories before visiting' },
    culture: 'Floating Loktak Lake ecosystem, classical Manipuri dance, handloom arts, and serene hills.',
    festivals: { 11: 'Sangai Festival' },
  },
  'Mizoram': {
    food: ['Bai', 'Sawhchiar', 'Bamboo shoot stew'],
    reach: { air: 'Lengpui Airport, Aizawl (AJL)', rail: 'Bairabi', road: 'Hill roads require ILP permit for Indian citizens' },
    culture: 'Remarkably welcoming Mizo community, steep emerald ridges, and spotless hillside towns.',
    festivals: { 3: 'Chapchar Kut' },
  },
  'Nagaland': {
    food: ['Smoked pork with bamboo shoot', 'Axone (fermented soybean)', 'Naga King Chilli chutney'],
    reach: { air: 'Dimapur (DMU)', rail: 'Dimapur Jn', road: 'Drive to Kohima (~2.5 hrs); ILP required' },
    culture: 'Vibrant Naga warrior traditions, woven shawls, Dzukou Valley treks, and celebrated Hornbill heritage.',
    festivals: { 12: 'Hornbill Festival' },
  },
  'Tripura': {
    food: ['Mui Borok', 'Gudok', 'Mosdeng Serma'],
    reach: { air: 'Agartala (IXA)', rail: 'Agartala station', road: 'NH-8 connects Assam & Tripura' },
    culture: 'Royal Ujjayanta & Neermahal water palaces, bamboo crafts, and serene heritage lakes.',
    festivals: { 10: 'Durga Puja & Neermahal Festival' },
  },
  'Haryana': {
    food: ['Bajra Roti & white butter', 'Kadhi Pakora', 'Lassi & sweet churma'],
    reach: { air: 'Delhi (DEL) or Chandigarh (IXC)', rail: 'Kurukshetra Jn, Ambala Cantt', road: 'NH-44 runs directly across the state' },
    culture: 'Ancient Mahabharata heritage around Kurukshetra paired with vibrant agrarian traditions.',
    festivals: { 12: 'International Gita Mahotsav' },
  },
  'Jharkhand': {
    food: ['Dhuska', 'Litti Chokha', 'Chilka Roti', 'Rugra mushroom curry'],
    reach: { air: 'Ranchi (IXR)', rail: 'Ranchi Jn, Hatia', road: 'Chota Nagpur plateau routes link waterfalls & forests' },
    culture: 'Verdant Chota Nagpur plateau rich in waterfalls, tribal Sohrai art, and sacred Jain hills.',
    festivals: { 3: 'Sarhul spring festival' },
  },
};

// Extra real attractions + rich overview + insider thoughts for popular cities (expands 1-spot places!)
const CITY_ENCYCLOPEDIA = {
  'Jaipur': {
    history: 'Founded in 1727 by Maharaja Sawai Jai Singh II and designed by Vidyadhar Bhattacharya on Vastu principles, Jaipur became India’s first planned walled city. It was painted terracotta pink in 1876 to welcome the Prince of Wales — earning its timeless “Pink City” identity.',
    thoughts: 'Start Amer Fort at 8:00 AM sharp before tour buses arrive, then skip midday heat for City Palace’s shaded courtyards. End the day at Nahargarh Fort 45 minutes before sunset for the widest golden panorama over the entire Pink City.',
    extraSpots: [
      { name: 'Jantar Mantar', entryFeeInr: 50, avgDurationHrs: 1.5, points: ['UNESCO World Heritage astronomical observatory (1734)', 'Home to the world’s largest stone sundial, Samrat Yantra', 'Hire a quick guide to see real-time solar tracking'] },
      { name: 'Nahargarh Fort', entryFeeInr: 50, avgDurationHrs: 2, points: ['Best panoramic sunset views over Jaipur’s old city', 'Interconnected rooms of Madhavendra Bhawan', 'Evening cafés overlooking the illuminated valley'] },
    ],
    styles: ['Heritage & Culture', 'Food & City Life', 'Family Friendly', 'Couples & Scenic', 'Solo & Backpacker'],
  },
  'Udaipur': {
    history: 'Established in 1559 by Maharana Udai Singh II after shifting the Mewar capital from Chittorgarh, Udaipur grew around interconnected artificial lakes set against the Aravalli hills — earning global acclaim as the “City of Lakes”.',
    thoughts: 'Take the late-afternoon boat across Lake Pichola to see Jag Mandir glowing amber, then dine on a quiet rooftop along Gangaur Ghat rather than crowded tourist strips.',
    extraSpots: [
      { name: 'Fateh Sagar Lake & Monsoon Palace', entryFeeInr: 30, avgDurationHrs: 2.5, points: ['Sweeping Aravalli hilltop sunset at Sajjangarh', 'Lakeside promenade ideal for evening cycling', 'Peaceful alternative to busier Lake Pichola'] },
      { name: 'Bagore Ki Haveli', entryFeeInr: 100, avgDurationHrs: 1.5, points: ['18th-century waterfront mansion with mirror work', 'Famous Dharohar Rajasthani folk dance show each evening', 'Over 100 historic rooms & puppet gallery'] },
    ],
    styles: ['Heritage & Culture', 'Couples & Scenic', 'Family Friendly', 'Food & City Life'],
  },
  'Hampi': {
    history: 'Once the magnificent 14th–16th century capital of the Vijayanagara Empire — then among the richest cities on Earth — Hampi spans over 4,100 hectares of surreal granite boulders, monolithic chariots, aqueducts, and ancient royal enclosures.',
    thoughts: 'Do not rush Hampi in one day. Rent a scooter or bicycle, cross the Tungabhadra River to Sanapur/Anegundi for quiet rice paddies, and climb Matanga Hill before dawn for a surreal sunrise over boulder ruins.',
    extraSpots: [
      { name: 'Vittala Temple & Stone Chariot', entryFeeInr: 40, avgDurationHrs: 2.5, points: ['Iconic carved granite chariot featured on ₹50 note', 'Famed 56 musical pillars echoing acoustic tones', 'Electric shuttle connects parking to the main gate'] },
      { name: 'Matanga Hill Sunrise Point', entryFeeInr: 0, avgDurationHrs: 1.5, points: ['Highest vantage point overlooking the entire UNESCO ruins', '30-minute stone-step hike best begun at 5:30 AM', 'Carry a small torch & water bottle'] },
    ],
    styles: ['Heritage & Culture', 'Adventure & Trekking', 'Solo & Backpacker', 'Nature & Hills'],
  },
  'Varanasi': {
    history: 'Among the world’s oldest continuously inhabited cities, Varanasi (Kashi) sits along a crescent bend of the sacred Ganga. For over three millennia it has anchored Indian spirituality, classical music, silk weaving, and philosophical learning.',
    thoughts: 'Experience the Ganga twice: once from a silent sunrise wooden boat watching mist lift off the ghats, and again during the electric evening Ganga Aarti at Dashashwamedh Ghat — then wander nearby alleys for kachori & malaiyyo.',
    extraSpots: [
      { name: 'Sarnath Archaeological Site', entryFeeInr: 25, avgDurationHrs: 2.5, points: ['Where Gautama Buddha delivered his first sermon', 'Towering Dhamek Stupa & peaceful deer park', 'Only 10 km north of Varanasi — ideal quiet morning trip'] },
      { name: 'Assi Ghat Morning Aarti', entryFeeInr: 0, avgDurationHrs: 1.5, points: ['Serene Subah-e-Banaras music & chanting at dawn', 'Fewer crowds than central Dashashwamedh Ghat', 'Great riverside chai spots nearby'] },
    ],
    styles: ['Spiritual & Wellness', 'Heritage & Culture', 'Food & City Life', 'Solo & Backpacker'],
  },
  'Leh': {
    history: 'Once a key Silk Route trading post linking Central Asia, Tibet, and the Indian plains, Leh rests at 3,500 m amid the stark Trans-Himalayan cold desert, crowned by the 9-story 17th-century Leh Palace and centuries-old Tibetan gompas.',
    thoughts: 'Respect the altitude: treat Day 1 as a slow café-and-acclimatization day around Leh Market and Shanti Stupa. Early mornings offer the clearest mirror reflections on Pangong Tso before afternoon winds rise.',
    extraSpots: [
      { name: 'Pangong Tso Lake', entryFeeInr: 0, avgDurationHrs: 4, points: ['High-altitude turquoise lake shifting shades through the day', 'Located at 4,225 m — carry warm windproof layers', 'Inner Line Permit required for protected zones'] },
      { name: 'Shanti Stupa & Leh Palace', entryFeeInr: 30, avgDurationHrs: 2.5, points: ['Panoramic Stok Kangri sunset view above town', 'White-domed peace pagoda built by Japanese monks', 'Short gentle hike ideal for Day 1 acclimatization'] },
    ],
    styles: ['Adventure & Trekking', 'Nature & Hills', 'Spiritual & Wellness', 'Solo & Backpacker'],
  },
  'Srinagar': {
    history: 'Cradled in the Kashmir Valley at 1,585 m, Srinagar traces roots to Emperor Ashoka’s 3rd-century BCE settlement and flourished under Mughal emperors who planted terraced gardens — Shalimar, Nishat, and Chashme Shahi — facing Dal Lake.',
    thoughts: 'Book one quiet night on a wooden houseboat on Nigeen Lake (far calmer than main Dal Lake), wake at 6:00 AM for the floating vegetable market, and pair Srinagar with a day drive to Gulmarg or Pahalgam.',
    extraSpots: [
      { name: 'Mughal Gardens (Nishat & Shalimar)', entryFeeInr: 50, avgDurationHrs: 2.5, points: ['Symmetrical Persian-style terraced gardens & fountains', 'Lush chinars glowing fiery red in October–November', 'Panoramic views across Dal Lake toward Zabarwan hills'] },
      { name: 'Pari Mahal & Hazratbal Shrine', entryFeeInr: 25, avgDurationHrs: 2, points: ['Hilltop 7-terraced observatory garden overlooking Srinagar', 'Pristine white marble lakeside shrine', 'Serene golden-hour light for photography'] },
    ],
    styles: ['Nature & Hills', 'Couples & Scenic', 'Family Friendly', 'Heritage & Culture'],
  },
  'Manali': {
    history: 'Set in the high Beas River Valley between Pir Panjal and Dhauladhar ranges, Manali evolved from an ancient shepherd village and trade halt toward Ladakh into India’s premier year-round alpine hub for culture, treks, and cafés.',
    thoughts: 'Base yourself in Old Manali or Vashisht for pine-scented quiet and wooden cafés instead of the congested Mall Road. Head up toward Solang or Atal Tunnel early morning (before 8 AM) to beat highway queues.',
    extraSpots: [
      { name: 'Hadimba Devi Temple & Cedar Forest', entryFeeInr: 0, avgDurationHrs: 1.5, points: ['Unique 1553 pagoda-style wooden shrine', 'Surrounded by towering centuries-old deodar trees', 'Tranquil early morning walk minutes from town'] },
      { name: 'Solang Valley & Atal Tunnel Route', entryFeeInr: 0, avgDurationHrs: 4, points: ['Snow sports, paragliding & cable car in peak seasons', 'Gateway drive through the 9 km Atal Tunnel into Lahaul', 'Check live BRO road updates in heavy winter'] },
    ],
    styles: ['Nature & Hills', 'Adventure & Trekking', 'Couples & Scenic', 'Family Friendly', 'Solo & Backpacker'],
  },
  'Alleppey': {
    history: 'Known as Alappuzha, this water-woven Venetian district thrived on coir weaving, spice shipping, and agricultural polders cultivated below sea level across Kuttanad — Kerala’s legendary “rice bowl”.',
    thoughts: 'For authentic charm on a fraction of houseboat cost, combine a ₹15 public SWTD ferry ride through palm-lined canals with a serene evening kayak trip through Kuttanad’s narrow village waterways.',
    extraSpots: [
      { name: 'Alappuzha Backwaters & Punnamada', entryFeeInr: 0, avgDurationHrs: 4, points: ['Traditional Kettuvallam wooden houseboat cruises', 'Venue of the iconic Nehru Trophy Snake Boat Race', 'Unforgettable paddy-field sunset reflections'] },
      { name: 'Marari Beach & Lighthouse', entryFeeInr: 20, avgDurationHrs: 2, points: ['Quiet palm-fringed shoreline 11 km from town', 'Red-and-white 1862 Alappuzha Lighthouse viewpoint', 'Relaxed seafood shacks without big-resort crowds'] },
    ],
    styles: ['Nature & Hills', 'Couples & Scenic', 'Family Friendly', 'Spiritual & Wellness'],
  },
  'Munnar': {
    history: 'Rising to 1,600 m where three mountain streams meet in the Western Ghats, Munnar was transformed in the late 1800s into lush rolling tea plantations and remains Kerala’s greenest cool-weather sanctuary.',
    thoughts: 'Skip the crowded midday viewpoints — visit Eravikulam National Park at the first morning slot for crisp mist-free Nilgiri Tahr sightings, and end with Kolukkumalai’s sunrise above the clouds.',
    extraSpots: [
      { name: 'Eravikulam National Park', entryFeeInr: 200, avgDurationHrs: 3, points: ['Protected home of endangered Nilgiri Tahr mountain goats', 'Views toward Anamudi (South India’s highest peak)', 'Closed Feb–Mar during annual calving season'] },
      { name: 'Mattupetty Dam & Tea Museum', entryFeeInr: 100, avgDurationHrs: 2.5, points: ['Live black-tea processing tour at Kannan Devan Museum', 'Echo Point & mirror-calm reservoir vistas', 'Great place to buy authentic single-estate loose tea'] },
    ],
    styles: ['Nature & Hills', 'Couples & Scenic', 'Family Friendly', 'Adventure & Trekking'],
  },
  'Visakhapatnam': {
    history: 'An ancient port hub along the Eastern Ghats and Bay of Bengal with nearby Buddhist relics (Thotlakonda, Bavikonda), Visakhapatnam (Vizag) blends naval heritage, golden coastal drives, and cool green hills toward Araku Valley.',
    thoughts: 'Do not miss the scenic glass-domed Vistadome train ride up to Araku Valley & Borra Caves, and walk RK Beach at sunrise before enjoying bamboo chicken and coastal snacks by evening.',
    extraSpots: [
      { name: 'INS Kursura Submarine Museum', entryFeeInr: 70, avgDurationHrs: 1.5, points: ['Decommissioned Indian Navy submarine preserved on RK Beach', 'South Asia’s first submarine museum', 'Guided walkthrough of torpedo & control rooms'] },
      { name: 'Rushikonda Beach & Thotlakonda', entryFeeInr: 0, avgDurationHrs: 2.5, points: ['Blue Flag certified golden crescent beach', 'Ancient hilltop Buddhist monastery complex overlooking the sea', 'Scenic Coastal Beach Road drive from Vizag'] },
    ],
    styles: ['Beaches & Coast', 'Nature & Hills', 'Family Friendly', 'Food & City Life'],
  },
  'Mumbai': {
    history: 'Formed by merging seven islands under Portuguese and British maritime rule, Mumbai grew from a spice harbor into India’s bustling financial, cultural, and cinema powerhouse layered with Victorian Gothic and Art Deco heritage.',
    thoughts: 'Take a dawn architectural walk from Kala Ghoda through Horniman Circle to Marine Drive, ride a public ferry toward Elephanta Caves, and grab Irani bun-maska before the city wakes up.',
    extraSpots: [
      { name: 'Marine Drive & Kala Ghoda', entryFeeInr: 0, avgDurationHrs: 3, points: ['UNESCO-listed Victorian Gothic & Art Deco seafront', 'Iconic “Queen’s Necklace” twilight promenade', 'Boutique art galleries, Irani cafés & CSMVS Museum'] },
      { name: 'Elephanta Caves Ferry', entryFeeInr: 250, avgDurationHrs: 4, points: ['UNESCO 6th-century rock-cut Shiva cave temples', 'Scenic 1-hour harbor ferry from Gateway of India', 'Closed on Mondays — check tide schedules'] },
    ],
    styles: ['Food & City Life', 'Heritage & Culture', 'Family Friendly', 'Solo & Backpacker'],
  },
  'Hyderabad': {
    history: 'Founded in 1591 by Muhammad Quli Qutb Shah around the Musi River and Charminar, Hyderabad flourished under the Qutb Shahi and Asaf Jahi dynasties into the legendary City of Pearls, biryani, and grand hill forts.',
    thoughts: 'Climb Golconda Fort around 4:00 PM for golden views and stay for the sound-and-light show, then walk Old City from Charminar to Chowmahalla Palace the next morning for heritage without crowds.',
    extraSpots: [
      { name: 'Golconda Fort', entryFeeInr: 50, avgDurationHrs: 3, points: ['Acoustic clap-echo citadel with 400-year fortress ramparts', 'Sweeping hilltop sunset over Deccan skyline', 'Former trading center for iconic Golconda diamonds'] },
      { name: 'Chowmahalla Palace & Salar Jung', entryFeeInr: 100, avgDurationHrs: 3, points: ['Glittering Nizam ceremonial halls & vintage car gallery', 'One of the world’s largest single-person art museums', 'Cool shaded gardens right near Charminar'] },
    ],
    styles: ['Heritage & Culture', 'Food & City Life', 'Family Friendly', 'Solo & Backpacker'],
  },
  'New Delhi': {
    history: 'Spanning seven historic capitals from Indraprastha and Mehrauli to Shahjahanabad and Lutyens’ New Delhi, the National Capital packs over 1,000 protected monuments across leafy boulevards and electric old bazaars.',
    thoughts: 'Pair Old Delhi (Red Fort, Jama Masjid & Chandni Chowk food trail) on Day 1 via Metro with South Delhi’s tranquil UNESCO belt (Qutub Minar, Humayun’s Tomb & Lodhi Garden) on Day 2.',
    extraSpots: [
      { name: 'Lodhi Garden & Khan Market', entryFeeInr: 0, avgDurationHrs: 2, points: ['Lush 90-acre park cradling 15th-century Sayyid & Lodi tombs', 'Local favorite for peaceful morning walks', 'Great cafés and independent bookshops nearby'] },
      { name: 'Jama Masjid & Old Delhi Walk', entryFeeInr: 0, avgDurationHrs: 2.5, points: ['One of India’s largest historic Mughal mosques', 'Unbeatable street food heritage along Matia Mahal & Dariba', 'Best reached via Delhi Metro Violet/Yellow Line'] },
    ],
    styles: ['Heritage & Culture', 'Food & City Life', 'Family Friendly', 'Solo & Backpacker'],
  },
};

function parseBestMonths(seasonStr = '') {
  const s = String(seasonStr).toLowerCase().replace(/[–—]/g, '-');
  const ideal = new Set();
  const segments = s.split(',').map((x) => x.trim()).filter(Boolean);

  for (const seg of segments) {
    const match = seg.match(/(jan|feb|mar|apr|may|jun|jul|aug|sept|sep|oct|nov|dec)[a-z]*\s*-\s*(jan|feb|mar|apr|may|jun|jul|aug|sept|sep|oct|nov|dec)/);
    if (match) {
      let start = MONTH_INDEX[match[1]];
      const end = MONTH_INDEX[match[2]];
      if (start && end) {
        let cur = start;
        for (let i = 0; i < 12; i++) {
          ideal.add(cur);
          if (cur === end) break;
          cur = (cur % 12) + 1;
        }
      }
    } else {
      for (const [k, v] of Object.entries(MONTH_INDEX)) {
        if (new RegExp(`\\b${k}`).test(seg)) ideal.add(v);
      }
    }
  }

  if (ideal.size === 0) {
    [10, 11, 12, 1, 2, 3].forEach((m) => ideal.add(m));
  }
  return Array.from(ideal).sort((a, b) => a - b);
}

function monthRatingForPlace(month, idealMonths, category, zone) {
  if (idealMonths.includes(month)) {
    return { status: 'Best', score: 3, label: 'Ideal' };
  }
  const prev = month === 1 ? 12 : month - 1;
  const next = month === 12 ? 1 : month + 1;
  if (idealMonths.includes(prev) || idealMonths.includes(next)) {
    return { status: 'Good', score: 2, label: 'Shoulder' };
  }
  if ((month === 7 || month === 8) && (category === 'Beach' || zone === 'Islands')) {
    return { status: 'Avoid', score: 0, label: 'Heavy Monsoon' };
  }
  if ((month === 4 || month === 5 || month === 6) && category !== 'Hill Station' && zone !== 'Northeast' && zone !== 'North') {
    return { status: 'Hot', score: 1, label: 'Hot / Off-Peak' };
  }
  return { status: 'Fair', score: 1, label: 'Off-Peak' };
}

function inferStyles(category, zone, cityEnc) {
  if (cityEnc?.styles) return cityEnc.styles;
  const map = {
    Heritage: ['Heritage & Culture', 'Family Friendly', 'Solo & Backpacker'],
    Beach: ['Beaches & Coast', 'Couples & Scenic', 'Family Friendly'],
    Nature: ['Nature & Hills', 'Couples & Scenic', 'Family Friendly'],
    'Hill Station': ['Nature & Hills', 'Couples & Scenic', 'Adventure & Trekking', 'Family Friendly'],
    Spiritual: ['Spiritual & Wellness', 'Heritage & Culture', 'Family Friendly'],
    Adventure: ['Adventure & Trekking', 'Solo & Backpacker', 'Nature & Hills'],
    Wildlife: ['Wildlife & Safari', 'Nature & Hills', 'Family Friendly'],
    City: ['Food & City Life', 'Heritage & Culture', 'Solo & Backpacker'],
  };
  const base = map[category] || ['Heritage & Culture', 'Family Friendly'];
  if (zone === 'Northeast' && !base.includes('Adventure & Trekking')) base.push('Adventure & Trekking');
  return Array.from(new Set(base));
}

function enrichPlaceGuide(place, regionName, regionZone, existingSpots = []) {
  const { lookupAtlasCity } = require('./atlas');
  const atlasCity = lookupAtlasCity(regionName, place.city);
  const reg = REGION_CULTURE[regionName] || {
    food: ['Regional thali & traditional street snacks', 'Seasonal local sweets & masala chai'],
    reach: { air: `Nearest major hub in ${regionName}`, rail: `Main rail junction serving ${place.city}`, road: 'Connected via national & state highways' },
    culture: `${place.city} showcases the living heritage, local crafts, and hospitality of ${regionName}.`,
    etiquette: 'Respect local customs, dress modestly at religious sites, and help keep natural landmarks plastic-free.',
    festivals: {},
  };
  const enc = CITY_ENCYCLOPEDIA[place.city] || null;
  const idealMonths = parseBestMonths(place.best_season || place.bestSeason);
  const seasonCalendar = MONTH_SHORT.map((name, idx) => {
    const m = idx + 1;
    const r = monthRatingForPlace(m, idealMonths, place.category, regionZone);
    return { month: m, short: name, full: MONTH_NAMES[idx], ...r, festival: reg.festivals?.[m] || null };
  });

  const mergedSpots = [...existingSpots];
  const existingNames = new Set(existingSpots.map((s) => s.name.toLowerCase()));
  // Only supplement legacy places with < 7 DB spots so Atlas cities never get duplicate [Highlight] rows
  if (mergedSpots.length < 7 && enc?.extraSpots) {
    for (const xs of enc.extraSpots) {
      if (!existingNames.has(xs.name.toLowerCase())) {
        mergedSpots.push({ id: `extra-${place.slug}-${mergedSpots.length}`, ...xs });
      }
    }
  }
  // Ensure every destination has rich practical highlights even if DB had only 1 spot
  if (mergedSpots.length < 3) {
    mergedSpots.push(
      {
        id: `auto-old-${place.slug}`,
        name: `${place.city} Old Town & Local Bazaar`,
        entryFeeInr: 0,
        avgDurationHrs: 2,
        points: [
          `Authentic walk through ${place.city}’s historic streets and craft markets`,
          `Best spot to sample ${reg.food[0]} and regional handloom souvenirs`,
          'Ideal for unhurried late-afternoon photography and people-watching',
        ],
      },
      {
        id: `auto-sunset-${place.slug}`,
        name: `${place.city} Scenic Viewpoint & Evening Promenade`,
        entryFeeInr: 0,
        avgDurationHrs: 1.5,
        points: [
          `Relaxed golden-hour overlook capturing ${regionName}’s natural landscape`,
          'Family-friendly spot with local tea stalls as temperatures cool down',
          'Arrive 30–40 minutes before sunset for the clearest light',
        ],
      }
    );
  }

  const overview = atlasCity?.overview
    || enc?.history
    || `${place.city} is a standout ${String(place.category || 'cultural').toLowerCase()} destination in ${regionName} (${regionZone} India). Known for ${mergedSpots.slice(0, 3).map((s) => s.name).join(', ')}, it combines distinctive local architecture, cuisine (${reg.food[0]}), and authentic regional character best experienced during ${place.best_season || place.bestSeason}.`;

  const insiderThoughts = atlasCity?.thoughts
    || enc?.thoughts
    || `Spend ${place.recommended_days || place.recommendedDays || 2} unhurried days in ${place.city} during ${place.best_season || place.bestSeason} rather than rushing. Start major outdoor sights before 9 AM for calm lighting and lighter crowds, linger over lunch for ${reg.food[0]}, and leave your final evening open for the local market & sunset viewpoint.`;

  return {
    overview,
    idealMonths,
    seasonCalendar,
    styles: inferStyles(place.category, regionZone, enc),
    food: reg.food,
    howToReach: reg.reach,
    culture: reg.culture,
    etiquette: reg.etiquette,
    insiderThoughts,
    festivals: reg.festivals || {},
    spots: mergedSpots,
    travelTips: [
      `Ideal stay: ${place.recommended_days || place.recommendedDays || 2}–${(place.recommended_days || place.recommendedDays || 2) + 1} days at a relaxed pace.`,
      `Peak comfortable months: ${idealMonths.map((m) => MONTH_SHORT[m - 1]).join(', ')}.`,
      reg.etiquette,
      `Typical self-guided daily expenses average ~₹${Number(place.avg_daily_cost_inr || place.avgDailyCostInr || 3000).toLocaleString('en-IN')} (not a fixed package — adjust freely to homestays, hostels, or boutique hotels).`,
    ],
  };
}

module.exports = {
  MONTH_NAMES,
  MONTH_SHORT,
  TOURISM_STYLES,
  REGION_CULTURE,
  parseBestMonths,
  monthRatingForPlace,
  enrichPlaceGuide,
};
