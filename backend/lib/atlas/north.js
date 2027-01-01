/**
 * TourHub Atlas — North India (9 Regions, 90 Cities/Zones, 720 Curated Spots)
 * Regions: Delhi, Haryana, Himachal Pradesh, Jammu & Kashmir, Ladakh,
 *          Punjab, Uttarakhand, Uttar Pradesh, Chandigarh
 */

const REGIONS = {
  'Delhi': [
    {
      city: 'Connaught Place / Central Delhi',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 28.6315,
      lng: 77.2167,
      overview: 'Designed by Robert Tor Russell in 1933 as the Georgian-style commercial heart of Lutyens’ New Delhi, Connaught Place (Rajiv Chowk) radiates outward in concentric white-colonnaded circles named after the Duke of Connaught. Anchoring the capital’s business, dining, and transit spine, the district bridges colonial-era arcades with historic observatories, bustling underground bazaars, and landmark shrines.',
      thoughts: 'Loop the Inner Circle around dusk when the colonnades glow warmly and street life peaks, then duck into Janpath or Bengali Market for dinner. Skip peak Friday evening traffic by exiting directly from Rajiv Chowk Metro.',
      spots: [
        {
          name: 'Connaught Place Inner & Outer Circle',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Completed in 1933, modelled after Bath’s Royal Crescent in England',
            'Central Park hosts a 207-foot Indian national flag visible across the plaza',
            'Houses iconic heritage cafés, bookstores, flagship showrooms, and art deco cinemas'
          ]
        },
        {
          name: 'Bangla Sahib Gurudwara',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic 17th-century Sikh shrine linked to the eighth Guru, Guru Har Krishan',
            'Features a shimmering golden dome and the sacred Sarovar healing pond',
            'Community langar kitchen serves tens of thousands of free meals daily'
          ]
        },
        {
          name: 'Hanuman Mandir (Prachin, CP)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Believed to be one of five ancient temples dating to the Mahabharata era',
            'Listed in the Guinness World Records for non-stop 24-hour chanting since 1964',
            'Lively adjacent lanes sell traditional glass bangles, mehendi, and prasad'
          ]
        },
        {
          name: 'Palika Bazaar & Janpath Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Palika Bazaar is an underground air-conditioned market with nearly 380 shops',
            'Janpath’s open-air stalls specialize in silver jewelry, leather, textiles, and souvenirs',
            'Polite bargaining is expected at street-facing Tibetan and Gujarati craft kiosks'
          ]
        },
        {
          name: 'Jantar Mantar',
          type: 'Heritage & Fort',
          entryFeeInr: 25,
          avgDurationHrs: 1.5,
          points: [
            'Built in 1724 by Maharaja Jai Singh II of Jaipur as a naked-eye observatory',
            'Houses 13 giant masonry instruments including the Samrat Yantra sundial',
            'Designed to track celestial tables and predict planetary movements accurately'
          ]
        },
        {
          name: 'Agrasen ki Baoli',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'ASI-protected 14th-century stepwell descending 108 dramatic stone steps',
            'Tucked quietly off Hailey Road behind modern glass high-rises',
            'Three-tiered arched walls create cool shade and striking symmetrical geometry'
          ]
        },
        {
          name: 'Birla Mandir (Laxminarayan Temple)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Inaugurated by Mahatma Gandhi in 1939 with a mandate welcoming all castes',
            'Grand red-sandstone and white-marble complex spanning 7.5 acres near Mandir Marg',
            'Dedicated to Lord Vishnu and Goddess Lakshmi with landscaped fountain gardens'
          ]
        },
        {
          name: 'Bengali Market & Khan Chacha Belt',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '1930s culinary enclave renowned for golgappe, raj kachori, and Bengali sweets',
            'Historic sweet shops like Nathu’s and Bengali Sweet House anchor the roundabout',
            'Classic late-evening hangout paired easily with a post-dinner Mandi House stroll'
          ]
        }
      ]
    },
    {
      city: 'Old Delhi',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 28.6562,
      lng: 77.2410,
      overview: 'Founded in 1639 by Mughal emperor Shah Jahan as Shahjahanabad, Old Delhi is a dense walled-city labyrinth of sandstone forts, towering mosques, carved havelis, and century-old wholesale bazaars. Its bustling lanes preserve Mughlai culinary lineages, spice trade networks, and Indo-Islamic craftsmanship that have operated continuously for nearly four centuries.',
      thoughts: 'Arrive by 7 AM before shops shutter open to photograph Jama Masjid and Chandni Chowk in soft light, then ride a cycle rickshaw between spice warehouses. Go hungry—Paranthe Wali Gali and Karim’s reward slow grazing.',
      spots: [
        {
          name: 'Red Fort (Lal Qila)',
          type: 'Face of the City',
          entryFeeInr: 50,
          avgDurationHrs: 2.5,
          points: [
            'UNESCO World Heritage citadel constructed by Shah Jahan between 1638 and 1648',
            'Red sandstone ramparts stretch over 2 km and host India’s Independence Day address',
            'Houses Diwan-i-Aam, Diwan-i-Khas, Rang Mahal, and the 1857 Rebellion Museum'
          ]
        },
        {
          name: 'Jama Masjid',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'One of India’s largest mosques, completed in 1656 with capacity for 25,000 worshippers',
            'Courtyard paved in red sandstone with three massive gateways and twin 40 m minarets',
            'Modest clothing is required; southern minaret climb offers sweeping Old Delhi vistas'
          ]
        },
        {
          name: 'Shri Digambar Jain Lal Mandir',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Oldest Jain temple in Delhi, originally established in 1656 opposite the Red Fort',
            'Distinctive red-sandstone facade with gilded carvings and peaceful marble sanctums',
            'Houses the renowned Jain Birds Hospital treating injured birds free of charge'
          ]
        },
        {
          name: 'Chandni Chowk & Omaxe Chowk Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Redeveloped pedestrian heritage boulevard lined with bridalwear and jewelry flagships',
            'Omaxe Chowk adds a modern heritage-styled mall with a vast Old Delhi food court',
            'Famous Dariba Kalan (silver) and Kinari Bazaar (wedding trims) branch directly off it'
          ]
        },
        {
          name: 'Gauri Shankar Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Revered 800-year-old Shaivite shrine rebuilt in 1761 by Maratha soldier Apa Ganga Dhar',
            'Features a sacred brown lingam encircled by silver serpents and brass bells',
            'Draws heavy pilgrim crowds every Monday and during Maha Shivaratri'
          ]
        },
        {
          name: 'Khari Baoli Spice Market',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Asia’s largest wholesale spice market operating since the 17th century',
            'Stacks of saffron, Kashmiri chilies, dry fruits, and teas perfume narrow lanes',
            'Gadodia Market rooftop terrace grants iconic panoramic views of Fatehpuri Mosque'
          ]
        },
        {
          name: 'Sis Ganj Sahib Gurudwara',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Built in 1783 marking the martyrdom site of Guru Tegh Bahadur in 1675',
            'Serene white-marble prayer hall stands prominently on the main Chandni Chowk spine',
            'Welcomes visitors of all faiths with round-the-clock kirtan and community langar'
          ]
        },
        {
          name: 'Mirza Ghalib Ki Haveli',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Restored 19th-century Ballimaran residence of legendary Urdu poet Mirza Ghalib',
            'Displays calligraphy panels, period manuscripts, replica sherwanis, and life-size portraits',
            'Tucked within quiet alleys near classic kabab eateries and haveli guesthouses'
          ]
        }
      ]
    },
    {
      city: 'New Delhi / India Gate',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 28.6129,
      lng: 77.2295,
      overview: 'Planned by British architects Edwin Lutyens and Herbert Baker and inaugurated in 1931, this monumental ceremonial zone forms the leafy administrative heart of India. Wide tree-lined avenues, sandstone ministries, sweeping lawns along Kartavya Path, and world-class national museums showcase the nation’s architectural ambition and constitutional history.',
      thoughts: 'Walk Kartavya Path from Vijay Chowk toward India Gate after sunset when the sandstone facade and fountains illuminate dramatically. Pre-book online slots for Rashtrapati Bhavan’s Amrit Udyan or circuit tours.',
      spots: [
        {
          name: 'India Gate & Kartavya Path',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            '42-metre triumphal arch designed by Edwin Lutyens commemorating over 70,000 soldiers',
            'Adjacent National War Memorial honors fallen Indian armed forces personnel since 1947',
            'Renovated Kartavya Path promenade offers manicured lawns, canals, and evening lighting'
          ]
        },
        {
          name: 'Rashtrapati Bhavan & Amrit Udyan',
          type: 'Heritage & Fort',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Official residence of the President of India with 340 rooms across a 330-acre estate',
            'Harmonizes classical European columns with Indian chhatris, jaalis, and sandstone domes',
            'Amrit Udyan (Mughal Gardens) opens annually in late winter with thousands of tulips'
          ]
        },
        {
          name: 'National Museum, Janpath',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 2.5,
          points: [
            'Houses over 200,000 artifacts spanning 5,000 years of Indian civilization',
            'Highlights include the Indus Valley Dancing Girl, Buddhist relics, and Chola bronzes',
            'Well-curated miniature painting, arms, armor, and Silk Road galleries'
          ]
        },
        {
          name: 'Sacred Heart Cathedral',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Prominent Roman Catholic cathedral designed by Henry Medd and consecrated in 1935',
            'Built in crisp Italian-inspired red-brick and white-plaster columns with tall arches',
            'Peaceful courtyard shines during Midnight Mass and Christmas celebrations'
          ]
        },
        {
          name: 'Khan Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Upscale U-shaped market founded in 1951 and consistently ranked among India’s priciest high streets',
            'Renowned for independent bookstores like Bahrisons, boutiques, and global restaurants',
            'Combines artisan bakeries, specialty coffee roasters, and designer homeware stores'
          ]
        },
        {
          name: 'Lodhi Garden',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '90-acre heritage park dotted with 15th-century Sayyid and Lodi dynasty stone tombs',
            'Features Mohammed Shah’s Tomb, Bara Gumbad, Sheesh Gumbad, and Athpula bridge',
            'Delhi’s favorite morning walking track framed by ancient banyans and rose beds'
          ]
        },
        {
          name: 'Pracheen Bhairon Mandir (Pragati Maidan)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Centuries-old temple dedicated to Kilkari Baba Bhairon near the historic Purana Qila',
            'Deeply intertwined with local folklore and Pandava traditions of Indraprastha',
            'Draws steady weekend queues and sits minutes from the National Crafts Museum'
          ]
        },
        {
          name: 'National Gallery of Modern Art (NGMA)',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 2,
          points: [
            'Housed inside the stately former Jaipur House near the India Gate hexagon',
            'Showcases works by Raja Ravi Varma, Amrita Sher-Gil, Jamini Roy, and M.F. Husain',
            'Shady sculpture garden and quiet museum café offer a serene afternoon break'
          ]
        }
      ]
    },
    {
      city: 'South Delhi / Mehrauli',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 28.5245,
      lng: 77.1855,
      overview: 'Mehrauli is one of Delhi’s oldest continuously inhabited settlements, preserving architectural layers from the 11th-century Tomar Rajputs through the Delhi Sultanate and Mughal eras. Framed by the rocky Aravalli Ridge and lush archaeological parks, South Delhi balances UNESCO monuments with boutique couture courtyards and spiritual retreats.',
      thoughts: 'Pair an early-morning Qutub Minar visit with a walk into Mehrauli Archaeological Park while light slants across Jamali Kamali. Reserve a rooftop lunch overlooking the illuminated minaret from Kalka Das Marg.',
      spots: [
        {
          name: 'Qutub Minar Complex',
          type: 'Face of the City',
          entryFeeInr: 40,
          avgDurationHrs: 2,
          points: [
            '72.5-metre UNESCO World Heritage brick minaret begun in 1192 by Qutb-ud-din Aibak',
            'Surrounded by Quwwat-ul-Islam Mosque, Alai Darwaza, and carved Sultanate ruins',
            'Features the 4th-century Gupta-era Iron Pillar famed for resisting rust for 1,600 years'
          ]
        },
        {
          name: 'Chhatarpur Temple (Sri Adya Katyayani)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sprawling 70-acre marble and stone temple complex founded in 1974 by Sant Nagpal',
            'Blends North Indian Nagara and South Indian Dravidian temple architecture',
            'Dedicated primarily to Goddess Katyayani with towering 101-foot Hanuman statue nearby'
          ]
        },
        {
          name: 'Yogmaya Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Ancient shrine dedicated to Goddess Yogmaya, sister of Lord Krishna, rebuilt in the 1800s',
            'Central focus of Delhi’s historic interfaith Phool Walon Ki Sair floral festival',
            'Sits just 300 metres west of the Qutub Minar complex inside quiet Mehrauli lanes'
          ]
        },
        {
          name: 'Ambience Mall Vasant Kunj',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Major South Delhi shopping destination sitting adjacent to DLF Promenade and Emporio',
            'Houses international fashion labels, multiplex cinema, and global dining outlets',
            'Forms the bustling modern retail cluster serving Mehrauli, Chattarpur, and Vasant Kunj'
          ]
        },
        {
          name: 'Mehrauli Archaeological Park',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            '200-acre forest park preserving over 100 Sultanate, Mughal, and British monuments',
            'Highlights include Jamali Kamali Mosque, Balban’s Tomb, and Rajon ki Baoli stepwell',
            'Relatively uncrowded green corridor ideal for guided heritage photography walks'
          ]
        },
        {
          name: 'One Style Mile & Ambawatta One',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Restored colonial-era havelis repurposed into India’s premier bridal couture district',
            'Home to flagship studios of designers like Sabyasachi, Rohit Bal, and Manish Malhotra',
            'Open-air terrace cafés offer direct sunset views of the Qutub Minar spire'
          ]
        },
        {
          name: 'Garden of Five Senses',
          type: 'Nature & Viewpoint',
          entryFeeInr: 35,
          avgDurationHrs: 1.5,
          points: [
            '20-acre landscaped park in Said-ul-Ajaib designed to stimulate sight, sound, and scent',
            'Includes Mughal-style khas bagh water channels, rock sculptures, and amphitheatre',
            'Hosts seasonal flower festivals, night markets, and open-air cultural concerts'
          ]
        },
        {
          name: 'Ahinsa Sthal',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Tranquil hilltop Jain shrine anchored by a 13.5-foot monolithic granite Mahavira statue',
            'Weighing roughly 30 tonnes, the idol overlooks the dense canopy of Mehrauli',
            'Maintains an exceptionally serene atmosphere with distant views of Qutub Minar'
          ]
        }
      ]
    },
    {
      city: 'Saket',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 28.5244,
      lng: 77.2066,
      overview: 'Saket is a contemporary South Delhi residential and commercial hub anchored by the sprawling District Centre and bordered by medieval monuments like Khirki Masjid. Renowned for Delhi’s premier luxury malls, artisan coffee lanes, and cultural institutions, it effortlessly blends sleek urban retail with quiet heritage corners.',
      thoughts: 'Spend your morning exploring Khirki village’s medieval mosque and Saidulajab cafés, then beat the afternoon heat inside Select Citywalk. Champa Gali lights up charmingly with fairy lights after 6 PM.',
      spots: [
        {
          name: 'Select Citywalk',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Flagship 1.3-million-sq-ft upscale mall defining Saket’s contemporary identity',
            'Anchored by an open-air landscaped plaza hosting concerts, flea markets, and seasonal decor',
            'Pairs global luxury and high-street fashion brands with IMAX cinema and fine dining'
          ]
        },
        {
          name: 'DLF Avenue & MGF Metropolitan Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Directly interconnected retail complex forming Delhi’s largest walkable mall cluster',
            'Commons at DLF Avenue offers trendy Pan-Asian, bakery, and craft-food restaurants',
            'Features curated pop-up boutiques, bookshops, and family entertainment zones'
          ]
        },
        {
          name: 'Kalkaji Mandir (Nearby Saket Corridor)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Venerable Shakti temple dedicated to Goddess Kali serving South Delhi for centuries',
            'Built with a distinctive 12-sided pyramidal marble structure representing the zodiac',
            'Draws massive pilgrim gatherings during the spring and autumn Navratri festivals'
          ]
        },
        {
          name: 'ISKCON Temple East of Kailash',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Grand hilltop Sri Sri Radha Parthasarathi complex inaugurated in 1998',
            'Houses the multimedia Glory of India Vedic Cultural Museum and Govinda’s restaurant',
            'Noted for uplifting evening arati, sandstone shikharas, and tranquil courtyards'
          ]
        },
        {
          name: 'Khirki Masjid',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Unusual fortified Tughlaq-era mosque built around 1380 by Khan-i-Jahan Junan Shah',
            'Features four symmetrical inner courtyards, 89 domes, and pierced stone khirki lattices',
            'Surrounded by the lively urban village lanes and creative studios of Khirki Extension'
          ]
        },
        {
          name: 'Lotus Temple (Bahá’í House of Worship)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Award-winning marble temple completed in 1986 shaped like 27 unfolding lotus petals',
            'Open to people of every faith for silent prayer surrounded by nine reflecting pools',
            'One of Delhi’s most photographed architectural icons roughly 15 minutes from Saket'
          ]
        },
        {
          name: 'Champa Gali',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Tucked-away cobbled lane in Saidulajab transformed into a bohemian café alley',
            'Packed with indie coffee roasters, crêperies, craft shops, and live acoustic sets',
            'Located a quick walk from Saket Metro Gate 2 and best enjoyed at dusk'
          ]
        },
        {
          name: 'Max Park & Saket District Sports Complex',
          type: 'Lake/Park',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Green lungs serving Saket with jogging tracks, manicured lawns, and shaded benches',
            'Sports complex hosts tennis, squash, badminton, and Olympic-standard fitness facilities',
            'Provides a calm breather between busy mall runs and South Delhi sightseeing'
          ]
        }
      ]
    },
    {
      city: 'Hauz Khas',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 28.5494,
      lng: 77.2001,
      overview: 'Hauz Khas takes its name from the massive 13th-century royal water reservoir built by Alauddin Khalji and expanded into a famed medieval madrasa complex by Firoz Shah Tughlaq. Today, its sandstone lakeside domes coexist directly beside Delhi’s trendiest pedestrian village of art galleries, vinyl bars, vintage boutiques, and leafy Deer Park trails.',
      thoughts: 'Enter the monument grounds via Deer Park early in the morning to watch peacocks roam mist-covered lawns before the village cafés wake up. Stay on a lakeside balcony for golden hour over the reservoir.',
      spots: [
        {
          name: 'Hauz Khas Fort & Royal Tank',
          type: 'Face of the City',
          entryFeeInr: 25,
          avgDurationHrs: 2,
          points: [
            'Includes the 14th-century madrasa, domed tomb of Firoz Shah Tughlaq, and pillared pavilions',
            'Overlooks the restored medieval reservoir flanked by reeds, turtles, and migratory ducks',
            'Dramatic arched stone corridors provide some of Delhi’s finest portrait framing'
          ]
        },
        {
          name: 'Hauz Khas Village & Aurobindo Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Pedestrian enclave packed with indie fashion labels, antique rugs, and art galleries',
            'Adjacent Green Park and Aurobindo Market serve everyday apparel and artisan goods',
            'Vibrant nightlife hub lined with rooftop lounges and live-music listening rooms'
          ]
        },
        {
          name: 'Shri Jagannath Temple (Hauz Khas)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Peaceful Kalinga-style white temple built by Delhi’s Odia community in 1969',
            'Enshrines wooden idols of Lord Jagannath, Balabhadra, and Subhadra',
            'Major focal point for Delhi’s grand annual Rath Yatra chariot procession'
          ]
        },
        {
          name: 'Uttara Swami Malai Temple (Malai Mandir)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Granite Chola-style hilltop shrine in R.K. Puram just minutes from Hauz Khas',
            'Dedicated to Lord Murugan with intricate gopuram towers and serene stone pillars',
            'Authentic South Indian temple atmosphere known for quiet morning abhishekams'
          ]
        },
        {
          name: 'Deer Park',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Expansive wooded park connecting Hauz Khas Village with Safdarjung Enclave',
            'Home to peacocks, guinea pigs, painted storks, and tranquil lily-covered ponds',
            'Popular sunrise trail for runners, birdwatchers, and landscape photographers'
          ]
        },
        {
          name: 'Chor Minar',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Distinctive 13th-century circular tower pierced by 225 recessed cavities',
            'Built during the Khalji dynasty and surrounded by quiet residential park lawns',
            'Easy 10-minute detour illustrating lesser-known chapters of Sultanate Delhi'
          ]
        },
        {
          name: 'NIFT Campus & Shahpur Jat Corridor',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Neighboring urban village transformed into a labyrinth of young designer ateliers',
            'Combines handloom boutiques, jewelry workshops, and cozy neighborhood cafés',
            'Great shopping alternative to commercial malls for bespoke ethnic wear'
          ]
        },
        {
          name: 'Rose Garden & District Park',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Well-tended floral garden adjoining the IIT Delhi campus boundary',
            'Peaks in January–March when dozens of heirloom rose cultivars bloom together',
            'Shaded stone gazebos make it a peaceful afternoon reading spot'
          ]
        }
      ]
    },
    {
      city: 'Nizamuddin',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 28.5914,
      lng: 77.2507,
      overview: 'Centered on the 14th-century shrine of Sufi saint Hazrat Nizamuddin Auliya, this atmospheric central-south neighborhood is an extraordinary crucible of Mughal architecture and living poetry. Within two square kilometres lie UNESCO garden tombs, medieval baolis, Qawwali courtyards, and the stately Purana Qila on ancient Indraprastha mounds.',
      thoughts: 'Visit Humayun’s Tomb at sunrise when sandstone glows amber and crowds are thin, then return to Nizamuddin Dargah on a Thursday evening for hypnotic live Qawwali chanting. Sunder Nursery makes an effortless picnic bridge between the two.',
      spots: [
        {
          name: 'Humayun’s Tomb',
          type: 'Face of the City',
          entryFeeInr: 40,
          avgDurationHrs: 2,
          points: [
            'UNESCO World Heritage garden-tomb built in 1569–70, inspiring the later Taj Mahal',
            'Set within India’s first monumental Charbagh Persian-style walled water garden',
            'Adjacent Isa Khan’s octagonal tomb showcases intricate glazed-tile craftsmanship'
          ]
        },
        {
          name: 'Hazrat Nizamuddin Dargah',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered marble mausoleum of 14th-century Chishti Sufi saint Nizamuddin Auliya',
            'Houses the nearby tomb of legendary musician and poet Amir Khusrau',
            'Thursday evening Qawwali sessions draw devotees, scholars, and travellers worldwide'
          ]
        },
        {
          name: 'Sunder Nursery',
          type: 'Lake/Park',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            '90-acre restored heritage park containing 15 monuments including six UNESCO sites',
            'Hosts over 300 tree species, butterfly gardens, amphitheatre, and weekend farmers’ markets',
            'Linked directly to Humayun’s Tomb via lush marble-lined water channels'
          ]
        },
        {
          name: 'Lajpat Nagar Central Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Sprawling historic market near Nizamuddin famed for ethnicwear, fabrics, and footwear',
            'Packed with dupatta dyers, bridal tailors, home decor lanes, and budget boutiques',
            'Dolma Aunty’s momos and Sindhi corner chaat are beloved street-food landmarks'
          ]
        },
        {
          name: 'Purana Qila (Old Fort)',
          type: 'Heritage & Fort',
          entryFeeInr: 30,
          avgDurationHrs: 2,
          points: [
            '16th-century citadel constructed by Humayun and Sher Shah Suri atop ancient ruins',
            'Contains the elegant Qila-i-Kuhna Mosque and the octagonal Sher Mandal library',
            'Evening boating and sound-and-light shows revive Delhi’s earliest settlement myths'
          ]
        },
        {
          name: 'Kilokari & Sai Baba Mandir (Lodhi Road)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Prominent white-marble Shirdi Sai Baba temple anchoring nearby Lodhi Road',
            'Draws immense peaceful queues every Thursday coinciding with Sufi pilgrimage day',
            'Spotlessly maintained complex serving free afternoon prasad meals'
          ]
        },
        {
          name: 'Nizamuddin Baoli',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Restored 14th-century working stepwell still fed by natural underground springs',
            'Built in 1321 alongside the saint’s hospice and surrounded by arched living quarters',
            'Offers an intimate glimpse of community-led Aga Khan Trust conservation'
          ]
        },
        {
          name: 'Nizamuddin Basti Food Lane',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Vibrant evening lane famous for seekh kebabs, nihari, sheermal, and phirni',
            'Historic eateries like Ghalib Kabab Corner serve charcoal-grilled classics till late',
            'Fragrant rose-petal stalls and attar perfumers line the approach to the shrine'
          ]
        }
      ]
    },
    {
      city: 'Dwarka',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 28.5921,
      lng: 77.0460,
      overview: 'Developed in southwest Delhi as one of Asia’s largest planned residential sub-cities, Dwarka features wide grid boulevards, manicured sector parks, modern convention hubs, and grand contemporary temples. Its proximity to Indira Gandhi International Airport and Yashobhoomi makes it a polished urban gateway with strong cultural and retail energy.',
      thoughts: 'Time your visit around evening arati at ISKCON Sector 13, then grab dinner at Vegas Mall’s outdoor dining terrace. If attending a show at Yashobhoomi, take the Airport Express Metro for zero traffic.',
      spots: [
        {
          name: 'Vegas Mall, Sector 14',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Premier lifestyle and shopping landmark anchoring Dwarka’s modern civic skyline',
            'Features a grand open-air courtyard, 12-screen PVR Superplex, and major fashion labels',
            'Popular evening hub for families with international restaurants and rooftop cafés'
          ]
        },
        {
          name: 'ISKCON Temple Dwarka (Sector 13)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Magnificent Sri Sri Rukmini Dwarkadhish shrine known for intricate marble reliefs',
            'Hosts lively daily kirtans, spiritual seminars, and a popular Govinda’s dining hall',
            'Spacious courtyard and illuminated night facade draw visitors across West Delhi'
          ]
        },
        {
          name: 'Dada Dev Mandir (Palam)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic village deity temple revered across twelve traditional Palam-area villages',
            'Serene red-and-white shrine centered on centuries-old community rituals',
            'Particularly vibrant during the annual Dada Dev fair and seasonal harvests'
          ]
        },
        {
          name: 'Pacific D21 Mall (Sector 21)',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Conveniently integrated with Dwarka Sector 21 Metro & Airport Express terminus',
            'Combines fashion outlets, multi-cuisine food court, and family arcade games',
            'Ideal stopover for transit travellers heading toward IGI Airport terminals'
          ]
        },
        {
          name: 'Dwarka Baoli (Lohari Baoli)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Restored 16th-century Lodi-era stone stepwell tucked inside Sector 12',
            'Features narrow arched descending stairs reflecting pre-urban village heritage',
            'Maintained as a quiet neighborhood heritage pocket off modern high-rises'
          ]
        },
        {
          name: 'Yashobhoomi (IICC Sector 25)',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'India’s colossal state-of-the-art convention and exhibition centre opened in 2023',
            'Architectural showcase with a 6,000-seat auditorium and sweeping LED facade',
            'Hosts international expos, cultural festivals, and major design summits'
          ]
        },
        {
          name: 'Bharat Vandana Park (Sector 20)',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Massive 220-acre flagship urban park themed around a lotus-petal layout',
            'Includes walking trails, ornamental lakes, ecological forests, and play zones',
            'Designed as southwest Delhi’s premier sustainable recreation landscape'
          ]
        },
        {
          name: 'Ramphal Chowk Market (Sector 7)',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Dwarka’s liveliest high-street market pulsing with street snacks and boutiques',
            'Famous locally for Amritsari kulchas, tandoori momos, chaat, and bakery treats',
            'Buzzing after 5 PM with students, shoppers, and local neighborhood families'
          ]
        }
      ]
    },
    {
      city: 'Rohini',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 28.7041,
      lng: 77.1025,
      overview: 'Planned in northwest Delhi during the 1980s, Rohini evolved into a lively self-contained urban hub celebrated for sprawling Japanese-inspired gardens, vibrant amusement parks, modern malls, and large community temples. It serves as the primary leisure and retail corridor for North-West Delhi families.',
      thoughts: 'Visit Japanese Park around dawn for calm reflections across its lotus lake, then save late afternoon for Adventure Island rides and Metro Walk shopping. Weekdays keep queue times far shorter.',
      spots: [
        {
          name: 'Adventure Island & Metro Walk Mall',
          type: 'Face of the City',
          entryFeeInr: 550,
          avgDurationHrs: 3.5,
          points: [
            '62-acre amusement park paired directly with an open-air lakeside shopping mall',
            'Features roller coasters, water splash rides, and a calm central promenade',
            'Linked seamlessly to Rithala Metro station for effortless weekend access'
          ]
        },
        {
          name: 'Swarn Jayanti Park (Japanese Park)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Expansive 250-acre green oasis spanning multiple tranquil boating lakes',
            'Features jogging loops, lush rose plots, bamboo groves, and landscaped mounds',
            'North-West Delhi’s favorite morning wellness and birdwatching retreat'
          ]
        },
        {
          name: 'Shri Hanuman Mandir / Sai Dham (Rohini)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Prominent neighborhood spiritual hub in Sector 13–14 drawing devoted crowds',
            'Spotless marble halls host daily bhajans, evening arati, and community charity drives',
            'Especially bustling on Tuesdays, Thursdays, and major Hindu festivals'
          ]
        },
        {
          name: 'ISKCON Temple Rohini (Sector 25)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Serene Sri Sri Radha Madhav complex offering spiritual classes and vibrant kirtan',
            'Hosts large Janmashtami celebrations and wholesome sattvic prasad distribution',
            'Clean, well-organized grounds welcoming families from across North Delhi'
          ]
        },
        {
          name: 'Unity One Mall (Rohini West)',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Modern multi-level mall situated beside Rohini West Metro station',
            'Combines leading apparel brands, Cinepolis multiplex, and varied dining court',
            'Clean air-conditioned hangout ideal during Delhi’s hot summer afternoons'
          ]
        },
        {
          name: 'Coronation Park (Nearby Burari Road)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic memorial ground where the grand Delhi Durbars of 1877, 1903, and 1911 occurred',
            'Contains the towering Coronation Obelisk and relocated British-era statues',
            'Quiet open parkland rarely crowded even on weekends'
          ]
        },
        {
          name: 'Dilli Haat Pitampura',
          type: 'Museum & Culture',
          entryFeeInr: 30,
          avgDurationHrs: 2,
          points: [
            '7-acre crafts village showcasing rotating Indian handloom artisans and folk performances',
            'Anchored by a scenic amphitheatre and regional cuisine food stalls',
            'Noticeably quieter and roomier than the original INA Dilli Haat'
          ]
        },
        {
          name: 'M2K & Sector 7–8 Street Food Hub',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Famous local food strip packed with North Indian chaat, momos, and dessert kiosks',
            'Known for late-evening kulhad chai, chole bhature, and Punjabi tikkas',
            'Pairs easily with an evening movie at the adjacent M2K multiplex complex'
          ]
        }
      ]
    },
    {
      city: 'Karol Bagh / Rajendra Place',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 28.6519,
      lng: 77.1909,
      overview: 'Positioned right between Old and New Delhi, Karol Bagh grew rapidly after Partition as a powerhouse commercial district known for gold jewelry, bridalwear, electronics, and iconic Punjabi food. Its skyline is crowned by a towering 108-foot statue of Lord Hanuman rising directly above the busy metro viaduct.',
      thoughts: 'Take the Blue Line to Karol Bagh for immediate views of the giant Hanuman idol, then walk Ajmal Khan Road in late afternoon when the pedestrianized avenue buzzes. Leave extra room for chole bhature at Om Corner.',
      spots: [
        {
          name: '108-Foot Sankat Mochan Hanuman Dham',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Monumental 108-foot saffron Hanuman statue inaugurated in 2007 above Pusa Road',
            'Dramatic entrance shaped like a giant open-mouthed demon leading into the sanctum',
            'Iconic landmark seen by millions of commuters on Delhi Metro’s Blue Line'
          ]
        },
        {
          name: 'Ajmal Khan Road & Gaffar Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Pedestrianized century-old high street lined with bridal showrooms and heritage jewelers',
            'Gaffar Market is Delhi’s famed bazaar for mobile repairs, gadgets, and accessories',
            'Bank Street houses one of North India’s highest concentrations of gold showrooms'
          ]
        },
        {
          name: 'Jhandewalan Devi Mandir',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Venerable Shakti temple dedicated to Goddess Aadi Shakti overlooking the Ridge',
            'Renowned for massive dawn queues and elaborate floral arches during Navratri',
            'Houses both an upper sanctum and a subterranean original shrine chamber'
          ]
        },
        {
          name: 'Bhuli Bhatiyari Ka Mahal',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            '14th-century Tughlaq-era hunting lodge tucked quietly inside the Central Ridge forest',
            'Built by Firoz Shah Tughlaq overlooking what was once a royal embankment lake',
            'Atmospheric stone ruins framed by banyan roots and woodland birdsong'
          ]
        },
        {
          name: 'Pusa / Central Ridge Reserve Forest',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Protected extension of the ancient Aravalli range forming Central Delhi’s green lung',
            'Home to nilgai, peacocks, mongoose, and over a hundred native bird species',
            'Shaded winding trails provide surprising wilderness steps from urban traffic'
          ]
        },
        {
          name: 'Gurudwara Nanak Piao / Banga Area Shrines',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic neighborhood gurudwara tradition anchoring local Punjabi community life',
            'Reveres the teaching of selfless service through daily kirtan and free langar',
            'Offers a calm, spotless marble respite amid Karol Bagh’s energetic bazaars'
          ]
        },
        {
          name: 'Roshan Di Kulfi & Om Corner Belt',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Roshan Di Kulfi has served faluda-topped kulfi and chole bhature since 1954',
            'Nearby Ganesh serves iconic crispy fried fish and winter masala street treats',
            'Classic Old-School Delhi food trail concentrated within three walkable blocks'
          ]
        },
        {
          name: 'Rajendra Place & Talkatora Garden',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Talkatora Garden nearby is a historic Mughal-era garden known for Maratha skirmish history',
            'Expansive lawns, fountains, and indoor stadium host concerts and flower shows',
            'Links Rajendra Place business towers seamlessly back toward Lutyens’ Delhi'
          ]
        }
      ]
    }
  ],

  'Haryana': [
    {
      city: 'Gurugram',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 28.4595,
      lng: 77.0266,
      overview: 'Transformed since the 1990s from agricultural villages into India’s Millennium City, Gurugram pairs glittering Fortune 500 glass towers and rapid metro loops with Aravalli biodiversity parks and revered folk shrines. Its CyberHub dining promenade, monumental malls, and proximity to Sultanpur wetlands define modern NCR leisure.',
      thoughts: 'Grab dinner and craft brews under the canopy of DLF CyberHub on a breezy weekday evening, and reserve Sunday morning for a quiet birding loop at Sultanpur or Leopard Trail.',
      spots: [
        {
          name: 'DLF CyberHub',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Architectural flagship dining and entertainment plaza surrounded by CyberCity towers',
            'Hosts over 60 global restaurants, microbreweries, amphitheatre shows, and cafés',
            'Connected directly to Delhi Metro via the elevated Rapid Metro loop'
          ]
        },
        {
          name: 'Ambience Mall Gurugram',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'One of India’s largest shopping malls stretching nearly a kilometre along NH-48',
            'Houses hundreds of international retail brands, bowling alleys, and an ice-skating rink',
            'Multiple dining levels cater to families, shoppers, and business travellers'
          ]
        },
        {
          name: 'Sheetala Mata Mandir',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered Shakti shrine linked to Guru Dronacharya’s wife Kripi from the Mahabharata',
            'Draws lakhs of devotees from across North India during the spring Chaitra fair',
            'Recently expanded white-marble precinct reflects centuries-old local devotion'
          ]
        },
        {
          name: 'Sai Ka Angan Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Replica of Shirdi’s Dwarkamai and Chavadi crafted carefully inside Sector 46',
            'Peaceful landscaped lawns and sacred dhuni flame offer calm reflection',
            'Very popular on Thursdays for bhajan evenings and community meals'
          ]
        },
        {
          name: 'Sultanpur National Park',
          type: 'Wildlife',
          entryFeeInr: 5,
          avgDurationHrs: 2.5,
          points: [
            'Ramsar-listed wetland sanctuary 15 km from central Gurugram on Farrukhnagar road',
            'Hosts over 250 bird species including Siberian cranes, painted storks, and pelicans',
            'Watchtowers and raised walking dikes peak for photography between November and February'
          ]
        },
        {
          name: 'Aravalli Biodiversity Park',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '390-acre restored quarry transformed into a native deciduous Aravalli forest',
            'Features quiet cycling trails, medicinal plant zones, and rocky ridge viewpoints',
            'Favorite sunrise habitat for walkers, cyclists, and urban wildlife spotters'
          ]
        },
        {
          name: 'Heritage Transport Museum (Tauru)',
          type: 'Museum & Culture',
          entryFeeInr: 400,
          avgDurationHrs: 2.5,
          points: [
            'India’s first comprehensive transport museum spanning 90,000 sq ft near Manesar',
            'Displays vintage cars, wooden bullock carts, railway carriages, and aviation artifacts',
            'Engaging interactive galleries make it a standout family excursion from Gurugram'
          ]
        },
        {
          name: 'Galleria Market & Sadar Bazaar',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'DLF Galleria is a charming Mediterranean-styled open courtyard full of indie cafés',
            'Old Gurugram’s Sadar Bazaar delivers spices, ethnic textiles, and classic street snacks',
            'Showcases the striking dual personality of upscale and historic Gurugram'
          ]
        }
      ]
    },
    {
      city: 'Faridabad',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 28.4089,
      lng: 77.3178,
      overview: 'Founded in 1607 by Sheikh Farid, treasurer to Mughal emperor Jahangir, Faridabad sits along the rocky Aravalli foothills southeast of Delhi. Best known globally for the Surajkund International Crafts Mela, it blends industrial dynamism with ancient sun-reservoir ruins, scenic Badkhal ridge trails, and tranquil lakeside resorts.',
      thoughts: 'Time your visit for the first half of February when Surajkund erupts with artisans, folk dancers, and regional kitchens from every Indian state. Morning visits to the Aravalli lake trails remain wonderfully quiet.',
      spots: [
        {
          name: 'Surajkund Lake & Amphitheatre',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            '10th-century semicircular masonry reservoir built by Tomar Rajput king Surajpal',
            'Shaped like the rising sun to honor Surya and backed by low Aravalli granite hills',
            'Hosts the iconic annual Surajkund International Crafts Mela each February'
          ]
        },
        {
          name: 'Crown Interiorz & Mall of Faridabad',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Major retail hubs lining Mathura Road and NIT serving Faridabad’s growing skyline',
            'Feature multiplex cinemas, major Indian apparel brands, and multi-cuisine food courts',
            'Popular weekend indoor retreat with easy violet-line metro connectivity'
          ]
        },
        {
          name: 'Sri Laxmi Narayan / Siddhdata Ashram',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered spiritual complex on Surajkund Road drawing devotees from across NCR',
            'Features ornate marble shrines, meditation halls, and charitable hospital facilities',
            'Peaceful gardens and sacred chanting offer restorative quiet'
          ]
        },
        {
          name: 'ISKCON Faridabad (Sector 37)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Grand Sri Sri Radha Govinda temple anchoring the northern entrance near Delhi border',
            'Renowned for graceful marble sanctums, lively evening arati, and sattvic kitchen',
            'Major gathering spot during Janmashtami and Rath Yatra festivals'
          ]
        },
        {
          name: 'Badkhal Lake & Aravalli Hills',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Scenic rocky basin framed by Aravalli crags originally dammed in 1947',
            'Offers striking geological viewpoints and quiet sunrise walking paths',
            'Nearby Death Valley / Bhardwaj Lake quarries attract nature photographers'
          ]
        },
        {
          name: 'Raja Nahar Singh Palace (Ballabgarh)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '18th-century sandstone fort palace built by the Jat rulers of Ballabgarh',
            'Restored as a heritage hotel displaying carved pavilions, courtyards, and cannons',
            'Honors Raja Nahar Singh, a prominent hero of the 1857 Rebellion'
          ]
        },
        {
          name: 'Town Park (Sector 12)',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Flagship 45-acre landscaped park featuring a giant 250-foot Indian national flag',
            'Includes manicured rose lawns, water fountains, jogging loops, and children’s zones',
            'Busiest around dusk when families stroll under warm walkway lighting'
          ]
        },
        {
          name: 'NIT No. 1 Market & Bataan Bazaar',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic post-Partition refugee market pulsing with fabrics, shoes, and homewares',
            'Beloved locally for crispy tikki, paneer pakoras, rabri faluda, and kulfi stalls',
            'Rich community atmosphere echoing mid-20th-century Punjabi heritage'
          ]
        }
      ]
    },
    {
      city: 'Kurukshetra',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 29.9695,
      lng: 76.8783,
      overview: 'Revered across Hindu tradition as Dharmakshetra, the sacred land of the Mahabharata war and the site where Lord Krishna delivered the Bhagavad Gita, Kurukshetra is dotted with ancient tanks, Vedic research museums, and historic Sikh gurudwaras. Every December, the International Gita Mahotsav illuminates its vast brick-lined sarovars.',
      thoughts: 'Catch the evening Maha Aarti and musical fountain reflections at Brahma Sarovar when thousands of earthen diyas float across the mirror-calm water. Combine Jyotisar and Sheikh Chilli’s Tomb on one easy afternoon loop.',
      spots: [
        {
          name: 'Brahma Sarovar',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Colossal 3,600-foot sacred brick-lined bathing tank steeped in Mahabharata legends',
            'Features a central island Shiva temple reached by an arched concrete bridge',
            'Draws over half a million pilgrims during solar eclipses and Gita Mahotsav'
          ]
        },
        {
          name: 'Jyotisar (Birthplace of the Bhagavad Gita)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sacred banyan-tree precinct where Krishna is revered to have revealed the Gita to Arjuna',
            'Features a towering bronze Krishna-Arjuna chariot sculpture by the holy pond',
            'Evening light-and-sound show narrates key verses in atmospheric open air'
          ]
        },
        {
          name: 'Sthaneshwar Mahadev Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient Shiva shrine traditionally visited by the Pandavas before the great war',
            'Also revered historically as the spiritual seat of King Harshavardhana’s Thanesar',
            'Calm red-and-white domed temple overlooking a sacred bathing pond'
          ]
        },
        {
          name: 'Divine City Centre & Old Thanesar Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Modern retail centre offering multiplex cinema, apparel stores, and family dining',
            'Thanesar’s main market sells sacred Gita editions, brass idols, and Phulkari textiles',
            'Combines convenient pilgrim essentials with relaxed contemporary shopping'
          ]
        },
        {
          name: 'Sheikh Chilli’s Tomb',
          type: 'Heritage & Fort',
          entryFeeInr: 25,
          avgDurationHrs: 1.5,
          points: [
            'Exquisite 1650 Mughal-era Persian marble mausoleum often nicknamed Haryana’s Taj',
            'Houses the tomb of Sufi saint Abdur-Rahim, spiritual guide to Prince Dara Shikoh',
            'Set amid peaceful octagonal gardens with an on-site ASI archaeological museum'
          ]
        },
        {
          name: 'Sri Krishna Museum & Panorama',
          type: 'Museum & Culture',
          entryFeeInr: 40,
          avgDurationHrs: 2,
          points: [
            'Panorama features a dramatic circular 34-foot painting of the Mahabharata battlefield',
            'Krishna Museum showcases wood carvings, bronzes, and palm-leaf manuscripts',
            'Offers clear chronological context before visiting the surrounding holy tirthas'
          ]
        },
        {
          name: 'Sannihit Sarovar',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Sacred reservoir believed to be the permanent meeting point of seven Saraswati streams',
            'Flanked by small shrines honoring Vishnu, Hanuman, Durga, and Dhruv Narayan',
            'Significantly calmer than Brahma Sarovar for peaceful twilight reflection'
          ]
        },
        {
          name: 'Pipli Highway & Local Sweet Stalls',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Traditional vegetarian cuisine dominates city eateries reflecting pilgrimage heritage',
            'Famous local staples include fresh paneer jalebis, malai lassi, and tandoori parathas',
            'Roadside dhabas near Pipli junction serve hearty Haryanvi bajra roti and white butter'
          ]
        }
      ]
    },
    {
      city: 'Panipat',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 29.3909,
      lng: 76.9635,
      overview: 'Known globally as the "City of Weavers" and India’s historic battlefield crossroads, Panipat hosted three decisive battles (1526, 1556, and 1761) that repeatedly reshaped the subcontinent’s empires. Today it thrives as a global handloom and textile capital while preserving Sufi shrines, war memorials, and Mughal gardens.',
      thoughts: 'Pair the stirring Kala Amb war memorial with a browse through Panipat’s handloom wholesale streets for unbeatable prices on thick cotton rugs and quilts. Stop by an NH-44 heritage dhaba for lunch.',
      spots: [
        {
          name: 'Kala Amb War Memorial',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Commemorates the pivotal Third Battle of Panipat fought in January 1761',
            'Named after a legendary mango tree whose fruit supposedly turned dark after the battle',
            'Features a striking crimson brick obelisk set amid serene landscaped lawns'
          ]
        },
        {
          name: 'Devi Temple, Panipat',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            '18th-century Goddess Durga shrine constructed by Maratha commander Sadashivrao Bhau',
            'Distinctive riverside masonry architecture reflects deep Maratha-Haryanvi ties',
            'Holds grand annual fairs during both spring and autumn Navratri'
          ]
        },
        {
          name: 'Kabuli Bagh Mosque',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Built by Babur in 1527 to celebrate victory over Ibrahim Lodi in the First Battle',
            'Constructed in brick and red sandstone reflecting early Timurid-Mughal arches',
            'Named in honor of Babur’s consort Mussammat Kabuli Begum'
          ]
        },
        {
          name: 'Mittal Mega Mall & Handloom Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Mittal Mega Mall provides modern apparel shopping, cinema, and dining along GT Road',
            'Pachranga Bazaar and textile clusters offer direct factory-rate carpets, throws, and blankets',
            'Panipat accounts for a vast share of India’s home-furnishing exports'
          ]
        },
        {
          name: 'Panipat Museum (Binjhol)',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Preserves armor, swords, muskets, calligraphy, and detailed maps of all three battles',
            'Highlights include rare miniature battle paintings and archaeological finds',
            'Provides essential historical context for understanding North India’s political shifts'
          ]
        },
        {
          name: 'Tomb of Ibrahim Lodi',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Simple raised Lahori-brick rectangular tomb of the last Delhi Sultan killed in 1526',
            'Located near the historic tehsil compound surrounded by shaded neighborhood lawns',
            'Marks the dramatic end of the Lodi dynasty and dawn of the Mughal Empire'
          ]
        },
        {
          name: 'Dargah Bu Ali Shah Qalandar',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            '14th-century marble shrine honoring the beloved Chishti Sufi mystic and poet',
            'Contains carved jali screens, historic courtyard colonnades, and glowing lanterns',
            'Draws pilgrims of every faith seeking blessings and quiet devotion'
          ]
        },
        {
          name: 'Pachranga Achar & Highway Dhabas',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Panipat is nationally famous for tangy handmade Pachranga mixed pickles since 1943',
            'Nearby Murthal–Panipat NH-44 corridor boasts legendary 24-hour tandoori paratha dhabas',
            'Pick up glass jars of mango, lotus-stem, and chili pickle as classic edible souvenirs'
          ]
        }
      ]
    },
    {
      city: 'Panchkula',
      category: 'Nature',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 30.6942,
      lng: 76.8606,
      overview: 'Planned as a clean satellite city at the foot of the Shivalik hills directly bordering Chandigarh, Panchkula takes its name from five ancient irrigation canals (kuls). It anchors some of North India’s grandest heritage landmarks, including the 17th-century terraced Mughal gardens of Pinjore, Mansa Devi Temple, and India’s largest public cactus conservatory.',
      thoughts: 'Spend morning admiring rare desert flora at the Cactus Garden and paying respects at Mansa Devi, then drive 20 minutes up to Pinjore Gardens in late afternoon when golden light illuminates the fountains.',
      spots: [
        {
          name: 'Yadavindra Gardens (Pinjore)',
          type: 'Face of the City',
          entryFeeInr: 25,
          avgDurationHrs: 2.5,
          points: [
            '17th-century seven-tiered Mughal garden built by Fidai Khan under Aurangzeb',
            'Features Persian-style charbagh water channels, Rang Mahal, Sheesh Mahal, and Jal Mahal',
            'Hosts the celebrated annual Mango Festival and shimmering Baisakhi light displays'
          ]
        },
        {
          name: 'Mata Mansa Devi Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered Shakti Peetha complex spanning 100 acres beneath the Shivalik foothills',
            'Built in 1815 by Maharaja Gopal Singh of Mani Majra with vibrant painted frescoes',
            'Attracts hundreds of thousands of pilgrims during Chaitra and Ashwin Navratri'
          ]
        },
        {
          name: 'Nada Sahib Gurudwara',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Serene white-marble Sikh shrine beside the seasonal Ghaggar-Hakra river',
            'Honors Guru Gobind Singh’s stay after the Battle of Bhangani in 1688',
            'Known for expansive panoramic courtyard views and warm community langar'
          ]
        },
        {
          name: 'NH-5 Paras Downtown & Sector 20 Markets',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Vibrant neighborhood shopping zones offering apparel, cafes, and cinemas',
            'Nearby Zirakpur–Panchkula retail belt houses large fashion outlets and hypermarkets',
            'Sector 11 and Sector 9 markets remain longtime local favorites for boutiques and sweets'
          ]
        },
        {
          name: 'National Cactus & Succulent Botanical Garden',
          type: 'Nature & Viewpoint',
          entryFeeInr: 10,
          avgDurationHrs: 1.5,
          points: [
            'Asia’s largest outdoor cactus garden sprawling across 7 acres in Sector 5',
            'Cultivates over 3,500 rare and endangered cactus and succulent species',
            'Features dramatic glasshouses filled with towering columnar cacti and desert blooms'
          ]
        },
        {
          name: 'Bhima Devi Temple Archaeological Site',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Open-air museum preserving excavated 8th–11th century Gurjara-Pratihara temple sculptures',
            'Often nicknamed the "Khajuraho of North India" for finely carved sandstone reliefs',
            'Peaceful tree-shaded garden precinct just beside Pinjore Gardens'
          ]
        },
        {
          name: 'ChhatBir Zoo (Nearby Zirakpur–Panchkula)',
          type: 'Wildlife',
          entryFeeInr: 60,
          avgDurationHrs: 2.5,
          points: [
            'Expansive 202-hectare Mahendra Chaudhary Zoological Park set in natural woodland',
            'Known for Royal Bengal tiger safari enclosures, walk-in aviary, and lion habitat',
            'Easy morning family outing roughly 20 minutes from central Panchkula'
          ]
        },
        {
          name: 'Sector 9–11 Food Street & Amravati Belt',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Renowned local dining pockets serving Punjabi tandoori snacks, momos, and fresh jalebis',
            'Evening markets buzz with families sampling chole kulche and kulfi faluda',
            'Clean wide pedestrian pavements make strolling relaxed year-round'
          ]
        }
      ]
    },
    {
      city: 'Karnal',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 29.6857,
      lng: 76.9905,
      overview: 'Strategically set midway between Delhi and Chandigarh along the historic Grand Trunk Road, Karnal traces its legend to Karna of the Mahabharata and its renown to fragrant Basmati rice fields and premier dairy research institutes. Its quiet lakefront, colonial churches, and Mughal monuments make it an unexpectedly charming stopover.',
      thoughts: 'Grab fresh buttered parathas and cold lassi near Karna Lake just after sunrise, then explore Noor Mahal’s palace courtyards or walk beside Cantonment Church Tower.',
      spots: [
        {
          name: 'Karna Lake',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Scenic landscaped lake believed locally to be where generous Karna bathed and donated',
            'Features lakeside walking promenades, paddle boating, and Haryana Tourism cottages',
            'Beloved mid-highway pitstop midway on the historic Delhi–Chandigarh NH-44 corridor'
          ]
        },
        {
          name: 'Sita Mai Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Rare brick-built historic shrine dedicated exclusively to Goddess Sita in Sitamai village',
            'Believed to mark the site where Mother Earth opened to embrace Sita in legend',
            'Fine ancient ornamental brick carvings distinguish it from later marble shrines'
          ]
        },
        {
          name: 'Pukka Pul / Gurudwara Manji Sahib',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic Sikh shrine commemorating visits of Guru Nanak Dev and Guru Tegh Bahadur',
            'Peaceful marble courtyard welcomes travellers of all communities with warm langar',
            'Maintains an active spiritual center near Karnal’s historic core'
          ]
        },
        {
          name: 'Super Mall & Kunjpura Road Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Super Mall in Sector 12 anchors modern fashion, cinema, and indoor family dining',
            'Kunjpura Road and Karan Gate buzz with bridal shops, footwear, and local jewelers',
            'Popular spot to buy famed aged Karnal Taraori Basmati rice in cloth sacks'
          ]
        },
        {
          name: 'Noor Mahal Palace',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Opulent contemporary Rajputana-Mughal styled palace heritage hotel opened in 2011',
            'Adorned with carved sandstone jharokhas, domed pavilions, and sprawling gardens',
            'Frequently visited for afternoon high tea, royal dining, and architecture photography'
          ]
        },
        {
          name: 'Cantonment Church Tower (St. James)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            '100-foot four-storey Victorian Gothic brick tower surviving from the 1841 cantonment',
            'Crowned with a giant iron cross visible above Karnal’s lush old treeline',
            'One of the oldest standing British architectural landmarks in Haryana'
          ]
        },
        {
          name: 'Atal Park & NDRI Campus',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '55-acre Atal Park hosts manicured walking paths, musical fountains, and lake views',
            'National Dairy Research Institute showcases lush green research lawns and dairy parlors',
            'Famous locally for fresh farm milk, paneer, and flavored ice-cream kiosks'
          ]
        },
        {
          name: 'Sadar Bazaar & Savoy Highway Corridor',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Traditional sweet shops serve desi ghee besan laddoo, khoya barfi, and crisp jalebis',
            'Roadside dhabas specialize in kulhad lassi, kadhi pakora, and seasonal saag',
            'Friendly small-town atmosphere with easy parking along Sector 12 plaza'
          ]
        }
      ]
    },
    {
      city: 'Hisar',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 29.1492,
      lng: 75.7217,
      overview: 'Established in 1354 by Sultan Firoz Shah Tughlaq as Hisar-e-Firoza ("Fort of Firoz"), Hisar stands at the edge of the fertile Ghaggar plains and the ancient Indus-Saraswati cradle. Known globally for steel manufacturing, premier agricultural universities, and Harappan Rakhigarhi excavations, it hides extraordinary Tughlaq-era architecture.',
      thoughts: 'Hire a local guide at Firoz Shah Palace to trace its subterranean vaults and underground cooling chambers. If you love ancient history, add the easy 1-hour drive out to the Harappan mounds of Rakhigarhi.',
      spots: [
        {
          name: 'Firoz Shah Palace Complex & Gujri Mahal',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            '14th-century citadel featuring underground chambers, Lat ki Masjid, and royal gates',
            'Gujri Mahal is a graceful rubble-stone palace built by Firoz Shah for his queen',
            'Showcases rare pre-Mughal vaulted Sultanate engineering and repurposed Ashokan pillar'
          ]
        },
        {
          name: 'Rakhigarhi Harappan Archaeological Site',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Largest known Indus Valley Civilization urban settlement spanning over 350 hectares',
            'Excavations reveal planned brick drains, granaries, terracotta seals, and burials',
            'Interpretive village museum brings 4,500-year-old Harappan life vividly to light'
          ]
        },
        {
          name: 'Agroha Dham',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Grand white-marble temple complex 22 km from Hisar dedicated to Maharaja Agrasen',
            'Sprawls across landscaped ponds, arched gates, and shrines for Mahalakshmi and Saraswati',
            'Major pilgrimage and ancestral heritage hub for the Agrawal community nationwide'
          ]
        },
        {
          name: 'Bishnoi Mandir & Guru Jambheshwar Shrine',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Serene spiritual complex celebrating Bishnoi eco-conservation tenets and wildlife protection',
            'Spotless courtyards reflect 29 core principles safeguarding blackbucks and khejri trees',
            'Calm, deeply rooted cultural window into western Haryana’s desert traditions'
          ]
        },
        {
          name: 'O.P. Jindal Mall & Rajguru Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Sun City / O.P. Jindal retail zone delivers modern clothing outlets and cinema',
            'Historic Rajguru Market is Hisar’s busy textile, footwear, and jewelry bazaar',
            'Nearby Red Square Market buzzes with coaching students, cafés, and bookstores'
          ]
        },
        {
          name: 'Asigarh Fort (Hansi)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Massive medieval fort 26 km east tied to Prithviraj Chauhan and George Thomas',
            'Renowned historically as the "Sword Fort" for producing fine Rajput blades',
            'Includes Barsi Gate and commanding rampart views over historic Hansi town'
          ]
        },
        {
          name: 'Blue Bird Lake & Deer Park',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Tranquil lakeside reserve attracting migratory winter waterfowl and birdwatchers',
            'Adjacent Deer Park houses protected chital, sambar, and endangered blackbucks',
            'Gentle evening walking paths offer calm views against wide western skies'
          ]
        },
        {
          name: 'Hansi Peda & Red Square Food Lane',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Nearby Hansi is celebrated across North India for rich slow-cooked caramelized milk pedas',
            'Hisar street stalls excel at desi ghee churma, masala lassi, and stuffed parathas',
            'Evening snack carts along Red Square offer lively university-town charm'
          ]
        }
      ]
    },
    {
      city: 'Ambala',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 30.3782,
      lng: 76.7767,
      overview: 'Strategically perched near the Punjab–Haryana border at the gateway to Shimla and Chandigarh, Ambala is famed as India’s "Science City" for manufacturing precision laboratory instruments and hosting a historic Air Force and Army cantonment. Its twin towns blend colonial churches, venerated Shakti temples, and busy bridal cloth bazaars.',
      thoughts: 'Shoppers flock from across North India to Ambala City’s cloth market for unbeatable wedding saree and fabric variety. Stop at Sis Ganj Gurudwara or Puran Singh’s famed dhaba near the station.',
      spots: [
        {
          name: 'Bhawani Amba Mata Mandir',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient Goddess Durga temple widely believed to have given Ambala its name',
            'Historic spiritual focal point of Old Ambala City with intricate marble renovations',
            'Draws immense local and regional pilgrim gatherings during Navratri'
          ]
        },
        {
          name: 'Gurudwara Manji Sahib (Ambala City)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered shrine honoring the visit of sixth Sikh Guru Hargobind Sahib Ji',
            'Houses a serene white marble sanctum, sacred sarovar, and historic Baoli',
            'Hosts continuous kirtan and hospitable community langar throughout the day'
          ]
        },
        {
          name: 'Badshahi Bagh Gurudwara',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic temple marking where Guru Gobind Singh rested during his travels',
            'Includes rare preserved relics and a tranquil manicured garden courtyard',
            'Important stop along the sacred Sikh heritage route across Haryana'
          ]
        },
        {
          name: 'Ambala Cloth Market & Galaxy Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Sprawling wholesale cloth market boasting hundreds of bridal silk and suit emporiums',
            'Galaxy Mall near Ambala Cantt delivers modern fashion brands, cinema, and dining',
            'Mixie Market (Sadar Bazaar) is also famous for durable electrical appliances'
          ]
        },
        {
          name: 'St. Paul’s Church Ruins (Ambala Cantt)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Dramatic red-brick Gothic nave consecrated in 1857 and damaged during the 1965 war',
            'Preserved open-sky stone arches stand hauntingly amid quiet green lawns',
            'Poignant monument to Ambala’s long military cantonment history'
          ]
        },
        {
          name: '1857 War Heroes Memorial (Shahid Smarak)',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Monumental modern museum honoring the earliest 1857 uprising sparked in Ambala',
            'Interactive galleries, light shows, and archival dioramas illuminate regional bravery',
            'Prominently positioned on GT Road welcoming travellers heading to the Himalayas'
          ]
        },
        {
          name: 'Rani Ka Talab & Subhash Park',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Rani Ka Talab is a 400-year-old stepped reservoir linked to medieval local royalty',
            'Subhash Park in Ambala Cantt offers musical fountains, jogging tracks, and shaded lawns',
            'Favorite sunset hangout spots for local families and morning walkers'
          ]
        },
        {
          name: 'Puran Singh Ka Mashoor Dhaba Belt',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Legendary eatery near Ambala Cantt railway station operating since the 1950s',
            'Famed across North India for rich slow-simmered keema, rajma chawal, and chicken curry',
            'Iconic old-school culinary rite of passage for train travellers'
          ]
        }
      ]
    },
    {
      city: 'Rohtak',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 28.8955,
      lng: 76.6066,
      overview: 'Positioned at the cultural heart of Haryana’s Jat heartland 70 km northwest of Delhi, Rohtak is renowned for its wrestling akharas, universities, and Asia’s largest wholesale cloth market, Shori Market. Ancient archaeological mounds at Khokhra Kot and peaceful lakefront gardens add rich historical depth.',
      thoughts: 'Arrive early if visiting Tilyar Lake for calm misty reflections across the water, and save an afternoon for bargain hunting in Shori Market’s labyrinthine textile lanes. Pair dinner with legendary Rohtak gajak in winter.',
      spots: [
        {
          name: 'Tilyar Lake Complex',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Sprawling 132-acre landscaped lakefront getaway and wildlife zone along Delhi Road',
            'Offers paddle boating, manicured walking gardens, mini-zoo, and lakeside café',
            'Attracts migratory winter waterbirds and relaxed weekend picnics'
          ]
        },
        {
          name: 'Asthal Bohar Math',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Venerable 8th-century Nath Yogi monastic complex linked to Baba Mastnath',
            'Houses intricately sculpted stone shrines, samadhis, and Ayurvedic university campus',
            'Serene spiritual anchor drawing pilgrims and scholars from across North India'
          ]
        },
        {
          name: 'Durga Bhawan Mandir',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Prominent marble Shakti temple centrally located near Rohtak’s bustling hub',
            'Admired for vibrant painted ceiling domes and devotional evening aratis',
            'Major focal point for community festivals, especially Navratri'
          ]
        },
        {
          name: 'Shori Market & Merion Sky Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Shori Cloth Market is regarded as North India’s largest wholesale textile bazaar',
            'Over a thousand shops sell wedding lehengas, suits, curtains, and dress material',
            'Modern malls along Delhi bypass supply cinemas, chain dining, and urban fashion'
          ]
        },
        {
          name: 'Khokhra Kot Archaeological Mound',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient elevated mound yielding coins and seals from the 2nd-century BCE Yaudheya era',
            'Reveals Rohtak’s ancient identity as prosperous "Rohitaka" in Sanskrit texts',
            'Quiet open-air site offering panoramic views over the old town rooftops'
          ]
        },
        {
          name: 'Meham Chaubisi Chabutara & Baoli',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '35 km west lies the famous 1656 Shah Jahan-era stepped baoli known as Jani Chor ki Baoli',
            'Historic 24-village panchayat platform (Chaubisi Chabutara) symbolizes Haryanvi democracy',
            'Dramatic three-storey arched stone shafts cool the air even in peak summer'
          ]
        },
        {
          name: 'Gurudwara Bangla Sahib (Rohtak)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Historic Sikh shrine honoring Guru Tegh Bahadur’s visit on his journey to Delhi',
            'Clean white marble prayer hall fosters quiet reflection and warm hospitality',
            'Community langar welcomes visitors throughout the week'
          ]
        },
        {
          name: 'Rewari–Rohtak Gajak & Quilla Road Food',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Rohtak is celebrated nationwide for crisp sesame-and-jaggery winter gajak and rewri',
            'Quilla Road and Model Town serve classic tandoori snacks, dahi bhalle, and malai lassi',
            'Great place to sample authentic Haryanvi dairy-rich sweets and savories'
          ]
        }
      ]
    },
    {
      city: 'Morni Hills',
      category: 'Hill Station',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 30.6908,
      lng: 77.0867,
      overview: 'Tucked in the pine-scented Shivalik foothills of Panchkula district at roughly 1,220 metres, Morni Hills is Haryana’s only official hill station. Named after a medieval queen who is said to have ruled these ridges, it offers twin emerald lakes, ruined Rajput forts, gentle forest trails, and crisp mountain views under two hours from Chandigarh.',
      thoughts: 'Drive up via Panchkula early before weekend day-trippers fill Tikkar Taal parking. Hike quietly between the two interconnected lakes and catch sunset glowing orange across the Shivalik ridges from Morni Fort.',
      spots: [
        {
          name: 'Tikkar Taal (Twin Lakes)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Two serene interconnected emerald lakes cradled deep inside pine-covered Shivalik slopes',
            'Known locally as Bada Taal and Chhota Taal separated by a narrow forested hill ridge',
            'Offers gentle boating, ziplining, waterside benches, and mirror-calm sunrise photos'
          ]
        },
        {
          name: 'Morni Fort & Museum',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Restored hilltop stone fortress traditionally dated to the 17th-century Rajput era',
            'Houses a small museum showcasing Shivalik heritage, artifacts, and regional geology',
            'Sweeping balcony viewpoints overlook deep misty valleys of Haryana and Himachal'
          ]
        },
        {
          name: 'Thakur Dwar Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            '10th-century stone temple tucked quietly near the base of the Morni ridge',
            'Built in classic early Himalayan Nagara style dedicated to Lord Vishnu and Shiva',
            'Tranquil village atmosphere framed by tall chir pines and mountain breezes'
          ]
        },
        {
          name: 'Mata Sharda / Gurudwara Nada Sahib Enroute',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Popular hillside shrine stops anchoring the scenic climb from Panchkula toward Morni',
            'Local village temple preserves quiet pahadi devotional traditions away from crowds',
            'Clean stone terraces offer shaded rest stops overlooking terraced farmlands'
          ]
        },
        {
          name: 'Morni Main Bazaar & Crafts Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Compact ridge-top village market supplying hill honey, woolen shawls, and wooden wares',
            'Small provisions shops serve trekking supplies, trail snacks, and warm Pahadi tea',
            'For large malls, visitors drop 50 minutes down to Panchkula or Chandigarh Elante'
          ]
        },
        {
          name: 'Adventure Park (Tikkar Taal)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 200,
          avgDurationHrs: 1.5,
          points: [
            'Forest department park featuring Burma bridge, rock climbing, and canopy rope courses',
            'Surrounded by thick pine and neem groves hosting colorful Himalayan bulbuls and parakeets',
            'Fun family stop right alongside the lakeside walking trails'
          ]
        },
        {
          name: 'Karoh Peak Trekking Trail',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Reaches 1,467 metres, officially the highest natural elevation point in Haryana',
            'Moderate pine-forest hike offering crisp air and wide Shivalik ridge vistas',
            'Best begun early morning with sturdy shoes and carried drinking water'
          ]
        },
        {
          name: 'Pahadi Ridge Cafés & Mountain View Dhaba',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Scenic roadside cafés along the bend serve hot masala Maggi, bun maska, and chai',
            'Simple family dhabas specialize in homemade Himachali-Haryanvi rajma rice and parathas',
            'Unbeatable misty valley backdrop especially during cool winter mornings'
          ]
        }
      ]
    }
  ],

  'Himachal Pradesh': [
    {
      city: 'Shimla',
      category: 'Hill Station',
      bestSeason: 'Mar–Jun, Oct–Dec',
      recommendedDays: 3,
      lat: 31.1048,
      lng: 77.1734,
      overview: 'Serving as the summer capital of British India from 1864 until Independence, Shimla drapes elegantly across seven cedar-forested Himalayan ridges at 2,200 metres. Its Tudor-timbered bungalows, UNESCO Kalka–Shimla narrow-gauge toy train, and pedestrian Mall Road evoke timeless colonial mountain elegance.',
      thoughts: 'Take the UNESCO toy train at least one way from Dharampur to Shimla for 100+ stone-arched tunnels and deodar curves. Walk Jakhoo Hill early to beat afternoon crowds and safeguard sunglasses from cheeky monkeys.',
      spots: [
        {
          name: 'The Ridge & Christ Church',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Sprawling open hilltop esplanade commanding 180-degree views of snow-capped peaks',
            'Crowned by Christ Church (1857), the second-oldest church in North India',
            'Host to vibrant evening strolls, summer fairs, and dramatic winter snowfall'
          ]
        },
        {
          name: 'Mall Road & Lakkar Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Pedestrian colonial boulevard free of private vehicles lined with woolens and cafés',
            'Lakkar Bazaar specializes in hand-carved Himalayan walnut wood canes and toys',
            'Historic Scandal Point junction links effortlessly toward the heritage Gaiety Theatre'
          ]
        },
        {
          name: 'Jakhoo Hanuman Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Perched at Shimla’s highest peak (2,455 m) amid towering ancient deodar cedars',
            'Dominated by a striking 108-foot statue of Lord Hanuman visible across the town',
            'Accessible by scenic 2 km forest walk or quick Jakhoo aerial ropeway ride'
          ]
        },
        {
          name: 'Tara Devi Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '250-year-old hilltop Goddess shrine located 11 km south along the Kalka highway',
            'Rebuilt with exquisite Pahadi wooden architecture overlooking lush pine valleys',
            'Serene panorama without central town bustle, especially crisp before noon'
          ]
        },
        {
          name: 'Viceregal Lodge (Indian Institute of Advanced Study)',
          type: 'Heritage & Fort',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Grand 1888 Jacobethan stone mansion atop Observatory Hill built for Lord Dufferin',
            'Hosted the historic 1945 Simla Conference and discussions leading to Independence',
            'Guided tours showcase burma-teak interiors, library, and manicured botanical lawns'
          ]
        },
        {
          name: 'Kalka–Shimla Heritage Railway',
          type: 'Heritage & Fort',
          entryFeeInr: 70,
          avgDurationHrs: 3,
          points: [
            'UNESCO World Heritage narrow-gauge mountain railway completed in 1903',
            'Winds across 102 tunnels, 864 bridges, and 919 curves ascending into pine hills',
            'Vistadome glass-roof coaches sell out weeks ahead during spring and snow seasons'
          ]
        },
        {
          name: 'Chadwick Falls & Glen Forest',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '86-metre cascading waterfall tucked inside dense monsoon-fed deodar ravines',
            'Reached by a short winding descent from Summer Hill behind the old university',
            'Roars most dramatically between July and October after Himalayan rains'
          ]
        },
        {
          name: 'Lower Bazaar & Heritage Cafés',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Classic eateries like Indian Coffee House, Baljees, and Honey Hut anchor town nostalgia',
            'Try Himachali siddu, piping hot momos, and fresh apple-cinnamon pastries',
            'Lower Bazaar’s stepped lanes reveal authentic everyday Pahadi market life'
          ]
        }
      ]
    },
    {
      city: 'Manali',
      category: 'Hill Station',
      bestSeason: 'Mar–Jun, Oct–Dec',
      recommendedDays: 4,
      lat: 32.2432,
      lng: 77.1892,
      overview: 'Cradled along the rushing Beas River at 2,050 metres in the upper Kullu Valley, Manali blends cedar-forest temples, apple orchards, bohemian stone villages, and high-altitude adventure corridors. Serving as the dramatic gateway through Atal Tunnel to Lahaul and Spiti, it draws trekkers, honeymooners, and snow-seekers year-round.',
      thoughts: 'Stay across the bridge in Old Manali for cozy cafés, pine quiet, and acoustic evenings rather than bustling Mall Road. Leave by 6:30 AM for Solang or Atal Tunnel to skip the notorious valley bottleneck.',
      spots: [
        {
          name: 'Hadimba Devi Temple & Cedar Forest',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Iconic 1553 four-tiered pagoda-style wooden temple set inside Dhungiri forest',
            'Dedicated to Goddess Hadimba, wife of Bhima, framed by towering ancient deodars',
            'Carved wooden doorways depict intricate folk animals, dancers, and mountain motifs'
          ]
        },
        {
          name: 'Mall Road & Old Manali Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Mall Road offers Kullu shawls, hand-knitted woolens, Himachali caps, and Tibetan curios',
            'Old Manali lanes brim with boho boutiques, handmade soaps, leather goods, and cafés',
            'Best browsed slowly on foot around dusk once mountain mist cools the valley'
          ]
        },
        {
          name: 'Manu Temple (Old Manali)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Believed to be the only temple in India dedicated exclusively to sage Manu',
            'Perched high atop Old Manali village overlooking apple orchards and steep snow walls',
            'Quiet stone-paved approach passes traditional slate-roofed Kath-Kuni houses'
          ]
        },
        {
          name: 'Vashisht Hot Springs & Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '4,000-year-old village shrine revered for Sage Vashisht and Lord Rama',
            'Natural geothermal sulfur springs fill stone bathing pools steaming year-round',
            'Steep alleyways above the shrine lead toward scenic Jogini Waterfall trail'
          ]
        },
        {
          name: 'Solang Valley & Atal Tunnel Route',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 4,
          points: [
            'Year-round alpine hub offering paragliding, zorbing, cable car rides, and winter skiing',
            'Connects directly to the 9.02-km Atal Tunnel piercing Rohtang into snow-draped Lahaul',
            'Start early and verify BRO advisories during heavy winter snowfall'
          ]
        },
        {
          name: 'Tibetan Monastery (Gadhan Thekchhokling)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Peaceful bright-yellow monastery constructed by Tibetan refugees in the late 1960s',
            'Houses a towering golden Buddha statue, prayer wheels, and vivid wall frescoes',
            'Tucked just off Mall Road with handwoven carpets available in the courtyard'
          ]
        },
        {
          name: 'Jogini Waterfall Trek',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Scenic 3 km forest hike starting past Vashisht temple across apple orchards and streams',
            'Cascades over 150 feet down sheer granite cliffs into crisp glacial pools',
            'Sweeping Beas Valley views make it one of Manali’s finest half-day walks'
          ]
        },
        {
          name: 'Old Manali Café & Trout Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Riverside icons like Johnson’s Café and Café 1947 serve fresh local rainbow trout',
            'Wood-fired pizzas, Himalayan thukpa, and apple crumble anchor breezy mountain evenings',
            'Live indie music floats across the Manalsu stream during peak spring–autumn months'
          ]
        }
      ]
    },
    {
      city: 'Dharamshala',
      category: 'Hill Station',
      bestSeason: 'Mar–Jun, Sep–Dec',
      recommendedDays: 3,
      lat: 32.2190,
      lng: 76.3234,
      overview: 'Split between Lower Dharamshala and forested McLeod Ganj high against the dramatic Dhauladhar Range, this Kangra Valley town is the spiritual seat of His Holiness the 14th Dalai Lama and the Tibetan government-in-exile. Monastic chanting, pine hikes, crimson cricket views, and thriving cafés create a serene Himalayan sanctuary.',
      thoughts: 'Wake early for morning kora circumambulation around the Dalai Lama Temple with spinning prayer wheels and drifting mist. Skip crowded McLeod Ganj parking by walking or taking a cab up from Dharamkot.',
      spots: [
        {
          name: 'Tsuglagkhang Complex (Dalai Lama Temple)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Official spiritual residence and monastery complex of the 14th Dalai Lama in McLeod Ganj',
            'Houses towering gilded Buddha, Padmasambhava, and Avalokiteshvara statues',
            'Quiet shaded kora path circles the hillside lined with colorful prayer flags'
          ]
        },
        {
          name: 'Bhagsunag Temple & Waterfall',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Ancient Shiva temple featuring a sacred natural spring pool fed by Dhauladhar meltwater',
            'A stone-paved 1 km trail rises past cafés to the roaring 30-foot Bhagsu Waterfall',
            'Steep cliff stairs behind the falls launch popular climbs toward Shiva Café'
          ]
        },
        {
          name: 'HPCA Cricket Stadium',
          type: 'Nature & Viewpoint',
          entryFeeInr: 50,
          avgDurationHrs: 1.5,
          points: [
            'Set at 1,457 metres beneath snow-crowned Dhauladhar peaks — one of Earth’s prettiest grounds',
            'Distinctive Tibetan-inspired red-tiled pavilions frame lush green outfield turf',
            'Open for quiet scenic tourist walks on non-match days'
          ]
        },
        {
          name: 'McLeod Ganj Main Square & Kotwali Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Bustling hillside lanes stocked with handwoven Tibetan rugs, singing bowls, and thangka art',
            'Kotwali Bazaar in Lower Dharamshala serves everyday mountain gear and Kangra tea',
            'Offers authentic refugee-coop crafts supporting local Tibetan artisan guilds'
          ]
        },
        {
          name: 'Norbulingka Institute',
          type: 'Museum & Culture',
          entryFeeInr: 100,
          avgDurationHrs: 2.5,
          points: [
            'Tranquil Japanese-styled courtyard institute preserving traditional Tibetan art forms',
            'Watch master artisans paint thangkas, carve woodblocks, and sculpt metal statues live',
            'Includes the Losel Doll Museum and a peaceful garden café beside koi ponds'
          ]
        },
        {
          name: 'St. John in the Wilderness Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Atmospheric 1852 neo-Gothic stone church nestled inside dense deodar forest',
            'Features Belgian stained-glass windows and the grave monument of Lord Elgin',
            'Shaded forest setting makes it deeply serene even during peak tourist weekends'
          ]
        },
        {
          name: 'Chamunda Devi Temple (Nearby Kangra)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered 16th-century Shakti shrine set beside the rushing Baner River',
            'Frames dramatic high-altitude Dhauladhar walls soaring directly behind the sanctum',
            'One of Himachal Pradesh’s most visited sacred pilgrimage destinations'
          ]
        },
        {
          name: 'Dharamkot & Tibetan Café Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Renowned for steaming tingmo, butter tea, shapta, and Israeli shakshuka bakeries',
            'Classic spots like Nick’s Italian Kitchen, Illiterati, and Moonpeak pair views with books',
            'Dharamkot village above McLeod Ganj delivers mellow terrace vibes and sunset silhouettes'
          ]
        }
      ]
    },
    {
      city: 'Dalhousie',
      category: 'Hill Station',
      bestSeason: 'Mar–Jun, Sep–Dec',
      recommendedDays: 3,
      lat: 32.5387,
      lng: 75.9710,
      overview: 'Spread across five gentle pine-carpeted hills at 1,970 metres in Chamba district, Dalhousie was established in 1854 by Lord Dalhousie as a cool British sanatorium. Its Victorian churches, quiet misty ring roads, and easy reach to the alpine meadow of Khajjiar preserve old-world calm without intense commercialization.',
      thoughts: 'Loop the peaceful Garam Sadak footpath linking Subhash Chowk to Gandhi Chowk at golden hour when valley mist turns pink. Visit Khajjiar before 10 AM to enjoy the meadow before day-tripper buses arrive.',
      spots: [
        {
          name: 'Khajjiar Meadow ("Mini Switzerland")',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Bowl-shaped 1,920 m emerald meadow encircled densely by towering cedar forests',
            'Houses a small central lake and the 12th-century wooden Khajji Nag serpent shrine',
            '22 km scenic pine drive from Dalhousie with panoramic Dhauladhar horizons'
          ]
        },
        {
          name: 'St. John’s Church & Gandhi Chowk Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Tibetan Market near Gandhi Chowk sells woolens, Kullu shawls, and Chamba rumals',
            'Charming heritage lanes weave around Dalhousie’s oldest church built in 1863',
            'Relaxed vehicle-light shopping area ideal for afternoon window browsing'
          ]
        },
        {
          name: 'Chamunda Devi / Laxmi Narayan Enroute (Bhalai)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic Bhalai Mata Temple perched high overlooking Chamera Lake waters',
            'Intricately renovated Pahadi shrine drawing steady pilgrims across Chamba valley',
            'Expansive ridge terrace reveals dramatic mountain silhouettes on clear mornings'
          ]
        },
        {
          name: 'Kalatop Khajjiar Sanctuary & Pohla Mata',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Protected Himalayan deodar forest sanctuary spanning 30 sq km above town',
            'Home to Himalayan monals, langurs, barking deer, and quiet forest shrines',
            'Crisp 3 km forest walk from Lakkar Mandi leads to a heritage rest house viewpoint'
          ]
        },
        {
          name: 'Dainkund Peak',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Dalhousie’s highest vantage point soaring to 2,755 metres above the valley floor',
            'Known as "Singing Hill" because brisk alpine winds hum through the pine needles',
            'Short ridge trail leads to the hilltop Pholani Devi temple with 360° peak views'
          ]
        },
        {
          name: 'Panchpula Waterfall & Memorial',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Scenic convergence of five mountain streams supplying Dalhousie’s historic waterworks',
            'Features a peaceful memorial dedicated to freedom fighter Sardar Ajit Singh',
            'Lush forest tea stalls make it a relaxed morning stroll 3.5 km from town'
          ]
        },
        {
          name: 'St. Francis Church (Subhash Chowk)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Stately 1894 stone-built Catholic church featuring intricate imported stained glass',
            'Calm cedar-shaded interior evokes classic late-Victorian hill-station heritage',
            'Easy 15-minute stroll along the scenic Mall Road from Gandhi Chowk'
          ]
        },
        {
          name: 'Kwality & Old Sher-e-Punjab Bakery Lane',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Classic town bakeries dish out hot jam-filled puffs, walnut brownies, and coffee',
            'Cozy wooden cafés serve Himachali rajma chawal, trout fry, and steaming momos',
            'Warm mountain comfort food pairs effortlessly with cool evening pine fog'
          ]
        }
      ]
    },
    {
      city: 'Kullu',
      category: 'Nature',
      bestSeason: 'Mar–Jun, Oct–Dec',
      recommendedDays: 2,
      lat: 31.9579,
      lng: 77.1095,
      overview: 'Stretching wide along the emerald Beas River between Mandi and Manali, Kullu is famed across India as the "Valley of the Gods" for its hundreds of hilltop village deities and week-long International Dussehra festival. Beyond river rafting and apple orchards, it is the historic home of handwoven geometric Kullu shawls.',
      thoughts: 'Skip hurrying straight through Kullu on your way to Manali—stop at Naggar Castle for breathtaking valley views and buy certified handloom shawls directly from Bhuttico weavers’ cooperative.',
      spots: [
        {
          name: 'Naggar Castle',
          type: 'Face of the City',
          entryFeeInr: 30,
          avgDurationHrs: 2,
          points: [
            '500-year-old earthquake-resilient Kath-Kuni castle built from interlaced stone and deodar',
            'Perched majestically high above the Beas River with sweeping snow-peak balconies',
            'Houses a small heritage gallery while operating a picturesque wooden HPTDC hotel'
          ]
        },
        {
          name: 'Raghunath Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered 17th-century hilltop temple built by Raja Jagat Singh for an Ayodhya deity',
            'Centerpiece of the world-famous Kullu Dussehra procession uniting 200+ local devtas',
            'Peaceful courtyard frames traditional Pahadi architecture above Sultanpur town'
          ]
        },
        {
          name: 'Bijli Mahadev Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Dramatic 2,460 m ridge shrine accessed via a rewarding 3 km pine-forest hike',
            'Legend holds lightning regularly strikes the 60-foot staff, shattering the clay lingam',
            'Unbeatable panoramic vista overlooking both the Kullu and Parvati valleys'
          ]
        },
        {
          name: 'Aakhara Bazaar & Bhuttico Shawl Emporium',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Kullu’s historic riverside market famous for vibrant geometric-bordered woolen shawls',
            'Bhuttico cooperative guarantees authentic handloom wool rather than synthetic imitations',
            'Stock up on Kullu topis, thick wool socks, orchard apples, and apricot jam'
          ]
        },
        {
          name: 'Nicholas Roerich Art Gallery (Naggar)',
          type: 'Museum & Culture',
          entryFeeInr: 50,
          avgDurationHrs: 1.5,
          points: [
            'Former Himalayan estate of celebrated Russian painter, writer, and explorer Roerich',
            'Displays luminous indigo-and-white canvases capturing high-altitude peaks and saints',
            'Quiet shaded garden preserves his vintage Dodge car and alpine research house'
          ]
        },
        {
          name: 'Beas River Rafting Point (Babeli)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 500,
          avgDurationHrs: 2,
          points: [
            'Thrilling Grade II–III whitewater stretch spanning 7 to 14 km between Babeli and Jhiri',
            'Framing scenery glides past apple terraces, pebble beaches, and pine slopes',
            'Best enjoyed March–June and October–November with certified guides'
          ]
        },
        {
          name: 'Great Himalayan National Park (Tirthan Side)',
          type: 'Wildlife',
          entryFeeInr: 100,
          avgDurationHrs: 4,
          points: [
            'UNESCO World Heritage sanctuary south of Kullu preserving alpine meadows and glaciers',
            'Habitat for snow leopards, Himalayan brown bears, blue sheep, and western tragopans',
            'Easily paired with peaceful trout fishing stays in nearby Tirthan or Jibhi'
          ]
        },
        {
          name: 'Dhalpur Maidan & Local Dham Kitchens',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Massive riverside ground hosting Kullu’s lively week-long Dussehra craft and food fair',
            'Local kitchens serve authentic Himachali Siddu dipped in walnut chutney and ghee',
            'Try fresh apple juice presses lining orchard highways in September–October'
          ]
        }
      ]
    },
    {
      city: 'Kasol',
      category: 'Adventure',
      bestSeason: 'Mar–Jun, Sep–Nov',
      recommendedDays: 3,
      lat: 32.0100,
      lng: 77.3150,
      overview: 'Set beside the roaring glacial Parvati River at 1,580 metres, Kasol is a compact backpacker hamlet encircled by towering cedar cliffs, hot springs, and apple villages. Dubbed the gateway to Kheerganga and Tosh, it pairs chilled riverside cafés and Israeli bakeries with deep-mountain Himalayan trekking routes.',
      thoughts: 'Use Kasol primarily as a vibrant base camp—walk 30 minutes uphill to serene Chalal village for quiet forest trails, and set off early for Kheerganga to reach the natural hot-spring pool before mist rolls in.',
      spots: [
        {
          name: 'Parvati River & Kasol Bridge',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Dramatic steel footbridge crossing rushing milky-teal Parvati River boulders',
            'Iconic gateway linking main Kasol lane to the serene pine trail toward Chalal',
            'Soothing white noise and towering sheer cliff walls define the village atmosphere'
          ]
        },
        {
          name: 'Manikaran Sahib Gurudwara',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Sacred Sikh pilgrimage shrine 4 km up-valley famed for boiling geothermal springs',
            'Community langar rice and lentils are naturally cooked inside steaming spring vats',
            'Free bathing pools separate hot mineral water directly alongside the icy river'
          ]
        },
        {
          name: 'Manikaran Lord Shiva & Ramchandra Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered 17th-century stone temple standing adjacent to the Sikh gurudwara complex',
            'Deeply tied to mythology of Goddess Parvati’s lost mani (earring) creating the springs',
            'Steady steam clouds rise dramatically over carved wooden shrines against sheer rock'
          ]
        },
        {
          name: 'Kasol Flea Market & Main Lane',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Lively mountain lane brimming with hand-knitted jackets, hemp bags, and dreamcatchers',
            'Sells wooden flutes, trekking poles, wool socks, and artisanal Himalayan jewelry',
            'Compact mountain village with no big malls—authentic bazaar charm defines shopping'
          ]
        },
        {
          name: 'Kheerganga Trek Trailhead (Barshaini)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 5,
          points: [
            'Legendary 12 km moderate forest trek climbing to 2,960 m alpine meadows',
            'Rewards hikers with a steaming natural hot-spring pool facing soaring snow peaks',
            'Accessible via scenic 16 km shared cab ride up the valley to Barshaini bridge'
          ]
        },
        {
          name: 'Chalal Pine Village Trail',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Gentle 30-minute river-cliff stroll through fragrant deodar forest into Chalal',
            'Preserves tranquil wooden Himachali homes and laid-back pinewood acoustic cafés',
            'Best golden-hour escape when central Kasol traffic gets busy'
          ]
        },
        {
          name: 'Tosh Village Day Trip',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'High-altitude wooden hamlet perched at 2,400 metres facing dramatic glacier walls',
            'No vehicles enter the village center—quiet paths wind past apple groves and peaks',
            'Stunning evening vantage watching golden alpenglow sweep across Parvati peaks'
          ]
        },
        {
          name: 'Evergreen & Little Italy Café Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Famous for authentic Israeli shakshuka, falafel, pita hummus, and warm nutella pancakes',
            'German Bakery serves fresh Himalayan pastries, lemon cakes, and strong mountain coffee',
            'Laid-back open terrace dining overlooking pines and drifting valley clouds'
          ]
        }
      ]
    },
    {
      city: 'Kaza (Spiti Valley)',
      category: 'Adventure',
      bestSeason: 'May–Oct',
      recommendedDays: 4,
      lat: 32.2276,
      lng: 78.0715,
      overview: 'Lying in a dramatic cold-desert Trans-Himalayan bowl at 3,800 metres beside the braided Spiti River, Kaza is the administrative heart of Spiti Valley. Surrounded by ochre eroded canyons, cliff-hugging millennium-old Buddhist monasteries, and the world’s highest motorable villages, it offers stark lunar beauty far from ordinary India.',
      thoughts: 'Take Day 1 very slow to acclimatize to 3,800 m—drink plenty of warm water and skip rushing straight up to Komic. Catch sunset from Key Monastery’s courtyard for unforgettable light across the valley.',
      spots: [
        {
          name: 'Key Monastery (Ki Gompa)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Iconic 11th-century Tibetan Buddhist monastery stacked like a fortress at 4,166 m',
            'Largest monastery in Spiti housing ancient thangkas, wind instruments, and manuscripts',
            'Hospitality shines with hot herbal sea-buckthorn tea offered inside the assembly hall'
          ]
        },
        {
          name: 'Hikkim World’s Highest Post Office',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Operating year-round at 4,440 metres in a remote sunlit mud-brick village',
            'Buy custom postcards stamped with the prized circular Hikkim high-altitude postmark',
            'Loop effortlessly alongside nearby Langza and Komic on one exhilarating high circuit'
          ]
        },
        {
          name: 'Langza Buddha Statue',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Serene 1,000-year-old giant golden Maitreya Buddha seated at 4,400 metres',
            'Backed majestically by the snow-crowned Chau Chau Kang Nilda peak',
            'Village slopes yield ancient marine ammonite fossils dating millions of years'
          ]
        },
        {
          name: 'Sakya Tangyud Monastery (Komic)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'One of the world’s highest monasteries perched near 4,587 m inside Komic village',
            'Fortified ochre-clay walls house rare ancient murals and a guarded Mahakala shrine',
            'Panoramic cold-desert vistas sweep seamlessly toward Tibetan border ridges'
          ]
        },
        {
          name: 'Kaza Main Bazaar & Spiti Ecosphere',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Compact high-altitude town market supplying winter gear, woolen socks, and prayer flags',
            'Ecosphere shop stocks organic sea-buckthorn tea, black pea jars, and handmade wool crafts',
            'No malls exist in remote Spiti—authentic cooperative shops define local shopping'
          ]
        },
        {
          name: 'Chicham Bridge',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Dramatic suspension bridge spanning a dizzying 1,000-foot deep rocky limestone gorge',
            'Located at 4,145 m, among Asia’s highest vehicular bridges connecting Chicham and Kibber',
            'Unmatched vertigo-inducing photo viewpoint en route to Kibber Wildlife Sanctuary'
          ]
        },
        {
          name: 'Kibber Wildlife Sanctuary Zone',
          type: 'Wildlife',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'High-altitude protected reserve famous across India for winter snow leopard sightings',
            'Regularly hosts Himalayan ibex, blue sheep (bharal), red fox, and golden eagles',
            'Hire experienced local Spiti trackers for responsible wildlife viewing'
          ]
        },
        {
          name: 'Café Sol & Himalayan Café Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Kaza surprises travellers with vibrant cafés serving wood-fired yak-cheese pizza',
            'Try authentic Spitian thukpa, steamed mutton/veg momos, and seabuckthorn lemonade',
            'Warm cozy interiors double as traveller boards sharing real-time Kunzum Pass road updates'
          ]
        }
      ]
    },
    {
      city: 'Chamba',
      category: 'Heritage',
      bestSeason: 'Mar–Jun, Oct–Dec',
      recommendedDays: 2,
      lat: 32.5534,
      lng: 76.1258,
      overview: 'Tucked deep inside the Ravi River valley at 996 metres, Chamba is a remarkably unspoilt medieval hill town founded in 920 CE by Raja Sahil Varman. Famed for 10th-century carved Shikhara temples, Pahari miniature paintings, and embroidered Chamba rumals, its wide emerald Chaugan maidan hosts the lively Minjar harvest fair.',
      thoughts: 'Walk down from Bhuri Singh Museum to the Laxmi Narayan temple complex late afternoon when warm sunlight highlights the dark slate-carved stone towers. Buy an authentic hand-embroidered Chamba rumal directly from local artisans.',
      spots: [
        {
          name: 'Laxmi Narayan Temple Complex',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Group of six exquisite 10th-century stone Shikhara temples built by Raja Sahil Varman',
            'Dedicated primarily to Lord Vishnu and Shiva with soaring wooden-umbrella finials',
            'Marvelously carved pillars and shrines survived centuries untouched in the Ravi valley'
          ]
        },
        {
          name: 'Chamunda Devi Temple (Chamba)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic wooden hilltop temple set high above town on Shah Madar hill',
            'Famous for intricately sculpted wood-ceiling panels depicting mythological tales',
            'Sweeping balcony vista gazes straight down across Chamba’s terracotta town grid'
          ]
        },
        {
          name: 'Harirai Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            '11th-century stone temple right beside the northwest corner of Chaugan ground',
            'Houses a rare bronze Chaturmurti Vishnu idol with four faces and intricate halo',
            'Protected ASI gem preserving classical medieval North Indian stone sculpture'
          ]
        },
        {
          name: 'Chaugan & Dogra Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Historic Dogra and Lakkar bazaars sell Chamba chappals, brassware, and embroidered rumals',
            'Chamba rumal silk handkerchiefs carry rare double-sided reversible miniature stitching',
            'Adjacent sprawling green Chaugan promenade anchors daily evening community life'
          ]
        },
        {
          name: 'Bhuri Singh Museum',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Opened in 1908 housing over 8,500 regional artifacts, coins, and royal copper plates',
            'Showcases priceless Kangra, Basohli, and Chamba Pahari miniature paintings',
            'Preserves rare carved fountain slabs and royal textiles from the Chamba dynasty'
          ]
        },
        {
          name: 'Akhand Chandi Palace',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Former royal palace perched majestically above the historic town built in the 1750s',
            'Blends Mughal and British influences with expansive painted Darbar halls',
            'Now operates largely as a government college offering striking exterior photography'
          ]
        },
        {
          name: 'Chamera Lake (Enroute Reservoir)',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Turquoise hydroelectric reservoir framed dramatically by steep green mountain walls',
            'Offers thrilling motorboat rides and calm scenic shoreline photo turnouts',
            'Dramatic contrast between still emerald waters and snow peaks rising upstream'
          ]
        },
        {
          name: 'Chamba Madra & Local Sweet Shop Lane',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Renowned locally for authentic Chamba Madra — chickpeas slow-cooked in spiced yogurt',
            'Pick up classic Chukh (fiery fermented green/red chili condiment) prized nationwide',
            'Old corner halwais dish out steaming jalebis and creamy mountain burfi'
          ]
        }
      ]
    },
    {
      city: 'Kasauli',
      category: 'Hill Station',
      bestSeason: 'Mar–Jun, Oct–Dec',
      recommendedDays: 2,
      lat: 30.9013,
      lng: 76.9649,
      overview: 'Perched atop a peaceful pine-covered ridge at 1,927 metres barely 60 km from Chandigarh, Kasauli is a tiny colonial cantonment town untouched by high-rise sprawl. Known for misty cobblestone walks, one of Asia’s oldest scotch distilleries, Christ Church, and crisp sunset views toward the glowing plains below.',
      thoughts: 'Stay off peak Saturday afternoons so you can stroll Upper Mall in complete birdsong quiet. Catch sunrise from Monkey Point—leave phones and cameras behind at the Air Force gate check.',
      spots: [
        {
          name: 'Christ Church Kasauli',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Gothic grey-stone Anglican church consecrated in 1853 shaded by towering deodars',
            'Built in cross-shaped floor plan with imported English stained-glass windows',
            'Peaceful center of the quiet Upper Mall pedestrian promenade'
          ]
        },
        {
          name: 'Monkey Point (Manki Point)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Kasauli’s highest summit (2,000 m) inside an active Air Force station precinct',
            'Houses a hilltop Hanuman shrine linked to the Sanjeevani herb myth of the Ramayana',
            'Clear days reveal twinkling Sutlej loops and distant snow ranges; carry valid ID'
          ]
        },
        {
          name: 'Shirdi Sai Baba / Baba Balak Nath Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Serene hilltop shrine perched overlooking rolling Shivalik valleys near Graner',
            'Quiet pine-surrounded sanctuary deeply revered by local Pahadi communities',
            'Accessible via gentle curving ridge walk from central town'
          ]
        },
        {
          name: 'Heritage Market (Mall Road)',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Compact cobbled colonial bazaar selling woolens, Tibetan trinkets, and fruit wines',
            'Famous for wooden walking sticks, local plum jams, and fresh apple chutneys',
            'Small pedestrianized lane retaining slow-paced mid-century charm'
          ]
        },
        {
          name: 'Sunset Point & Gilbert Trail',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Serene 1.5 km stone footpath curving gently along the edge of dense pine cliffs',
            'Renowned for fiery golden sunsets melting across the distant Chandigarh plains',
            'Completely vehicle-free trail cherished by birdwatchers and quiet strollers'
          ]
        },
        {
          name: 'Kasauli Brewery (Mohan Meakin)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Founded in 1820s by Edward Dyer, among the oldest operating distilleries in Asia',
            'Produces the iconic Old Monk heritage lineage and Solan No. 1 single malt',
            'Historic red-brick masonry buildings preserve rare Victorian industrial engineering'
          ]
        },
        {
          name: 'Gurkha Fort (Subathu)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Early 19th-century hilltop stronghold 16 km away tied to Gurkha commander Amar Singh Thapa',
            'Features historic cannons and sweeping views across untouched pine ridgelines',
            'Scenic quiet excursion easily completed in a calm half-day loop'
          ]
        },
        {
          name: 'Narinder Sweet House & Café Rudra',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Narinder Sweet House has served legendary crispy bun samosas and gulab jamun for decades',
            'Hilltop cafés along Mall Road pair wood-fired pizza and hot cocoa with valley mist',
            'Simple honest small-town comfort food defining the nostalgic Kasauli weekend'
          ]
        }
      ]
    },
    {
      city: 'Bir Billing',
      category: 'Adventure',
      bestSeason: 'Mar–Jun, Oct–Nov',
      recommendedDays: 3,
      lat: 32.0439,
      lng: 76.7204,
      overview: 'Set amid lush Kangra Valley tea gardens and Dhauladhar foothills, the twin villages of Bir (landing zone, 1,525 m) and Billing (take-off site, 2,400 m) form India’s undisputed paragliding capital and host of international aerial championships. Beyond soaring flights, Bir offers serene Tibetan monasteries, pottery studios, and golden sunset cafés.',
      thoughts: 'Book your tandem paragliding slot for the crisp afternoon thermal window finishing at sunset right onto the landing meadow. Stay 200 metres off the landing strip so you can cycle quietly between monasteries and bakeries.',
      spots: [
        {
          name: 'Billing Take-Off Site & Landing Meadow',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'World-class paragliding arena ranked among the top ten flying sites globally',
            '2,400 m takeoff meadow launches tandem flights soaring 20–30 minutes down to Bir',
            'Landing zone turns into an electric golden-hour picnic lawn every evening'
          ]
        },
        {
          name: 'Chokling Monastery',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Majestic white-and-gold Tibetan monastery encircled by lush green hills and stupas',
            'Houses a serene Padmasambhava statue and tranquil courtyard gardens',
            'Striking butter-lamp prayers and mountain light attract photographers daily'
          ]
        },
        {
          name: 'Baijnath Shiva Temple (Nearby)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Exquisite 13th-century Nagara-style stone temple 12 km from Bir dedicated to Shiva',
            'Celebrated for finely sculpted stone arches set against soaring Dhauladhar peaks',
            'One of the finest intact medieval stone temples surviving in Himachal Pradesh'
          ]
        },
        {
          name: 'Bir Tibetan Colony & Craft Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Walkable village lane stocked with handwoven rugs, ceramic mugs, woolens, and thangkas',
            'Features independent pottery workshops like Andretta nearby and boutique zero-waste stores',
            'No malls — authentic artisan studios and eco-shops define Bir’s shopping charm'
          ]
        },
        {
          name: 'Deer Park Institute',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Non-profit center dedicated to classical Indian wisdom, Buddhist philosophy, and arts',
            'Occupies a serene red-roofed hillside courtyard offering workshops and meditation',
            'Open to curious drop-in visitors seeking reflective quiet away from tourist noise'
          ]
        },
        {
          name: 'Bangoru Waterfall',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Hidden 100-foot cascade tucked inside tranquil oak and rhododendron forest',
            'Reached by a scenic 25-minute uphill walk starting from Gunehar village',
            'Refreshing cold rock pools offer a serene morning outing before flying'
          ]
        },
        {
          name: 'Bir Tea Gardens & Factory',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic undulating Kangra green-tea terraces carpeting the gentle valley floor',
            'Short guided tours explain traditional orthodox processing of fragrant Kangra teas',
            'Great place to purchase crisp single-estate loose leaf tins straight from source'
          ]
        },
        {
          name: 'Garden Café & June 16 Bakery Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Bir boasts one of Himachal’s richest indie café scenes clustered around Tibetan Colony',
            'Renowned for fresh sourdough toast, Laphing, Tibetan thukpa, and artisan cheesecakes',
            'Cycle lazily between sunlit gardens as dozens of gliders drift overhead'
          ]
        }
      ]
    }
  ],
  'Jammu & Kashmir': [
    {
      city: 'Srinagar',
      category: 'Nature',
      bestSeason: 'Apr–Jun, Sep–Nov',
      recommendedDays: 4,
      lat: 34.0837,
      lng: 74.7973,
      overview: 'Set at 1,585 metres across the shimmering Jhelum River and mirror-calm Dal Lake, Srinagar has been the storied summer capital of Kashmir for centuries. Its wooden cedar houseboats, Persian terraced Mughal gardens, ancient hilltop shrines, and labyrinthine Old City silk and saffron bazaars radiate unmistakable poetic grace.',
      thoughts: 'Take a dawn shikara glide through the floating vegetable market around 5:30 AM before motor ripples wake Dal Lake. Pair golden-hour sunset at Pari Mahal with authentic Kashmiri kahwa inside a carved walnut houseboat.',
      spots: [
        {
          name: 'Dal Lake & Traditional Houseboats',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Iconic 22 sq km urban lake ringed by the majestic Zabarwan mountain amphitheatre',
            'Famous for hand-carved deodar houseboats and drifting shikara rides among lotus beds',
            'Early mornings reveal the lively floating vegetable and flower market on calm water'
          ]
        },
        {
          name: 'Shankaracharya Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Ancient stone Shiva shrine perched at 1,100 feet atop Takht-e-Sulaiman hill',
            'Traditionally traced back over 2,000 years and restored in the 8th century',
            'Panoramic summit overlooks all of Dal Lake, Old Srinagar, and snow ridges'
          ]
        },
        {
          name: 'Hazratbal Shrine',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Pristine white-marble lakeside mosque built along the northern shore of Dal Lake',
            'Houses a revered relic believed to be the Moi-e-Muqqadas of Prophet Muhammad',
            'Reflected serenity against snow peaks makes it Srinagar’s most tranquil sacred site'
          ]
        },
        {
          name: 'Lal Chowk & City Walk Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Historic Ghanta Ghar square anchors flagship Kashmiri pashmina, carpet, and walnut shops',
            'City Walk Mall on Residency Road supplies contemporary fashion brands and modern dining',
            'Verify GI certification tags before buying saffron, Kani shawls, or silk carpets'
          ]
        },
        {
          name: 'Mughal Gardens (Nishat & Shalimar)',
          type: 'Heritage & Fort',
          entryFeeInr: 50,
          avgDurationHrs: 2.5,
          points: [
            '17th-century terraced Persian charbagh gardens cascading downward toward Dal Lake',
            'Ancient chinar trees blaze crimson and gold each October and November',
            'Fountain pavilions preserve Mughal stone water channels built under Jahangir'
          ]
        },
        {
          name: 'Indira Gandhi Memorial Tulip Garden',
          type: 'Nature & Viewpoint',
          entryFeeInr: 75,
          avgDurationHrs: 2,
          points: [
            'Asia’s largest tulip garden sprawling across 30 hectares on Zabarwan foothills',
            'Blooms dramatically every April with over 1.5 million tulips across 60+ varieties',
            'Backed directly by crisp misty hills overlooking turquoise Dal waters'
          ]
        },
        {
          name: 'Pari Mahal',
          type: 'Heritage & Fort',
          entryFeeInr: 25,
          avgDurationHrs: 1.5,
          points: [
            'Seven-terraced 17th-century stone astronomical library built by Prince Dara Shikoh',
            'Graceful arched galleries frame sweeping golden-hour silhouettes of Srinagar',
            'Significantly calmer and airier than the lower roadside Mughal gardens'
          ]
        },
        {
          name: 'Old City Wazwan & Jamia Masjid Lane',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Savour classic Kashmiri Wazwan dishes — rogan josh, gushtaba, yakhni, and tabak maaz',
            'Sip saffron-infused kahwa with crushed almonds beside historic wooden bakeries (kandurs)',
            'Nearby 14th-century Jamia Masjid showcases 378 monumental carved deodar pillars'
          ]
        }
      ]
    },
    {
      city: 'Gulmarg',
      category: 'Adventure',
      bestSeason: 'Dec–Mar (Snow), Apr–Jun (Meadows)',
      recommendedDays: 2,
      lat: 34.0484,
      lng: 74.3805,
      overview: 'Literally meaning "Meadow of Flowers", Gulmarg occupies a breathtaking alpine bowl at 2,650 metres in the Pir Panjal Range. Famed in summer for emerald golf links and wildflower carpets and in winter for deep Himalayan powder skiing, it hosts one of the world’s highest passenger cable cars soaring nearly to 4,000 metres.',
      thoughts: 'Book Gulmarg Gondola Phase 1 and Phase 2 tickets online weeks ahead—slots vanish fast in both snow and May meadow seasons. Carry windproof gloves and polarized sunglasses even on sunny alpine afternoons.',
      spots: [
        {
          name: 'Gulmarg Gondola (Phase 1 & 2)',
          type: 'Face of the City',
          entryFeeInr: 740,
          avgDurationHrs: 3.5,
          points: [
            'One of the world’s highest aerial cable cars ascending to 3,980 m at Apharwat Ridge',
            'Phase 1 reaches Kongdoori meadow; Phase 2 delivers stark high-altitude snow panoramas',
            'Clear days reveal dramatic Nanga Parbat horizons across the distant western skyline'
          ]
        },
        {
          name: 'Maharani Temple (Mohineshwar Shivalaya)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Iconic bright-red pitched-roof Shiva temple built in 1915 by Maharaja Hari Singh’s wife',
            'Stands photogenically on a gentle grassy knoll overlooking the central bowl',
            'Famous Bollywood filming backdrop retaining serene morning bell ringing'
          ]
        },
        {
          name: 'St. Mary’s Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            '120-year-old Victorian grey-stone and wooden shingle church set near the golf greens',
            'Blends alpine charm with fine stained-glass arches glowing brightly against winter snow',
            'Rebuilt and carefully conserved as one of Gulmarg’s most photogenic heritage icons'
          ]
        },
        {
          name: 'Gulmarg Promenade & Main Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Compact alpine village market offering ski gear rentals, woolens, and Kashmiri shawls',
            'Small craft emporiums stock authentic papier-mâché boxes, dry fruits, and saffron',
            'No malls in the high meadow—browse wooden cabin boutiques around the taxi stand'
          ]
        },
        {
          name: 'Apharwat Peak & Frozen Alpather Lake',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Towering 4,390 m ridge anchoring India’s premier backcountry ski and snowboard slopes',
            'Short trek or pony ride past Phase 2 reveals triangular high-altitude Alpather Lake',
            'Ice blocks often remain floating across the emerald basin well into June'
          ]
        },
        {
          name: 'Gulmarg Golf Course',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'One of the world’s highest 18-hole championship golf courses sitting at 2,650 m',
            'Historically founded by British officers in 1911 amid vibrant alpine wildflowers',
            'Blanketed completely beneath several feet of snow during winter ski months'
          ]
        },
        {
          name: 'Outer Circular Walk & Strawberry Valley',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Gentle 11 km pine-lined ring road wrapping around the quiet edges of Gulmarg bowl',
            'Strawberry Valley hides lush emerald clearings framed by tall Himalayan firs',
            'Unmatched escape from pony hawkers near the main gondola ticket plaza'
          ]
        },
        {
          name: 'Highlands Park & Local Kashmiri Tea Stalls',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Warm fireplace lounges serve steaming kahwa, noon chai, and hot mutton yakhni',
            'Slope-side shacks dish out quick Maggi bowls and grilled corn in crisp snow air',
            'Fine heritage dining rooms overlook sweeping pine slopes lit after dusk'
          ]
        }
      ]
    },
    {
      city: 'Pahalgam',
      category: 'Nature',
      bestSeason: 'Apr–Jun, Sep–Nov',
      recommendedDays: 3,
      lat: 34.0161,
      lng: 75.3150,
      overview: 'Positioned at 2,130 metres where the roaring glacial Lidder and Sheshnag rivers converge, Pahalgam ("Valley of Shepherds") unfolds in pine-fringed meadows framed by dramatic snow peaks. Famous as a base camp for the sacred Amarnath Yatra pilgrimage, it enchants travellers with Betaab Valley, Aru hamlets, and sparkling trout streams.',
      thoughts: 'You must hire a local Pahalgam union cab to visit Betaab, Aru, and Chandanwari—arrive early to split off toward quiet Aru meadows before tour buses arrive. Bring sturdy sneakers for muddy Baisaran pine slopes.',
      spots: [
        {
          name: 'Betaab Valley',
          type: 'Face of the City',
          entryFeeInr: 100,
          avgDurationHrs: 2,
          points: [
            'Postcard-perfect emerald meadow flanked by towering deodar slopes and snow walls',
            'Named after the classic 1983 Hindi film shot beside its clear glacial river bridge',
            'Includes manicured riverside lawns, wooden picnic pavilions, and mountain backdrops'
          ]
        },
        {
          name: 'Mamleshwar Shiva Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Ancient 12th-century stone temple standing on a quiet bluff overlooking the Lidder',
            'Built around a natural crystal spring with classical Kashmiri pyramidal stonework',
            'Locally revered in legends linking Lord Ganesha guarding Goddess Parvati’s chamber'
          ]
        },
        {
          name: 'Chandanwari & Amarnath Base Trail',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Dramatic 2,895 m glacial canyon serving as the traditional Amarnath Yatra starting point',
            'Snow bridges often linger across the rushing stream right into early summer',
            'Scenic 16 km winding river drive climbs past pine ledges and waterfalls'
          ]
        },
        {
          name: 'Pahalgam Main Market & Kashmiri Arts',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Bustling riverside boulevard stocked with embroidered pherans, shawls, and cricket bats',
            'Famous local specialty is dried morel mushrooms (guchhi), walnuts, and Kashmiri honey',
            'No malls — traditional family craft shops and wool emporiums anchor the town center'
          ]
        },
        {
          name: 'Aru Valley',
          type: 'Nature & Viewpoint',
          entryFeeInr: 100,
          avgDurationHrs: 2.5,
          points: [
            'Idyllic wooden log-cabin village 12 km up-valley serving as Kolahoi Glacier trailhead',
            'Wide wildflower pastures burst with buttercups and grazing ponies in spring and summer',
            'Far quieter and more authentic than the bustling central Pahalgam strip'
          ]
        },
        {
          name: 'Baisaran Meadow ("Mini Switzerland")',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Elevated hilltop meadow ringed solidly by dense pine forests 5 km above town',
            'Reached by sturdy uphill hike or pony trek offering sweeping Lidder valley panoramas',
            'Provides open panoramic backdrops toward snowy Pir Panjal peaks'
          ]
        },
        {
          name: 'Lidder River Park & Golf Club',
          type: 'Lake/Park',
          entryFeeInr: 30,
          avgDurationHrs: 1.5,
          points: [
            'Peaceful boulder-strewn riverfront parks perfect for afternoon picnics and foot-soaking',
            'Adjacent alpine 18-hole Lidder Valley Golf Course sweeps dramatically beneath cliffs',
            'Popular starting point for seasonal trout angling permits and gentle whitewater rafting'
          ]
        },
        {
          name: 'Troutbeat & Café Log Inn Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Signature dining highlight is fresh pan-grilled Lidder rainbow trout in herb butter',
            'Cozy wooden bakeries serve warm apple pie, almond kahwa, and Kashmiri breads',
            'Dana Pani offers well-loved pure-vegetarian North Indian and Gujarati meals'
          ]
        }
      ]
    },
    {
      city: 'Sonamarg',
      category: 'Nature',
      bestSeason: 'May–Oct',
      recommendedDays: 2,
      lat: 34.3033,
      lng: 75.2932,
      overview: 'Meaning "Meadow of Gold", Sonamarg sits at 2,800 metres in the soaring Sindh Valley along the legendary highway linking Srinagar to Zoji La pass and Ladakh. Jagged snow-laced spires, sweeping glacier moraines, and crystalline emerald rivers make it Kashmir’s premier high-altitude alpine gateway.',
      thoughts: 'Walk or take a shared pony across the gentle river valley to Thajiwas Glacier early morning before noon clouds drape the ice wall. Layer generously—even sunny June days turn chilly as soon as mountain wind rises.',
      spots: [
        {
          name: 'Thajiwas Glacier',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Spectacular snowfield and cascading waterfalls perched just 3–4 km from main town',
            'Easily reached by a crisp 1-hour scenic meadow hike or guided pony ride',
            'Surrounded by pine stands, silver birch groves, and towering serrated granite spires'
          ]
        },
        {
          name: 'Baltal Amarnath Base Camp',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Dramatic high-altitude glacial plain serving as the shorter steep Amarnath Yatra trailhead',
            'Framed closely by sheer rugged peaks rising straight from the winding Sindh River',
            'Buzzes with spiritual devotion each summer during the July–August pilgrimage window'
          ]
        },
        {
          name: 'Kheer Bhawani Enroute Shrine (Ganderbal)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered marble Goddess Ragnya Devi shrine standing over a mystical color-changing spring',
            'Located in Tullamulla village on the scenic approach from Srinagar to Sonamarg',
            'Deeply spiritual Kashmiri Pandit pilgrimage site shaded by majestic ancient chinars'
          ]
        },
        {
          name: 'Sonamarg Main Bazaar & Wool Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Seasonal highway market offering woolens, rain ponchos, Kashmiri saffron, and dry fruits',
            'Small mountain stalls sell warm gloves and rental snow boots for glacier treks',
            'No commercial malls — simple high-altitude provisioning characterizes Sonamarg'
          ]
        },
        {
          name: 'Zoji La Pass & Zero Point',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Thrilling 3,528 m mountain pass carved dramatically into sheer cliffs dividing Kashmir and Ladakh',
            'Zero Point often holds deep roadside snowbanks right through early summer',
            'Verify BRO road timings and convoy clearance before ascending past Baltal'
          ]
        },
        {
          name: 'Krishnasar & Vishansar Twin Lakes Trekhead',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Sonamarg launches the famed Kashmir Great Lakes trek crossing seven glacial tarns',
            'Even short day hikes toward Nilagrad reveal rare reddish mineral-tinted mountain streams',
            'Meadow slopes explode with poppies, daisies, and blue iris during July–August'
          ]
        },
        {
          name: 'Sindh River Rafting & Trout Spots',
          type: 'Lake/Park',
          entryFeeInr: 400,
          avgDurationHrs: 2,
          points: [
            'Thrilling clear-water rafting stretches run along emerald rapids below snow peaks',
            'Quiet pebble riverbanks make ideal picnic pauses beside pine-covered boulders',
            'Renowned regionally for pristine snow-fed Himalayan trout habitats'
          ]
        },
        {
          name: 'Highway Dhabas & Alpine Café Strip',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Cozy wooden dhabas serve piping hot rajma chawal, Kashmiri pulao, and spicy Maggi',
            'Warm cups of saffron kahwa and crisp flaky bakery biscuits revive chilled hikers',
            'Open-deck riverside spots deliver unbeatable snowy peaks with every sip'
          ]
        }
      ]
    },
    {
      city: 'Jammu',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 32.7266,
      lng: 74.8570,
      overview: 'Perched along the rolling Tawi River foothills, Jammu is celebrated as the "City of Temples" and winter capital of Jammu & Kashmir. Its skyline gleams with gilded temple spires rising above Dogra palaces, Mughal gardens, and bustling Old City bazaars stocked with famed Dogra cuisine and Basmati rice.',
      thoughts: 'Climb up to Bahu Fort around dusk when the terraced Bagh-e-Bahu fountains illuminate overlooking the glowing Tawi Valley. Pair breakfast with crisp local kaladi kulcha and authentic sundh-panjeeri sweets.',
      spots: [
        {
          name: 'Raghunath Temple',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Colossal 19th-century Dogra temple complex begun by Maharaja Gulab Singh in 1835',
            'Comprises seven gilded-spire shrines enshrining Lord Rama and major Hindu deities',
            'Houses a priceless library preserving over 6,000 ancient Sanskrit manuscripts'
          ]
        },
        {
          name: 'Bawe Wali Mata Temple & Bahu Fort',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Ancient hilltop fortress overlooking the Tawi River linked to Raja Bahulochan',
            'Contains the deeply revered black-marble Goddess Kali shrine inside fort ramparts',
            'Adjacent terraced Bagh-e-Bahu gardens include a walk-through underground aquarium'
          ]
        },
        {
          name: 'Ranbireshwar Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Grand 1883 Shiva temple built by Maharaja Ranbir Singh near Shalimar Road',
            'Contains a towering 7.5-foot crystal lingam alongside galleries of thousands of saligrams',
            'Admired for calm cavernous stone halls painted softly with sacred murals'
          ]
        },
        {
          name: 'Wave Mall & Raghunath Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Wave Mall on Narwal road provides modern multiplex cinema, apparel, and food court',
            'Historic Raghunath Bazaar is Jammu’s iconic strip for dry fruits, walnuts, and woolens',
            'Famous for Dogri shawls, RS Pura Basmati rice, and artisanal rajma packs'
          ]
        },
        {
          name: 'Mubarak Mandi Palace Complex',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Historic royal residence of Dogra Maharajas blending Rajput, Mughal, and European styles',
            'Contains the pink-stoned Sheesh Mahal and restored Dogra Art Museum collection',
            'Museum displays rare 18th-century Basohli miniature paintings and gold-handled swords'
          ]
        },
        {
          name: 'Amar Mahal Palace Museum',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'French château-styled red sandstone palace overlooking the sweeping Tawi gorge',
            'Showcases a 120 kg solid-gold royal throne, Pahari miniatures, and royal family portraits',
            'Maintained gracefully by the Hari-Tara Charitable Trust since 1975'
          ]
        },
        {
          name: 'Mansar Lake (Excursion)',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Serene forest-rimmed sacred lake located 60 km east surrounded by Shivalik slopes',
            'Home to ancient Sheshnag shrine, boating decks, and playful freshwater fish',
            'Popular quiet family day outing with small wildlife park nearby'
          ]
        },
        {
          name: 'Kacchi Chawni & Dogra Food Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Taste iconic crispy pan-seared Dogri kaladi cheese stuffed inside toasted kulchas',
            'Famous local staples include authentic rajma chawal, kimb chaat, and chocolate barfi',
            'Pahalwan’s and Rawal Pindi corners draw steady evening queues across generations'
          ]
        }
      ]
    },
    {
      city: 'Katra',
      category: 'Spiritual',
      bestSeason: 'Mar–Jun, Sep–Nov',
      recommendedDays: 2,
      lat: 32.9916,
      lng: 74.9319,
      overview: 'Nestled at the foot of the dramatic three-peaked Trikuta Mountains 45 km north of Jammu, Katra is the vibrant spiritual base town for the revered Mata Vaishno Devi pilgrimage. Millions of devotees annually ascend its illuminated 13 km ridge path to seek blessings inside the ancient mountain cave shrine.',
      thoughts: 'Register your RFID Yatra Parchi online early before starting the trek. Begin climbing after 5 PM to avoid midday heat and enjoy breathtaking views of Katra sparkling far below the ridge.',
      spots: [
        {
          name: 'Mata Vaishno Devi Bhawan',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 6,
          points: [
            'One of India’s most sacred pilgrimage shrines set inside a cave at 5,200 feet',
            'Reached by 13 km paved mountain walkway from Banganga, battery cars, or helicopter',
            'Continuous chanting of "Jai Mata Di" creates unforgettable devotional energy day and night'
          ]
        },
        {
          name: 'Bhairavnath Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Hilltop shrine positioned 2.5 km above Bhawan fulfilling the traditional pilgrimage loop',
            'Connected conveniently from the main shrine by a swift 3-minute aerial passenger ropeway',
            'Commands sweeping panoramic vistas across snow-topped Shivalik peaks'
          ]
        },
        {
          name: 'Ardh Kuwari Cave (Garbh Joon)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Midway sacred resting cave roughly 6 km uphill symbolizing Goddess Vaishno’s meditation',
            'Narrow symbolic passage is believed to bless pilgrims with spiritual renewal',
            'Includes well-organized resting halls, medical aid, and hot vegetarian bhojanalayas'
          ]
        },
        {
          name: 'Katra Main Bazaar & Fountain Chowk',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Bustling pilgrim market specializing in Kashmiri dry fruits, saffron, and wooden mementos',
            'Pick up walnuts, almonds, Dogri woolens, and blessed temple prasad packets',
            'No large malls — lively pedestrianized heritage shopping lanes define Katra town'
          ]
        },
        {
          name: 'Nau Devi Cave Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Atmospheric natural subterranean cave shrine 10 km from Katra along Reasi road',
            'Houses nine sacred rock formations revered as manifestations of Goddess Durga',
            'Far calmer and less hurried than the bustling main mountain corridor'
          ]
        },
        {
          name: 'Shiv Khori Cave Shrine (Excursion)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Spectacular 200-metre natural limestone cave shrine housing a 4-foot swayambhu lingam',
            'Located amid scenic mountains roughly 70 km west of Katra near Ransoo',
            'Intricate natural stalactite ceilings glimmer softly under dim amber lighting'
          ]
        },
        {
          name: 'Jhajjar Kotli Stream',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Crystal-clear pebble mountain stream situated 15 km south on the Jammu–Katra highway',
            'Shaded boulders and cool flowing waters make a refreshing post-trek stopover',
            'Simple riverside parks and cafeterias cater well to resting families'
          ]
        },
        {
          name: 'Pure Veg Pilgrim Kitchens & Bhojanalayas',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Strictly pure-vegetarian town serving sattvic meals without onion or garlic',
            'Local favorites include Amritsari kulche, hot rajma chawal, kadhi, and thick lassi',
            'Shrine Board bhojanalayas serve hygienic budget-friendly meals at key trail stops'
          ]
        }
      ]
    },
    {
      city: 'Patnitop',
      category: 'Hill Station',
      bestSeason: 'Mar–Jun, Dec–Feb (Snow)',
      recommendedDays: 2,
      lat: 33.0815,
      lng: 75.3358,
      overview: 'Crowned with towering deodar cedars on a serene plateau at 2,024 metres in the lower Himalayan Shivaliks, Patnitop offers an accessible, unhurried alpine escape along the Jammu–Srinagar corridor. Sweeping valley sunsets, paragliding slopes at Sanasar, and crisp winter snowfalls make it a classic regional weekend retreat.',
      thoughts: 'Take the sleek Skyview Patnitop gondola down to Sanget Valley for effortless bird’s-eye pine views, and save a crisp morning for quiet meadow walks around nearby Sanasar lake.',
      spots: [
        {
          name: 'Skyview Patnitop Gondola & Meadow',
          type: 'Face of the City',
          entryFeeInr: 750,
          avgDurationHrs: 2.5,
          points: [
            'One of India’s highest-clearance scenic ropeways spanning 2.8 km above thick forests',
            'Links Sanget base valley smoothly up to the pine ridge overlooking Chenab slopes',
            'Includes ziplining, magic carpet rides, and panoramic rooftop viewing cafés'
          ]
        },
        {
          name: 'Naag Mandir (Mantalai / Patnitop)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered 600-year-old wooden serpent deity temple tucked near the grassy plateau',
            'Showcases traditional conical Dogra timber architecture shaded by ancient deodars',
            'Hosts lively annual fairs every Nag Panchami attracting hill villagers'
          ]
        },
        {
          name: 'Sudh Mahadev Temple (Nearby)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Ancient revered Shiva shrine sitting amid scenic valley slopes 19 km from Patnitop',
            'Preserves an enormous ancient iron trident and timeless sacred spring pool',
            'Easily paired alongside historic Gauri Kund spring en route'
          ]
        },
        {
          name: 'Patnitop Circular Bazaar & Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Small hilltop strip stocking woolen jackets, hill honey, walnuts, and wooden crafts',
            'Famous local specialty is warm freshly cooked Kud Patisa sweet from nearby Kud town',
            'No malls exist — relaxed alpine roadside stalls supply everyday souvenirs'
          ]
        },
        {
          name: 'Nathatop Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'High windswept ridge at 2,711 metres 14 km above Patnitop offering huge panoramas',
            'Popular launch zone for tandem paragliding soaring over deep forested ravines',
            'Blanketed reliably with deep play-friendly snow throughout January–February'
          ]
        },
        {
          name: 'Sanasar Meadow & Lake',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Twin alpine villages forming a cup-shaped lush emerald meadow ringed by thick pines',
            'Often nicknamed "Mini Gulmarg" for paragliding, rock climbing, and lakeside strolls',
            'Significantly quieter than Patnitop during peak summer holiday weekends'
          ]
        },
        {
          name: 'Billoo Ki Powri & Pine Trails',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic hand-hewn stone staircase featuring 270 scenic shaded forest steps',
            'Constructed in early 20th century offering a gentle alternative route to Batote',
            'Serene woodland light makes it a hidden favorite among peaceful walkers'
          ]
        },
        {
          name: 'Kud Patisa & Hilltop Dhabas',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Stop in neighboring Kud town for steaming fresh ghee-rich Prem Sweets Patisa',
            'Hilltop cafés dish out hot rajma chawal, tandoori parathas, and steaming ginger tea',
            'Classic highway comfort fare framed by drifting mountain clouds'
          ]
        }
      ]
    },
    {
      city: 'Anantnag',
      category: 'Nature',
      bestSeason: 'Apr–Jun, Sep–Nov',
      recommendedDays: 2,
      lat: 33.7311,
      lng: 75.1487,
      overview: 'Known as the "Land of Countless Springs" in the fertile south of Kashmir Valley, Anantnag preserves astonishing 8th-century stone ruins alongside shimmering Mughal water gardens like Verinag and Kokernag. Its ancient heritage connects the historic Martand Sun Temple directly to serene alpine retreats.',
      thoughts: 'Arrive at Martand Sun Temple late afternoon when golden light strikes its colossal sculpted limestone colonnades—you will often have the entire historic plateau nearly to yourself. Pair with Verinag’s octagonal emerald spring.',
      spots: [
        {
          name: 'Martand Sun Temple Ruins',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Monumental 8th-century limestone temple built by King Lalitaditya Muktapida',
            'Set majestically on an elevated karewa plateau facing sweeping snow-topped Pir Panjal ridges',
            'Considered one of the finest architectural masterpieces of ancient Kashmir'
          ]
        },
        {
          name: 'Verinag Spring & Mughal Garden',
          type: 'Nature & Viewpoint',
          entryFeeInr: 30,
          avgDurationHrs: 1.5,
          points: [
            'Deep octagonal turquoise spring serving as the legendary source of the Jhelum River',
            'Surrounded by arched stone arcades commissioned by Emperor Jahangir in 1620',
            'Chinar-shaded Persian water channels shimmer brightly against emerald hillside lawns'
          ]
        },
        {
          name: 'Mattan (Surya Kund & Martand Tirth)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Sacred Hindu and Sikh pilgrimage precinct built around teeming natural spring pools',
            'Surrounded by serene wooden shrines shaded beneath ancient chinar canopies',
            'Long-revered spiritual stopover along the historic road toward Pahalgam'
          ]
        },
        {
          name: 'Uma Bhagwati / Devibal Shrine',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Historic sacred spring temple situated inside old Anantnag preserving centuries-old faith',
            'Tranquil water tank surrounded by carved timber walkways and stone ghats',
            'Deeply intertwined with traditional Kashmiri Shaivite heritage'
          ]
        },
        {
          name: 'Lal Chowk Anantnag & Reshi Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Vibrant town bazaar specializing in Kashmir willow cricket bats, walnuts, and woolens',
            'Nearby Sangam highway corridor boasts world-famous handmade cricket bat workshops',
            'Traditional shops also supply copper samovars and embroidered pherans'
          ]
        },
        {
          name: 'Achabal Mughal Garden',
          type: 'Heritage & Fort',
          entryFeeInr: 30,
          avgDurationHrs: 1.5,
          points: [
            'Charming 1620 pleasure garden developed by Empress Nur Jahan around a mountain spring',
            'Features cascading stone waterfalls, terraced chinar lawns, and a trout hatchery',
            'Significantly less crowded than Srinagar’s bustling shoreline gardens'
          ]
        },
        {
          name: 'Kokernag Botanical Garden & Springs',
          type: 'Lake/Park',
          entryFeeInr: 30,
          avgDurationHrs: 2,
          points: [
            'Largest natural freshwater spring cluster in Kashmir framed by Asia’s major trout farm',
            'Water famously resembles a rooster’s claw splitting into clear medicinal channels',
            'Lush manicured rose gardens make it a favorite calm picnic escape'
          ]
        },
        {
          name: 'Anantnag Kandur & Bakery Lanes',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Dawn bakery ovens bake flaky girda, lavaasa, and sesame-crusted kulchas',
            'Enjoy hearty Rogan Josh, Nadru Yakhni (lotus stem), and rich salted noon chai',
            'Warm hospitable town eateries reveal authentic everyday southern Kashmiri flavor'
          ]
        }
      ]
    },
    {
      city: 'Yusmarg',
      category: 'Nature',
      bestSeason: 'Apr–Jun, Sep–Nov',
      recommendedDays: 1,
      lat: 33.8318,
      lng: 74.6665,
      overview: 'Hidden inside Budgam district barely 47 km southwest of Srinagar, Yusmarg ("Meadow of Jesus") is an astonishingly quiet alpine pasture rimmed solidly by dense fir forests and soaring Pir Panjal peaks. Untouched by large resort hotels or heavy crowds, it feels like stepping onto a secret Himalayan postcard.',
      thoughts: 'Take a peaceful 4 km morning forest stroll down to crystalline Nilnag Lake beneath towering deodars—bring your own packed lunch since eateries inside the meadow remain pleasantly minimal.',
      spots: [
        {
          name: 'Yusmarg Alpine Meadow',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Sweeping untouched emerald valley resting at 2,396 m framed by Sunset and Tatakooti peaks',
            'Virtually free of commercial crowds compared to bustling Gulmarg or Pahalgam',
            'Gentle grassy slopes explode with yellow buttercups and wildflowers after snowmelt'
          ]
        },
        {
          name: 'Charar-i-Sharief Shrine (Enroute)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'One of Kashmir’s most revered Sufi shrines dedicated to 15th-century saint Nund Rishi',
            'Carved cedar mosque honoring Sheikh Noor-ud-din Noorani, patron saint of Kashmir',
            'Sits gracefully atop a ridge along the picturesque drive from Srinagar'
          ]
        },
        {
          name: 'Mata Sharda / Local Shiva Shrine (Budgam)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Serene hillside sanctuary visited along the quiet valley approaches in Budgam',
            'Peaceful traditional village shrine steeped in timeless regional devotion',
            'Shaded courtyard makes a calm pause amid pine-and-apple-orchard country roads'
          ]
        },
        {
          name: 'Yusmarg Craft Kiosks & Charar Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Charar-i-Sharief bazaar is famed for traditional clay kangri fire pots and willow baskets',
            'Yusmarg meadow has tiny cooperative stalls selling woolens, walnut honey, and shawls',
            'No malls exist here — raw authentic mountain craft village shopping prevails'
          ]
        },
        {
          name: 'Nilnag Lake Trek',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Serene blue alpine tarn tucked silently inside thick tall deodar forest 4 km from meadow',
            'Gentle scenic dirt trail descends through pine needles and bubbling brooks',
            'Reflections of snowy skies mirror vividly across the undisturbed forest pool'
          ]
        },
        {
          name: 'Doodh Ganga River',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Rushing glacial torrent crashing over pale granite boulders like foaming milk',
            'Reached by an easy 2 km walk beneath towering Himalayan spruce canopies',
            'Refreshing cold spray and quiet riverbanks create peak picnic magic'
          ]
        },
        {
          name: 'Sang-e-Safed Valley',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 4,
          points: [
            'Dramatic oval high-altitude plain 10 km deeper inside the mountains',
            'Literally means "White Rocks" — snow pockets often remain right through mid-summer',
            'Popular quiet day trek or pony outing framed by soaring Tatakooti glacier walls'
          ]
        },
        {
          name: 'JKTDC Meadow Café & Roadside Chai',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Simple wooden JKTDC restaurant serves warm Kashmiri rajma, pulao, and piping kahwa',
            'Local meadow shepherds occasionally sell fresh salted noon chai and hot corncobs',
            'Ideal spot to slow down with thermos tea watching clouds drift across pine ridges'
          ]
        }
      ]
    },
    {
      city: 'Bhaderwah',
      category: 'Hill Station',
      bestSeason: 'Apr–Jun, Sep–Nov',
      recommendedDays: 2,
      lat: 32.9801,
      lng: 75.7136,
      overview: 'Cradled quietly in the Chenab Valley of Doda district, Bhaderwah is famously nicknamed "Mini Kashmir" for its lush lavender farms, soaring pine slopes, and dazzling snow passes like Padri. Home to purple aromatic agro-tourism and centuries-old Vasuki Nag traditions, it remains one of North India’s finest uncrowded mountain gems.',
      thoughts: 'Visit in June to witness vivid purple lavender blooms carpeting the valley hillsides—India’s famous "Purple Revolution". Drive up to Padri Pass early before afternoon mountain mist rolls in.',
      spots: [
        {
          name: 'Padri Pass (Padri Gali)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Sweeping high-altitude meadow pass at 3,200 m linking Jammu division to Chamba, Himachal',
            'Snow walls linger well into late spring beside rolling wildflower pastures',
            'Panoramic 360-degree mountain horizon makes it Bhaderwah’s crown scenic jewel'
          ]
        },
        {
          name: 'Vasuki Nag Temple (Gatha)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered 11th-century temple housing a striking black-stone statue of serpent king Vasuki',
            'Spiritual centerpiece of the historic annual Kailash Kund Yatra pilgrimage',
            'Showcases traditional carved Himalayan cedar roof panels and peaceful courtyards'
          ]
        },
        {
          name: 'Gupt Ganga Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient riverside Shiva shrine situated beside a bubbling natural underground stream',
            'Believed locally to be where the Pandavas emerged safely during exile',
            'Calm stone ghats sit gracefully along the rushing Neeru River edge'
          ]
        },
        {
          name: 'Bhaderwah Main Market & Lavender Co-op',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Quaint mountain bazaar offering authentic Bhaderwahi Rajma, pure lavender oil, and honey',
            'Purple Revolution farm co-ops sell essential oils, handmade lavender soaps, and teas',
            'No malls — genuine agro-craft stalls reflect Bhaderwah’s rural mountain identity'
          ]
        },
        {
          name: 'Bhaderwah Fort (Qilla)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic 1733 stone hilltop fortress overlooking terraced paddy fields and old roofs',
            'Built by Raja Medini Pal with massive defensive ramparts and panoramic views',
            'Recently conserved offering dramatic golden-hour views across the valley bowl'
          ]
        },
        {
          name: 'Jai Valley',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Lush 9 km crescent meadow sliced gently by crystal-clear trout streams and pine walls',
            'Increasingly loved for quiet eco-camping, stargazing, and horseback rides',
            'Far cooler and greener than plains towns even during peak North Indian summers'
          ]
        },
        {
          name: 'Chinta Valley & Seoj Meadow',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Idyllic pine-ringed bowl nestled at 6,500 feet offering crisp alpine hiking',
            'Gateway toward high-altitude Seoj Meadow and the sacred Kailash Kund lake trek',
            'Pure cedar-scented air and zero bus crowds reward unhurried wanderers'
          ]
        },
        {
          name: 'Neeru Riverside & Local Rajma Kitchens',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Taste world-famous small crimson Bhaderwahi Rajma slow-cooked with local ghee and rice',
            'Cozy town eateries serve Pahadi makki roti, wild mushroom stew, and sweet milk barfi',
            'GI-tagged Bhaderwahi Rajma makes a prized culinary souvenir to carry home'
          ]
        }
      ]
    }
  ],

  'Ladakh': [
    {
      city: 'Leh',
      category: 'Adventure',
      bestSeason: 'May–Sep',
      recommendedDays: 4,
      lat: 34.1526,
      lng: 77.5771,
      overview: 'Sitting at 3,524 metres in the stark high-altitude Indus Valley surrounded by barren ochre peaks, Leh was once a prosperous caravan hub along the trans-Himalayan Silk Route. Its cliff-perched royal palace, white peace stupa, ancient Buddhist monasteries, and lively backpacker bazaars make it Ladakh’s exhilarating beating heart.',
      thoughts: 'Spend your first 24–36 hours strictly resting and hydrating to acclimatize before crossing Khardung La or Pangong. Walk up to Shanti Stupa at golden hour for crisp pink alpenglow sweeping across Stok Kangri.',
      spots: [
        {
          name: 'Leh Palace & Shanti Stupa',
          type: 'Face of the City',
          entryFeeInr: 30,
          avgDurationHrs: 2.5,
          points: [
            'Nine-storey 17th-century mud-and-timber royal palace modelled after Lhasa’s Potala',
            'Shanti Stupa is a dazzling white-domed peace pagoda erected by Japanese monks in 1991',
            'Combined elevated viewpoints frame sweeping golden panoramas over the entire Indus basin'
          ]
        },
        {
          name: 'Thiksey Monastery (Nearby)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Dramatic 12-storey hilltop Gelugpa monastery housing a towering 49-foot Maitreya Buddha',
            'Visit by 6:30 AM to witness hypnotic morning horn chanting and butter-lamp rituals',
            'Sweeping roof terraces look south across snow-capped Himalayan walls'
          ]
        },
        {
          name: 'Sankar Gompa / Matho / Kali Mandir (Leh)',
          type: 'Famous Temple',
          entryFeeInr: 30,
          avgDurationHrs: 1,
          points: [
            'Historic Sankar Monastery preserves vibrant Avalokiteshvara murals inside town limits',
            'Nearby Spituk Kali Mandir honors a revered fierce guardian shrine above the airport bluff',
            'Reflects Ladakh’s deeply inclusive Buddhist and Himalayan spiritual tapestry'
          ]
        },
        {
          name: 'Leh Main Bazaar & Tibetan Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Wide pedestrianized plaza lined with pashmina boutiques, turquoise silver, and gear shops',
            'Tibetan Market sells authentic prayer wheels, singing bowls, woolens, and thangkas',
            'No malls exist in Leh — bustling open-air heritage lanes define all shopping'
          ]
        },
        {
          name: 'Hall of Fame Museum',
          type: 'Museum & Culture',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Curated by the Indian Army honoring soldiers who served in Siachen and Kargil wars',
            'Features captured weapons, high-altitude survival gear, and heartfelt last letters',
            'Moving evening Beating Retreat ceremony illuminates the courtyard under starry skies'
          ]
        },
        {
          name: 'Magnetic Hill & Sangam Confluence',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Optical gravity illusion highway stretch framed dramatically by sweeping desert walls',
            'Sangam marks the dramatic meeting of emerald-teal Zanskar and deep-blue Indus rivers',
            'Popular starting point for exhilarating summer whitewater river rafting runs'
          ]
        },
        {
          name: 'Gurudwara Pathar Sahib',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered 16th-century Sikh shrine situated 25 km west along the Leh–Kargil highway',
            'Preserves a sacred boulder tied to Guru Nanak Dev Ji and maintained warmly by the Army',
            'Hospitality shines with hot tea and free langar welcoming every mountain traveller'
          ]
        },
        {
          name: 'Ladakhi Kitchen & Tibetan Café Strip',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Must-tries include skyu pasta stew, steaming momos, thukpa, and apricot jam crêpes',
            'Iconic spots like Bon Appetit, Tibetan Kitchen, and Lehvenda anchor evening hangouts',
            'Sip refreshing chilled sea-buckthorn juice — Ladakh’s famous tangy mountain superfruit'
          ]
        }
      ]
    },
    {
      city: 'Diskit (Nubra Valley)',
      category: 'Nature',
      bestSeason: 'May–Sep',
      recommendedDays: 2,
      lat: 34.5446,
      lng: 77.5567,
      overview: 'Reached dramatically by crossing the famed 5,359-metre Khardung La pass, Diskit serves as the serene administrative hub of Nubra Valley ("Valley of Flowers") along the braided Shyok River. Dramatic apricot orchards, barren rocky gorges, and a soaring 106-foot Maitreya Buddha overlooking ancient mud monasteries define its magic.',
      thoughts: 'Climb to Diskit Monastery’s rooftop by 7:30 AM before desert winds pick up so you can hear young monks chanting beneath the glowing golden Maitreya. Carry extra warm layers for cool desert nights.',
      spots: [
        {
          name: 'Diskit Monastery & 106-ft Maitreya Buddha',
          type: 'Face of the City',
          entryFeeInr: 30,
          avgDurationHrs: 2,
          points: [
            'Oldest and largest Buddhist monastery in Nubra Valley, founded in the 14th century',
            'Crowned by a colossal 32-metre gold-and-crimson Maitreya Buddha facing the Shyok River',
            'Commanding cliffside terraces look out across sweeping desert plains and snow spires'
          ]
        },
        {
          name: 'Samstanling Monastery (Sumur)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Serene 140-year-old Gelugpa monastery nestled amid wild rose bushes and poplar groves',
            'Houses seven ancient shrines decorated richly with classical Tibetan thangkas',
            'Tranquil alternate detour along the verdant east bank of the Nubra River'
          ]
        },
        {
          name: 'Panamik Hot Springs & Village Shrine',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Natural sulfur-rich geothermal springs bubbling along the old Silk Route near Siachen base',
            'Surrounded by tiny ancient prayer stupas and peaceful apricot-lined farm paths',
            'Traditionally valued by mountain caravans for soothing weary winter joints'
          ]
        },
        {
          name: 'Diskit Main Market & Apricot Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Compact high-desert town bazaar offering organic dried apricots, walnuts, and woolens',
            'Local village cooperatives stock sea-buckthorn nectar and knitted Ladakhi caps',
            'No malls — genuine mountain trading-post vibe anchors daily life'
          ]
        },
        {
          name: 'Khardung La Pass (Approach)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Thrilling 5,359 m mountain gateway linking Leh straight into the Nubra Valley floor',
            'Stop briefly (max 20 mins) for prayer-flag photos due to thin high-altitude air',
            'Unmatched crisp morning vistas stretch dramatically across the Karakoram Range'
          ]
        },
        {
          name: 'Yarab Tso Sacred Hidden Lake',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Mystical crystal-clear mountain tarn perched quietly above Sumur village',
            'Short 20-minute rocky ridge hike rewards with shimmering reflections and total silence',
            'Revered deeply by Nubra locals — never swim or disturb the sacred shoreline'
          ]
        },
        {
          name: 'Ensa Monastery Trail',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Remote 250-year-old cliffside gompa perched above sweeping Nubra river bends',
            'Preserves rare ancient wall paintings away from standard tourist jeep circuits',
            'Short invigorating hike offers panoramic Karakoram valley silhouettes'
          ]
        },
        {
          name: 'Apricot Garden Homestay Kitchens',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Enjoy home-cooked Ladakhi meals featuring khambir bread, butter tea, and apricot chutney',
            'Diskit cafés serve steaming vegetable thukpa, fried momos, and fresh lemon-ginger tea',
            'Warm hospitality shines inside traditional mud-brick family courtyards'
          ]
        }
      ]
    },
    {
      city: 'Hunder',
      category: 'Nature',
      bestSeason: 'May–Sep',
      recommendedDays: 2,
      lat: 34.5812,
      lng: 77.4694,
      overview: 'Lying just 7 km west of Diskit along the silver Shyok River flats, Hunder is an otherworldly high-altitude cold desert oasis famous for rolling white sand dunes backed by jagged snowy peaks. It is home to the rare double-humped Bactrian camels descended from ancient Silk Route trade caravans.',
      thoughts: 'Head to the sand dunes around 5 PM when shadows stretch long and golden sunlight turns the towering snow backdrop purple. Pair your evening with traditional Ladakhi folk dances at a garden eco-camp.',
      spots: [
        {
          name: 'Hunder Cold Desert Sand Dunes',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Surreal pale-silver sand dunes resting at 3,048 metres flanked by jagged snow mountains',
            'Home to iconic double-humped Bactrian camels once used by Central Asian traders',
            'Gentle evening light produces unforgettable desert-meets-glacier photography'
          ]
        },
        {
          name: 'Hunder Monastery (Chamba Gompa)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Small historic red-and-white monastery perched peacefully beside old village willow groves',
            'Preserves centuries-old Buddhist thangkas, manuscripts, and serene butter-lamp altars',
            'Far quieter than towering Diskit Monastery with deeply intimate village warmth'
          ]
        },
        {
          name: 'Turtuk Village Mosque & Gompa (Day Trip)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Scenic 85 km river drive leads to India’s northernmost Balti heritage village',
            'Houses a 16th-century wooden mosque alongside hilltop monastery ruins above Shyok',
            'Lush green apricot orchards contrast starkly against barren canyon walls'
          ]
        },
        {
          name: 'Hunder Craft Stalls & Dune Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Tiny open-air village stalls offer pashmina scarves, yak-wool socks, and silver beads',
            'Pick up sun-dried organic sea-buckthorn berries and bottled Nubra apricot jam',
            'No malls — small family-run handicraft tents frame the dunes entrance'
          ]
        },
        {
          name: 'Old Hunder Mud-Brick Fortress Ruins',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Atmospheric eroded ruins of the medieval fort overlooking the fertile village oasis',
            'Quiet shaded lanes connect traditional flat-roofed Ladakhi homes and irrigation channels',
            'Reveals Hunder’s ancient strategic role guarding the Shayok caravan track'
          ]
        },
        {
          name: 'Shyok River Sunset Bank',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Wide braided glacial river winding brightly between pale pebble bars and sandy bluffs',
            'Peaceful walking shoreline ideal for golden-hour solitude away from camel queues',
            'Unmatched dark-sky clarity after nightfall for Milky Way astrophotography'
          ]
        },
        {
          name: 'Siachen Base Camp Route (Thoise Corridor)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Dramatic high-mountain vista looking deep toward the eastern Karakoram ridges',
            'Clean smooth roads thread beside lush poplar shelters and crisp meltwater streams',
            'Check active inner-line permits before venturing past approved checkpoints'
          ]
        },
        {
          name: 'Organic Campfire Kitchens & Cafés',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Cozy wooden dining tents serve fresh garden salads, Ladakhi momos, and comforting soups',
            'Warm ginger-apricot teas beat the rapid evening temperature drop after sunset',
            'Many camps host lively traditional Jabro folk dancing beneath clear starlit skies'
          ]
        }
      ]
    },
    {
      city: 'Pangong Tso (Spangmik)',
      category: 'Nature',
      bestSeason: 'May–Sep',
      recommendedDays: 2,
      lat: 33.7595,
      lng: 78.6674,
      overview: 'Stretching 134 kilometres across the Indo–Tibetan border at a dizzying 4,225 metres, Pangong Tso is one of the world’s highest endorheic saltwater lakes. Famously morphing from sapphire to turquoise to violet as sunlight shifts over stark bare mountains, its silent high-altitude shores feel transcendent.',
      thoughts: 'Stay overnight near Merak or Man rather than bustling Spangmik for astonishing dark-sky Milky Way views and calmer dawn mirror reflections. Pack sub-zero thermals even in June.',
      spots: [
        {
          name: 'Pangong Tso Shoreline (Spangmik)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Iconic 134 km glacial lake spanning India and Tibet at 4,225 metres elevation',
            'Brackish mineral waters shimmer continuously across shifting shades of cobalt and jade',
            'Freezes completely solid each winter into a dazzling sheet of white ice'
          ]
        },
        {
          name: 'Merak & Chushul Monastery Shrines',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Small mud-brick Buddhist prayer gompas overlooking the quiet southern shoreline',
            'Lined with fluttering prayer flags facing sweeping Tibetan border mountain horizons',
            'Offers deeply peaceful glimpse of resilient Changpa pastoral life'
          ]
        },
        {
          name: 'Rezang La War Memorial (Chushul)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Hallowed memorial at 4,900 m honoring Major Shaitan Singh and 120 brave soldiers of 1962',
            'Revered deeply like a sacred national shrine amid stark high-altitude silence',
            'Museum gallery recounts extraordinary courage fought under freezing sub-zero conditions'
          ]
        },
        {
          name: 'Spangmik Village Wool & Tea Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Minimal roadside tents offering thick yak-wool shawls, knitted gloves, and prayer flags',
            'Zero malls or supermarkets exist along this protected fragile high-altitude shoreline',
            'Carry cash since ATM facilities and reliable mobile networks stop before the lake'
          ]
        },
        {
          name: 'Chang La Pass (Approach)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Dramatic 5,360 m mountain pass linking Leh valley across to the Shyok–Pangong corridor',
            'Often dusted with snow even during warm midsummer mornings',
            'Limit stops to 15–20 minutes to prevent acute mountain sickness symptoms'
          ]
        },
        {
          name: 'Man & Merak Stargazing Horizon',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Pristine zero-light-pollution villages flanking the quieter southern lake edge',
            'Recognized globally among India’s sharpest dark-sky Milky Way astrophotography zones',
            'Dawn brings rare sightings of Brahminy ducks, bar-headed geese, and kiang wild asses'
          ]
        },
        {
          name: 'Durbuk–Shyok Canyon Drive',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Dramatic direct high-altitude river corridor connecting Nubra straight to Pangong',
            'Cuts straight past sculpted slate cliffs, turquoise meltwater braids, and marmot colonies',
            'Frequent wild marmot photo halts delight travellers descending toward Tangtse'
          ]
        },
        {
          name: 'Lakeside Maggi & Ladakhi Tea Dhabas',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Simple wooden lakeside shacks serve steaming Maggi, dal chawal, and butter tea',
            'Warm hearty meals provide welcome comfort against brisk icy shore winds',
            'Leave zero plastic behind — fragile lakeside ecosystems rely on mindful travellers'
          ]
        }
      ]
    },
    {
      city: 'Kargil',
      category: 'Heritage',
      bestSeason: 'May–Oct',
      recommendedDays: 2,
      lat: 34.5539,
      lng: 76.1349,
      overview: 'Strategically perched midway between Srinagar and Leh along the rushing Suru River at 2,676 metres, Kargil blends deeply moving modern military history with rich Purig-Tibetan heritage, apricot valleys, and soaring granite spires like Nun and Kun. It also serves as the vital springboard south toward isolated Zanskar Valley.',
      thoughts: 'Take time to walk quietly through the Kargil War Memorial in Drass—do not rush past it as a quick photo stop. Grab fresh dried apricots from Kargil’s lively evening Suru-side market.',
      spots: [
        {
          name: 'Kargil War Memorial (Drass)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Deeply moving sandstone memorial overlooking Tiger Hill and Tololing peak ridges',
            'Honors Indian soldiers who laid down their lives during Operation Vijay in 1999',
            'Manoj Pandey Gallery preserves battlefield photographs, letters, and captured relics'
          ]
        },
        {
          name: 'Mulbekh Monastery & Chamba Statue',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Dramatic 9-metre rock-carved 8th-century Maitreya Buddha statue standing along NH-1',
            'Perched cliffside monastery marks the striking cultural gateway into Buddhist Ladakh',
            'Sweeping sunlit stone vistas overlook fertile green barley terraces below'
          ]
        },
        {
          name: 'Sani / Karsha Route & Local Shrines (Drass)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Drass valley preserves small revered roadside shrines reflecting deep shared heritage',
            'Sani ancient stupa further south honors Guru Padmasambhava’s meditation history',
            'Highlights Kargil district’s peaceful centuries-old blend of Shia, Sunni, and Buddhist faith'
          ]
        },
        {
          name: 'Kargil Main Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Bustling mountain hub famed for prized sweet Kargil dried apricots and apricot oil',
            'Lined with woolen tailoring shops, copperware traders, and trekking gear stores',
            'No malls — authentic old Silk Route frontier market vibe dominates town'
          ]
        },
        {
          name: 'Suru Valley & Nun-Kun Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Astonishingly lush emerald river canyon opening dramatically south toward Zanskar',
            'Frames towering twin glacial giants Nun (7,135 m) and Kun (7,077 m) directly ahead',
            'Far greener and quieter than the arid Leh valley during midsummer'
          ]
        },
        {
          name: 'Munshi Aziz Bhat Museum',
          type: 'Museum & Culture',
          entryFeeInr: 50,
          avgDurationHrs: 1.5,
          points: [
            'Fascinating private heritage museum preserving real Central Asian Silk Route trade goods',
            'Displays antique tea bricks, Russian rubles, Yarkandi saddles, and woven shawls',
            'Showcases Kargil’s vital role before 1947 linking Baltistan, Tibet, and Kashmir'
          ]
        },
        {
          name: 'Hunderman Village (Abandoned Border Hamlet)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Haunting preserved stone village perched above a dramatic LoC gorge 10 km from town',
            'Houses the poignant "Museum of Memories" chronicling border families’ stories',
            'Stunning cliff vantage looking across winding rivers into distant mountains'
          ]
        },
        {
          name: 'Apricot Café & Traditional Tea Houses',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Local eateries excel at steaming Balti thukpa, mutton rogan josh, and hot flaky kulchas',
            'Sample fresh apricot juice and crisp roasted barley sattu drinks at town bakeries',
            'Warm hearty hospitality revives drivers breaking the long Srinagar–Leh journey'
          ]
        }
      ]
    },
    {
      city: 'Zanskar (Padum)',
      category: 'Adventure',
      bestSeason: 'Jun–Sep (Roads), Jan–Feb (Chadar)',
      recommendedDays: 4,
      lat: 33.4660,
      lng: 76.8794,
      overview: 'Locked deep behind towering Himalayan walls at 3,669 metres, Padum is the remote administrative jewel of isolated Zanskar Valley. Reached via sweeping glacial passes and home to astonishing cliff-hanging Buddhist monasteries like Phugtal, it preserves one of the last undisturbed Tibetan Buddhist cultures on Earth.',
      thoughts: 'Hire a skilled local Zanskar driver for the rugged Pensi La approach and spend a full magical day hiking gently to Phugtal Monastery glued straight onto a limestone cave cliff.',
      spots: [
        {
          name: 'Phugtal (Phuktal) Cliff Monastery',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 4,
          points: [
            'Jaw-dropping 12th-century monastery built like a honeycomb straight inside a cave cliff',
            'Reached by a dramatic 2-hour scenic gorge walk along the turquoise Lungnak River',
            'Home to roughly 70 monks living virtually cut off from the modern motorized world'
          ]
        },
        {
          name: 'Karsha Monastery',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Largest and wealthiest Gelugpa monastery in Zanskar clinging steeply above Padum',
            'White-washed mud tiers glow brilliantly pink during crisp morning sunrise',
            'Contains ancient 11th-century rock murals, sacred masks, and vast sweeping valley views'
          ]
        },
        {
          name: 'Sani Monastery & Kanika Stupa',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Oldest sacred shrine in Zanskar set flat inside a serene willow-lined valley plain',
            'Houses the ancient Kanika Chorten tied historically to Kushan emperor Kanishka',
            'Deeply revered across both Hindu and Buddhist traditions linked to Padmasambhava'
          ]
        },
        {
          name: 'Padum Town Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Small frontier village market serving expedition supplies, warm woolens, and local butter',
            'Tiny cooperative stalls offer yak-wool blankets, incense, and handcrafted brass bells',
            'No malls exist anywhere in Zanskar — carry sufficient cash from Leh or Kargil'
          ]
        },
        {
          name: 'Drang-Drung Glacier & Pensi La',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Colossal 23 km river of solid blue glacial ice plunging dramatically beside the road',
            'Viewed stunningly right from 4,400 m Pensi La pass alongside twin emerald lakes',
            'Second-longest glacier in Ladakh offering immediate zero-hike alpine awe'
          ]
        },
        {
          name: 'Zangla Palace Ruins',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            '17th-century royal hilltop ruin overlooking sweeping silver braids of Zanskar River',
            'Houses the historic study room of Hungarian scholar Alexander Csoma de Kőrös',
            'Unmatched dramatic evening light across windswept canyon strata'
          ]
        },
        {
          name: 'Stongdey Monastery',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Second-largest Zanskar gompa stacked gracefully on a rocky crag 18 km north of Padum',
            'Famous for exquisite wall paintings and calm sweeping mountain balconies',
            'Quiet unhurried trail ideal for serene afternoon contemplation'
          ]
        },
        {
          name: 'Traditional Zanskari Homestay Kitchens',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Savour authentic tsampa roasted barley porridge, salty gur-gur butter tea, and skyu',
            'Small Padum cafés serve warm momos, thukpa, and filling dal rice for trekkers',
            'Organic local peas and barley reflect proud self-sufficient mountain agriculture'
          ]
        }
      ]
    },
    {
      city: 'Tso Moriri (Karzok)',
      category: 'Nature',
      bestSeason: 'May–Sep',
      recommendedDays: 2,
      lat: 32.9686,
      lng: 78.2647,
      overview: 'Resting silently at a staggering 4,522 metres inside the Changthang high-altitude plateau, Tso Moriri is Ladakh’s deepest azure glacial mirror — far quieter and wilder than bustling Pangong Tso. Its sole permanent lakeside village, Karzok, preserves a 400-year-old monastery surrounded by nomadic Changpa yak herders.',
      thoughts: 'Never rush directly here on Day 1 from Leh—acclimatize for at least two nights first due to the severe 4,522 m altitude. Step outside before dawn to watch snow peaks mirror across silent glass-calm water.',
      spots: [
        {
          name: 'Tso Moriri Lake Shoreline',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Protected 26 km Ramsar wetland reserve shimmering deep sapphire at 4,522 metres',
            'Ringed by dramatic 6,000 m snowy peaks and virtually free of commercial bustle',
            'Crucial breeding habitat for endangered black-necked cranes and bar-headed geese'
          ]
        },
        {
          name: 'Karzok Monastery',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered 400-year-old Drukpa Buddhist gompa anchoring India’s highest permanent settlement',
            'Houses ornate Shakyamuni Buddha images, prayer wheels, and historic sacred masks',
            'Stunning contrast of crisp white walls glowing against cobalt water and bare peaks'
          ]
        },
        {
          name: 'Puga Hot Springs & Nomadic Shrines',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Dramatic steaming geothermal valley spotted en route dotted with small prayer mani walls',
            'Sacred Chorten cairns honor local Changpa protective mountain deities across the pass',
            'Rare sulfur-crusted flats contrast surreal white steam against crisp blue skies'
          ]
        },
        {
          name: 'Karzok Village Pashmina & Yak Co-op',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Tiny nomadic village stalls sell authentic hand-spun raw Changthang pashmina wool',
            'Support local Changpa herding families directly through cooperative knitted crafts',
            'Zero malls exist within hundreds of kilometres — pack essentials carefully in Leh'
          ]
        },
        {
          name: 'Tso Kar Salt Lake (Enroute)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Shifting dazzling white salt-rimmed wetland often paired on the return track to Leh',
            'Unmatched wildlife hotspot for Tibetan wild ass (kiang), red foxes, and black-necked cranes',
            'Wide endless golden plains resemble dramatic Tibetan steppe landscapes'
          ]
        },
        {
          name: 'Chumathang Boiling Springs',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Scenic riverside stopover along the Indus boasting natural steaming mineral pools',
            'Classic acclimatization tea pause breaking up the long 7-hour drive from Leh',
            'Stark ochre cliffs rise straight upward behind tranquil village meadows'
          ]
        },
        {
          name: 'Changthang Wildlife Wetland Reserve',
          type: 'Wildlife',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Fragile high-altitude sanctuary sheltering Tibetan wolf, bharal blue sheep, and marmots',
            'Observe quietly from approved walking paths without approaching nesting shorebirds',
            'Pure crisp silence allows eagles and lammergeiers to glide low overhead'
          ]
        },
        {
          name: 'Karzok Homestay Warm Kitchens',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Simple family homestays serve hot Ladakhi thukpa, dal chawal, and salty yak-butter tea',
            'Early warm thermos tea helps ward off sharp below-freezing dawn winds',
            'Shared dinner conversations offer rare glimpses of high-altitude pastoral life'
          ]
        }
      ]
    },
    {
      city: 'Hemis',
      category: 'Spiritual',
      bestSeason: 'May–Sep',
      recommendedDays: 1,
      lat: 33.9125,
      lng: 77.7056,
      overview: 'Tucked quietly inside a barren rocky ravine 45 km southeast of Leh, Hemis houses the largest and wealthiest monastic institution in Ladakh. Famous globally for the vibrant annual Hemis Festival honoring Guru Padmasambhava with swirling Cham mask dances, it blends towering sacred treasures with raw high-altitude wildlife reserves.',
      thoughts: 'Visit the underground museum below the main courtyard—it preserves some of Ladakh’s rarest gold statues and silk thangkas. Pair Hemis smoothly on one scenic day loop alongside Thiksey and Shey Palace.',
      spots: [
        {
          name: 'Hemis Monastery (Gompa)',
          type: 'Face of the City',
          entryFeeInr: 100,
          avgDurationHrs: 2.5,
          points: [
            'Colossal 17th-century Drukpa Lineage monastery reconstructed in 1672 by Sengge Namgyal',
            'Massive sunlit central courtyard hosts the iconic masked Hemis Festival every June/July',
            'Hidden safely inside a quiet side valley shielding it from historic regional invasions'
          ]
        },
        {
          name: 'Hemis Monastery Underground Museum',
          type: 'Museum & Culture',
          entryFeeInr: 100,
          avgDurationHrs: 1.5,
          points: [
            'World-class curated subterranean vault preserving centuries of priceless sacred relics',
            'Showcases gilded copper Buddhas, turquoise stupas, antique weapons, and giant silk thangkas',
            'Photography is strictly restricted inside — savor the craftsmanship quietly'
          ]
        },
        {
          name: 'Stakna Monastery (Nearby Indus Island)',
          type: 'Famous Temple',
          entryFeeInr: 30,
          avgDurationHrs: 1,
          points: [
            '16th-century "Tiger’s Nose" gompa balanced dramatically atop a steep rocky hillock',
            'Surrounded completely by glittering silver braids of the Indus River below',
            'Unmatched 360-degree balcony views looking toward Stok Kangri and Hemis ridges'
          ]
        },
        {
          name: 'Hemis Courtyard Souvenir & Book Shop',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Monastery craft shop sells authentic Himalayan incense, prayer flags, and scholarly books',
            'Small local kiosks outside stock apricot oil, wooden beads, and woolen scarves',
            'No malls — quiet spiritual campus preserves traditional heritage commerce'
          ]
        },
        {
          name: 'Hemis National Park (Rumbak Side)',
          type: 'Wildlife',
          entryFeeInr: 20,
          avgDurationHrs: 4,
          points: [
            'South Asia’s largest national park spanning 4,400 sq km of rugged Trans-Himalayan gorges',
            'Celebrated worldwide as the "Snow Leopard Capital" for peak winter spotting expeditions',
            'Summer treks reveal Tibetan argali, golden eagles, bharal sheep, and woolly hares'
          ]
        },
        {
          name: 'Chemrey Monastery (Across Valley)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 30,
          avgDurationHrs: 1.5,
          points: [
            'Dramatic 1664 hillside monastery stacked vertically like a stone fortress above lush fields',
            'Houses a gleaming one-storey Padmasambhava image and historic 29-volume manuscripts',
            'Noticeably quieter and intensely atmospheric along the eastern valley ridge'
          ]
        },
        {
          name: 'Gotsang Hermitage Trail',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Scenic 3 km rocky climb ascending steeply behind Hemis straight into silent cliffs',
            'Leads to ancient meditation caves lined thickly with fluttering Tibetan prayer flags',
            'Rewards hikers with sweeping aerial perspectives down over the monastery rooftops'
          ]
        },
        {
          name: 'Hemis Monastery Courtyard Café',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Clean cooperative monastery café serves warming ginger-lemon tea, momos, and noodles',
            'Relaxed open tables sit peacefully beside spinning wooden prayer wheels',
            'Try locally made sweet apricot pastries between temple hall visits'
          ]
        }
      ]
    },
    {
      city: 'Alchi',
      category: 'Heritage',
      bestSeason: 'May–Sep',
      recommendedDays: 1,
      lat: 34.2242,
      lng: 77.1755,
      overview: 'Set inside a serene green oasis of apricot and walnut orchards along the Indus River 65 km west of Leh, Alchi preserves Ladakh’s oldest surviving Buddhist monastery complex. Unlike hilltop fort-gompas, 11th-century Alchi sits gently on flat ground harboring priceless Kashmiri-influenced wood carvings and luminous frescoes.',
      thoughts: 'Bring a gentle penlight or take slow eyes adjusting inside Alchi’s dimly lit Dukhang hall—photography is prohibited, making its thousand-year-old indigo-and-gold ceiling mandalas unforgettable.',
      spots: [
        {
          name: 'Alchi Choskor Monastery Complex',
          type: 'Face of the City',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Founded around 1000 CE by Great Translator Rinchen Zangpo using Kashmiri master artisans',
            'World-renowned for extraordinary painted miniature frescoes and monumental wooden statues',
            'Unique flat valley oasis layout unlike Ladakh’s usual towering cliff-perched monasteries'
          ]
        },
        {
          name: 'Sumtsek (Three-Storey Shrine)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Jewel of Alchi containing three towering 4-metre standing clay bodhisattva sculptures',
            'Notice the exquisite painted dhotis illustrating ancient Kashmiri palaces and robes',
            'Remarkably intact original carved deodar balcony columns frame the shaded entrance'
          ]
        },
        {
          name: 'Likir Monastery (Nearby)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 30,
          avgDurationHrs: 1.5,
          points: [
            'Striking hilltop 11th-century monastery en route famous for a towering 75-foot golden Buddha',
            'Maintained dynamically by monks of the Gelugpa sect overlooking lush valley farms',
            'Small on-site museum displays ancient swords, ceremonial masks, and silver pots'
          ]
        },
        {
          name: 'Alchi Village Orchard Craft Lane',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Peaceful shaded mud lane lined with hand-carved wooden curios, dried apricots, and woolens',
            'Direct cottage stalls sell freshly pressed cold apricot kernel oil and woven rugs',
            'No malls exist — unhurried artisan village stroll defines Alchi’s charm'
          ]
        },
        {
          name: 'Saspol Caves (Nearby)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Atmospheric cluster of ancient rock-cut meditation caves across the rocky canyon',
            'Contains faint rare 13th–15th century Buddhist wall murals carved high inside cliffs',
            'Striking offbeat heritage stop overlooking turquoise river twists'
          ]
        },
        {
          name: 'Indus River Suspension Bridge & Oasis',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Picturesque swaying metal suspension bridge flanked thickly by colorful prayer flags',
            'Contrasts lush green apricot shade abruptly against towering bare purple canyon walls',
            'Ideal spot for serene river reflections in soft late-afternoon light'
          ]
        },
        {
          name: 'Mangyu Temple Complex (Quiet Excursion)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sister shrine of Alchi built during the exact same 11th-century golden artistic wave',
            'Tucked quietly away inside a tiny remote valley off tourist bus routes',
            'Preserves intimate undisturbed wooden shrines rarely visited by crowds'
          ]
        },
        {
          name: 'Alchi Kitchen (Iconic Ladakhi Dining)',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Celebrated women-run restaurant revitalizing centuries-old traditional Ladakhi recipes',
            'Must-try specials include handmade apricot-stuffed momos, khambir, and churpe soup',
            'Widely hailed among the finest regional culinary stops anywhere in Ladakh'
          ]
        }
      ]
    },
    {
      city: 'Lamayuru',
      category: 'Spiritual',
      bestSeason: 'May–Sep',
      recommendedDays: 1,
      lat: 34.2830,
      lng: 76.7745,
      overview: 'Balanced precariously atop dramatic eroded ochre clay pinnacles dubbed "Moonland", Lamayuru is one of Ladakh’s oldest and most photogenic Buddhist monasteries. Legend holds the valley was once an ancient glacial lake drained miraculously by Indian scholar Naropa to establish this soaring spiritual beacon.',
      thoughts: 'Climb briefly up to the opposite viewpoint turnoff along NH-1 at sunrise or late sunset when shadows carve dramatic sci-fi craters straight through the golden Moonland ridges below the white monastery.',
      spots: [
        {
          name: 'Lamayuru Monastery (Yungdrung Gompa)',
          type: 'Face of the City',
          entryFeeInr: 30,
          avgDurationHrs: 2,
          points: [
            'Venerable 11th-century Drigung Kagyu monastery stacked dramatically atop jagged spires',
            'Hosts the deeply resonant annual Yuru Kabgyat masked dance festival every summer',
            'Home to sacred meditation caves including Naropa’s rock grotto inside the main hall'
          ]
        },
        {
          name: 'Moonland Geological Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Surreal pale-yellow eroded lacustrine clay hills sculpted by millennia of wind and snowmelt',
            'Resembles dramatic lunar craters glowing vivid gold during low sunrise and sunset light',
            'Dramatically viewed straight from highway pullouts right east of Lamayuru'
          ]
        },
        {
          name: 'Naropa Cave & Mani Wall Shrine',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Sacred meditation cave revered inside the oldest heart of the upper monastic complex',
            'Surrounded outside by towering carved Tibetan stone prayer mani walls',
            'Quiet timeless sanctuary echoing softly with deep low monastic chanting'
          ]
        },
        {
          name: 'Lamayuru Curio & Apricot Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Compact roadside stalls offer local dried apricots, prayer beads, and turquoise jewelry',
            'Browse monastery craft booklets and traditional incense rolled from juniper bark',
            'No malls — peaceful high-mountain pilgrim stopover market vibe'
          ]
        },
        {
          name: 'Wanla Monastery (Offbeat Excursion)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Remote 14th-century cliffside temple perched steeply inside a quiet side gorge 15 km south',
            'Contains an astonishing three-storey eleven-headed Avalokiteshvara statue',
            'Unmatched solitude rewarding travellers willing to step off NH-1'
          ]
        },
        {
          name: 'Fotu La Pass (Approach)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Highest motorable pass on the classic Srinagar–Leh highway soaring to 4,108 metres',
            'Lined thickly with vivid prayer flags fluttering brightly against endless mountain ridges',
            'Quick photo halt marking the dramatic watershed between Indus and Suru regions'
          ]
        },
        {
          name: 'Chorten Field & Old Stupa Walk',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Cluster of weathered mud-brick ancient Buddhist chortens framing the village ridge',
            'Evocative quiet golden-hour silhouette walk linking old guesthouses to the gompa gate',
            'Reflects centuries of caravan prayers offered before crossing treacherous passes'
          ]
        },
        {
          name: 'Moonland View Cafés & Guest Kitchens',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Warm terrace dhabas dish out fresh vegetable momos, thukpa, and steaming butter tea',
            'Simple family bakeries serve apricot crêpes and hot ginger honey infusions',
            'Unbeatable lunch backdrop facing jagged golden lunar formations below'
          ]
        }
      ]
    }
  ],

  'Punjab': [
    {
      city: 'Amritsar',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 3,
      lat: 31.6340,
      lng: 74.8723,
      overview: 'Founded in 1577 by the fourth Sikh Guru, Guru Ram Das, Amritsar is the spiritual and cultural heart of Punjab, anchored by the shimmering gold-plated Harmandir Sahib surrounded by its sacred healing sarovar. Its deep Partition history, thunderous border retreat ceremony, and legendary butter-rich culinary heritage leave every visitor deeply moved.',
      thoughts: 'Visit the Golden Temple twice: once at 4:30 AM for sublime hushed Palki Sahib morning light, and again after dusk when glowing marble reflects vividly across the water. Pair Heritage Street walks with crisp Amritsari kulchas.',
      spots: [
        {
          name: 'Sri Harmandir Sahib (Golden Temple)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Holiest shrine of Sikhism clad in pure gold leaf floating gently atop the Amrit Sarovar',
            'World’s largest free community kitchen (langar) feeds over 100,000 people every single day',
            'Welcomes every faith warmly 24 hours — cover heads and remove footwear before entering'
          ]
        },
        {
          name: 'Durgiana Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            '20th-century silver-doored Goddess Durga temple nicknamed the "Silver Temple" of Amritsar',
            'Built architecturally mirroring the Golden Temple rising gracefully inside a sacred pond',
            'Surrounded by calm white colonnades and revered shrines for Hanuman and Shitala Mata'
          ]
        },
        {
          name: 'Mata Lal Devi Mandir (Model Town)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Remarkably ornate maze-like temple echoing the cave passages of Mata Vaishno Devi',
            'Dedicated to 20th-century saint Lal Devi and lined brightly with mirror-work shrines',
            'Draws devoted crowds seeking blessings throughout every season'
          ]
        },
        {
          name: 'Hall Bazaar & Mall of Amritsar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Historic Hall Bazaar overflows with Phulkari dupattas, embroidered Punjabi juttis, and shawls',
            'Mall of Amritsar on GT Road supplies luxury fashion brands, PVR cinema, and food court',
            'Heritage Street connects the plaza smoothly past restored red-sandstone facades'
          ]
        },
        {
          name: 'Jallianwala Bagh',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Poignant 7-acre memorial garden preserving bullet-marked walls from the 1919 massacre',
            'Features the Flame of Liberty, historic Martyrs’ Well, and restored reflective galleries',
            'Sits barely a 5-minute walk down Heritage Street from the Golden Temple plaza'
          ]
        },
        {
          name: 'Attari–Wagah Border Retreat Ceremony',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Electrifying daily sunset flag-lowering ceremony performed jointly with border guards',
            'Reach 30 km west of Amritsar at least 90 minutes early to grab clear gallery seats',
            'Carrying minimal bags and water speeds security entry dramatically'
          ]
        },
        {
          name: 'Partition Museum (Town Hall)',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 2,
          points: [
            'World’s first museum dedicated solemnly to human stories of the 1947 Partition',
            'Displays heirloom suitcases, handwritten letters, oral histories, and archival photos',
            'Deeply moving curatorial experience housed inside restored Victorian Town Hall'
          ]
        },
        {
          name: 'Kesar Da Dhaba & Kulcha Land Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Centuries-old Kesar Da Dhaba serves velvety slow-simmered dal makhani cooked in pure ghee',
            'Pair smoky crisp Amritsari kulchas with tangy tamarind chutney and towering malai lassi',
            'Finish late evenings with sizzling warm jalebis and pistachio-topped phirni bowls'
          ]
        }
      ]
    },
    {
      city: 'Ludhiana',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 30.9010,
      lng: 75.8573,
      overview: 'Straddling the southern bank of the Sutlej along the Grand Trunk Road, Ludhiana is Punjab’s largest metropolis and industrial powerhouse — dubbed the "Manchester of India" for knitwear, hosiery, and Hero bicycles. Beyond booming factories, it surprises travellers with rural heritage museums, grand Sikh forts, and India’s liveliest culinary street culture.',
      thoughts: 'Spend an afternoon browsing the Rural Heritage Museum inside Punjab Agricultural University for warm nostalgia, then catch evening street food and live Punjabi buzz around Sarabha Nagar and Kipps Market.',
      spots: [
        {
          name: 'Punjab Agricultural University Rural Museum',
          type: 'Face of the City',
          entryFeeInr: 20,
          avgDurationHrs: 2,
          points: [
            'Celebrated architectural museum modelled faithfully on a traditional Punjabi courtyard home',
            'Displays antique bullock carts, bronze kitchenware, Phulkari textiles, and farm implements',
            'Offers an affectionate window into rural Punjab before the Green Revolution'
          ]
        },
        {
          name: 'Gurudwara Sri Dukh Niwaran / Manji Sahib Alamgir',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Alamgir Sahib marks where Guru Gobind Singh was rescued in disguise after Chamkaur',
            'Serene white-marble sanctum stands surrounded by calm gardens 10 km south of city',
            'Hosts warm continuous kirtan and community langar welcoming all travellers'
          ]
        },
        {
          name: 'Durga Mata Mandir (Jagraon Bridge)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Central historic temple drawing deep devotion from families across Ludhiana city',
            'Elaborate glowing evening aratis and Navratri decorations brighten the precinct',
            'Conveniently accessible right off the bustling Mall Road commercial spine'
          ]
        },
        {
          name: 'Pavilion Mall & Silver Arc Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Pavilion Mall anchors Ludhiana’s modern retail scene with luxury brands and PVR cinema',
            'Chaura Bazaar delivers traditional wholesale woolens, hosiery, and knitwear steals',
            'Nearby Ghumar Mandi is beloved for trendy bridal boutiques and jewelry studios'
          ]
        },
        {
          name: 'Lodhi Fort (Purana Qila)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            '15th-century riverside fortress erected by Sikandar Lodi giving Ludhiana its name',
            'Weathered massive stone gates once guarded the strategic trade crossing over Sutlej',
            'Quiet historical remnant contrasting starkly with the roaring modern textile city'
          ]
        },
        {
          name: 'Nehru Rose Garden',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sprawling 30-acre lush civic park founded in 1967 with over 1,600 rose varieties',
            'Features shimmering musical fountains, gentle jogging paths, and mini-zoo lawns',
            'Peaks vibrantly each spring during the city’s cheerful annual flower exhibition'
          ]
        },
        {
          name: 'Hardy’s World & Tiger Safari Park',
          type: 'Wildlife',
          entryFeeInr: 60,
          avgDurationHrs: 2.5,
          points: [
            'Sprawling wooded sanctuary along GT Road featuring enclosed safari zones and deer habitats',
            'Popular green family escape pairing nature walks with picnic clearings',
            'Best visited during crisp mornings between October and March'
          ]
        },
        {
          name: 'Sarabha Nagar & Kipps Market Food Hub',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Trendy evening plaza famed for tandoori snacks, wood-fired cafés, and Punjabi desserts',
            'Nearby Chawla’s and Baba Chicken popularized legendary cream-rich Ludhiana dishes',
            'Bustles late into pleasant winter nights with families and university students'
          ]
        }
      ]
    },
    {
      city: 'Patiala',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 30.3398,
      lng: 76.3869,
      overview: 'Founded in 1763 by Baba Ala Singh, Patiala radiated unmatched royal splendor as the premier Sikh princely state of Punjab. Celebrated nationwide for its majestic Qila Mubarak palace, Patiala peg, shimmering parandas, pleated salwars, and classical gharana music, it remains Punjab’s proudest living royal heritage city.',
      thoughts: 'Enter Qila Mubarak early before afternoon heat builds to admire the grand Durbar Hall chandeliers and painted frescoes. Browse Adalat Bazaar for handcrafted silk juttis and vibrant braided parandas.',
      spots: [
        {
          name: 'Qila Mubarak Complex',
          type: 'Face of the City',
          entryFeeInr: 20,
          avgDurationHrs: 2.5,
          points: [
            'Sprawling 10-acre royal fortified palace complex begun in 1763 by Baba Ala Singh',
            'Includes Qila Androon, shimmering Darbar Hall museum, and historic arms gallery',
            'Blends Mughal arches, Rajasthani jharokhas, and vibrant royal Sikh fresco artistry'
          ]
        },
        {
          name: 'Kali Devi Temple (Shri Kali Mata Mandir)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Monumental 1936 pink-and-white temple built by Maharaja Bhupinder Singh opposite Baradari',
            'Houses a towering 6-foot sacred statue brought ceremonially from Kolkata',
            'Draws immense peaceful queues from across Punjab, Haryana, and Chandigarh'
          ]
        },
        {
          name: 'Gurudwara Sri Dukhniwaran Sahib',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Deeply revered Sikh shrine honoring Guru Tegh Bahadur’s healing visit to Lehal village',
            'Centered on a serene sacred bathing sarovar believed to alleviate illness and suffering',
            'Spotless sunlit marble complex welcomes visitors continuously with free langar'
          ]
        },
        {
          name: 'Adalat Bazaar & Omaxe Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Historic Adalat Bazaar is famous across India for Patiala juttis, parandas, and Phulkari',
            'Omaxe Mall on Mall Road supplies modern fashion labels, cinema, and indoor dining',
            'Pick up royal pleated salwar textiles and ornate gold-threaded Punjabi suits'
          ]
        },
        {
          name: 'Sheesh Mahal & Medal Gallery',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 2,
          points: [
            'Exquisite 19th-century "Palace of Mirrors" framed gracefully across a serene reflecting lake',
            'Displays world-class royal medal collections, Kangra miniatures, and antique ivory pieces',
            'Features the graceful Lachman Jhoola suspension bridge crossing the garden moat'
          ]
        },
        {
          name: 'Moti Bagh Palace (NIS Campus)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Grand European-influenced former royal palace modelled faintly after Lahore’s Shalimar',
            'Now houses the prestigious Netaji Subhas National Institute of Sports (NIS)',
            'Lined by sweeping shaded gardens echoing Patiala’s celebrated sporting heritage'
          ]
        },
        {
          name: 'Baradari Gardens',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Lush heritage botanical park planted in the 1870s around a twelve-doored palace pavilion',
            'Boasts rare historic tree species, rose beds, and elegant white colonial cricket grounds',
            'Favorite tranquil morning walking loop framed by quiet royal bungalows'
          ]
        },
        {
          name: 'Anardana Chowk & Gopal Sweets Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Famous historic lanes dish out decadent kulhad lassi, Amritsari kulche, and crispy tikki',
            'Gopal Sweets serves iconic saffron jalebis, pinni, and rich pistachio barfi',
            'Relaxed old-city charm showcases royal Punjabi culinary generosity'
          ]
        }
      ]
    },
    {
      city: 'Jalandhar',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 31.3260,
      lng: 75.5762,
      overview: 'Lying deep inside the fertile Doaba region between the Beas and Sutlej rivers, Jalandhar is one of Punjab’s oldest cities and India’s undisputed sports-goods manufacturing capital supplying World Cup cricket bats and footballs. Modern malls, revered historic Devi Talab temple, and lush science parks reflect its dynamic character.',
      thoughts: 'Pay dawn respects at Devi Talab Mandir when chanting echoes softly across the gleaming golden sarovar, then spend a quirky afternoon touring Pushpa Gujral Science City midway to Kapurthala.',
      spots: [
        {
          name: 'Devi Talab Mandir',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Venerable 200-year-old Shakti Peetha complex crowned with a stunning golden sanctum dome',
            'Includes a full-scale architectural replica of the sacred Amarnath mountain cave shrine',
            'Centered on a vast serene bathing pond attracting millions during Navratri'
          ]
        },
        {
          name: 'St. Mary’s Cathedral Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Dramatic modern white architectural cathedral built along Jalandhar Cantt’s leafy avenues',
            'Combines soaring Punjabi lotus motifs with graceful curved stained-glass towers',
            'Illuminates warmly against clear evening skies especially around Christmas'
          ]
        },
        {
          name: 'Tulsi Mandir & Sodal Mandir',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic Sodal Mandir honors a revered child saint with a massive vibrant annual fair',
            'Ancient Tulsi Mandir preserves deep mythological links to Jalandhar’s eponymous legend',
            'Peaceful traditional neighborhood shrines pulsing with heartfelt local devotion'
          ]
        },
        {
          name: 'MBD Neopolis Mall & Model Town Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'MBD Neopolis anchors Jalandhar’s upscale shopping, PVR cinema, and luxury hotel hub',
            'Model Town is the city’s trendiest boutique strip for apparel, shoes, and cafés',
            'Basti Nau remains famous across India for direct wholesale cricket and football gear'
          ]
        },
        {
          name: 'Jang-e-Azadi Memorial (Kartarpur)',
          type: 'Museum & Culture',
          entryFeeInr: 50,
          avgDurationHrs: 2.5,
          points: [
            'Striking architectural museum 16 km west honoring Punjab’s freedom struggle martyrs',
            'Spanning 25 acres with gleaming dome halls, interactive galleries, and laser light shows',
            'Showcases rare archival records of the Ghadar movement and Bhagat Singh'
          ]
        },
        {
          name: 'Wonderland & Pushpa Gujral Science City',
          type: 'Museum & Culture',
          entryFeeInr: 350,
          avgDurationHrs: 3,
          points: [
            'Interactive 72-acre science complex featuring space theatre, dino park, and flight simulators',
            'Positioned conveniently along Jalandhar–Kapurthala road ideal for curious families',
            'Ranked among North India’s finest hands-on educational science museums'
          ]
        },
        {
          name: 'Company Bagh (Nehru Garden)',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic colonial-era central park lined thickly with tall banyans and walking tracks',
            'Houses a quiet municipal library and vibrant seasonal floral beds',
            'Beloved daily morning wellness hub near bustling Civil Lines'
          ]
        },
        {
          name: 'Haveli & Model Town Food Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Iconic NH-44 Rangla Punjab Haveli celebrates folk bhangra alongside grand Punjabi thalis',
            'Model Town streets burst with sizzling tikkas, Amritsari kulchas, and creamy lassi',
            'Traditional desi ghee sweets like pinnis and dodha barfi shine in winter'
          ]
        }
      ]
    },
    {
      city: 'Anandpur Sahib',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 31.2352,
      lng: 76.4988,
      overview: 'Set gracefully in the green Shivalik foothills overlooking the shimmering Sutlej River, Anandpur Sahib ("City of Bliss") is one of Sikhism’s five sacred Takhts and the historic birthplace of the Khalsa brotherhood founded by Guru Gobind Singh in 1699. Its monumental Virasat-e-Khalsa museum ranks among Asia’s architectural wonders.',
      thoughts: 'Spend at least 3 uninterrupted hours inside Virasat-e-Khalsa (closed Mondays) — its sweeping sandstone and curved steel galleries rival world-class museums. Visit during Hola Mohalla in March for electric equestrian displays.',
      spots: [
        {
          name: 'Takht Sri Kesgarh Sahib',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Third highest seat of Sikh temporal authority marking the 1699 birth of the Khalsa',
            'Displays priceless original weapons and ceremonial relics of Guru Gobind Singh Ji',
            'Radiant white marble hilltop complex oversees sweeping tranquil foothills below'
          ]
        },
        {
          name: 'Virasat-e-Khalsa Museum',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Award-winning museum designed by Moshe Safdie chronicling 500 years of Sikh heritage',
            'Dramatic sandstone boats, curved stainless-steel roofs, and immersive painted galleries',
            'Free entry with multilingual audio guides — widely hailed among India’s best museums'
          ]
        },
        {
          name: 'Naina Devi Temple (Nearby Hilltop)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Revered Shakti Peetha perched high on a lush ridge overlooking Gobind Sagar Lake',
            'Reached by scenic winding hill drive plus convenient aerial passenger cable car',
            'Sweeping turquoise reservoir views frame one of North India’s holiest summits'
          ]
        },
        {
          name: 'Anandpur Sahib Main Bazaar & Kirpan Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic pilgrim market specializing in handmade steel karas, kagas, turbans, and books',
            'Also offers vibrant Phulkari shawls, handcrafted wooden artifacts, and sweets',
            'No malls — deeply rooted sacred-town heritage commerce lines main streets'
          ]
        },
        {
          name: 'Qila Anandgarh Sahib',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Strongest of five historic defensive forts built around the town by Guru Gobind Singh',
            'Features a sacred deep stepped well (baoli) supplying cool clear water for centuries',
            'Quiet towering vantage overlooking the patchwork green Sutlej valley'
          ]
        },
        {
          name: 'Gurudwara Sis Ganj Sahib (Anandpur)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Deeply solemn shrine marking where Guru Tegh Bahadur’s severed head was cremated in 1675',
            'Calm white-marble sanctuary anchors historic memory of selfless sacrifice',
            'Welcomes pilgrims quietly with gentle round-the-clock shabad kirtan'
          ]
        },
        {
          name: 'Bhakra Dam & Gobind Sagar Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Colossal 226-metre concrete gravity dam 35 km north creating sparkling Gobind Sagar Lake',
            'Described memorably by Jawaharlal Nehru as the "Temple of Resurgent India"',
            'Dramatic turquoise reservoir twists between steep terraced Shivalik hills'
          ]
        },
        {
          name: 'Community Langar & Pilgrim Sweet Stalls',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Experience deeply humble community langar meals served hot inside spotless marble halls',
            'Roadside stalls dish out piping hot kulfi, paneer pakoras, and spiced saffron milk',
            'Wholesome pure-vegetarian hospitality reflects core Sikh principles of seva'
          ]
        }
      ]
    },
    {
      city: 'Bathinda',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 30.2110,
      lng: 74.9455,
      overview: 'Deep inside Punjab’s sunny Malwa belt, Bathinda is anchored by Qila Mubarak — India’s oldest surviving mud-and-brick fortress dating nearly 1,800 years to the Kushan era where Empress Razia Sultana was imprisoned. Modern thermal lakes, bustling retail centers, and tranquil gurudwaras enrich this proud regional hub.',
      thoughts: 'Climb the broad earthen ramparts of Qila Mubarak late afternoon when sunlight turns ancient Lahori bricks deep crimson. Walk quietly around Bathinda Lake after dark for reflective waterside breezes.',
      spots: [
        {
          name: 'Qila Mubarak Bathinda',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Colossal 1,800-year-old mud-brick citadel standing dramatically inside the historic core',
            'Famous historically as the 13th-century prison fort of Delhi Sultan Razia Sultana',
            'Houses a serene rooftop gurudwara honoring Guru Gobind Singh’s visit'
          ]
        },
        {
          name: 'Maiser Khana Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Venerable Goddess Durga and Jwala Ji temple located 29 km east near Maur Mandi',
            'Draws massive pilgrim gatherings across Malwa twice yearly during bright Ashtami fairs',
            'Calm white-marble sanctuary steeped in heartfelt regional folk traditions'
          ]
        },
        {
          name: 'Takht Sri Damdama Sahib (Talwandi Sabo)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Fifth sacred temporal Takht of Sikhism 28 km south where Guru Gobind Singh compiled the Adi Granth',
            'Revered historically as "Guru Ki Kashi" — a celebrated center of Sikh scholarship',
            'Gleaming vast marble courtyard and sacred sarovar radiate immense serenity'
          ]
        },
        {
          name: 'Mittal City Mall & Dhobi Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Mittal City Mall anchors modern apparel stores, multiplex cinema, and family food court',
            'Historic Dhobi Bazaar and Sirki Bazaar bustle with Malwa suits, juttis, and textiles',
            'Combines brisk air-conditioned retail comfort with traditional market charm'
          ]
        },
        {
          name: 'Bathinda Lake (Thermal Plant Lakes)',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Scenic expansive urban lakes reflecting glowing evening lights across wide promenades',
            'Popular sunset walking trail flanked by manicured benches and gentle paddle boating',
            'Provides cool breezy microclimate amidst dry Malwa plains'
          ]
        },
        {
          name: 'Rose Garden Bathinda',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            '10-acre manicured park showcasing vibrant winter rose blooms and shaded lawns',
            'Popular morning fitness spot located conveniently beside the tranquil lake road',
            'Quiet green oasis ideal for unhurried afternoon strolling'
          ]
        },
        {
          name: 'Bahia Fort & Bir Talab Zoo',
          type: 'Wildlife',
          entryFeeInr: 40,
          avgDurationHrs: 2,
          points: [
            'Bir Talab forested mini-zoo shelters blackbucks, spotted deer, and native birds',
            'Peaceful shaded woodland walking lanes welcome families on weekend mornings',
            'Highlights native semi-arid flora surviving across southern Punjab'
          ]
        },
        {
          name: 'Dhobi Bazaar Chaat & Malwa Dhabas',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Savour Malwa-style sarson da saag with makki roti drizzled generously with white butter',
            'Street stalls excel at crispy aloo tikki, chole kulche, and tall sweet lassi tumblers',
            'Famous locally for rich caramel-like winter gajak and milk cakes'
          ]
        }
      ]
    },
    {
      city: 'Mohali',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 30.7046,
      lng: 76.7179,
      overview: 'Planned seamlessly alongside Chandigarh as Sahibzada Ajit Singh Nagar, Mohali blends cutting-edge IT towers, world-famous cricket stadiums, and sprawling boulevards with deeply moving Sikh heritage commemorating the Chhote Sahibzade. Its buzzing contemporary malls and cafés form the vibrant modern edge of the Tricity.',
      thoughts: 'Catch sunset or stadium lights glowing over the IS Bindra PCA Stadium, and plan an inspiring morning visit to the architectural brilliance of Chappar Chiri’s towering Fateh Burj victory spire.',
      spots: [
        {
          name: 'Fateh Burj (Chappar Chiri War Memorial)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'India’s tallest victory tower soaring 328 feet — taller than Delhi’s Qutub Minar',
            'Commemorates Banda Singh Bahadur’s decisive 1710 victory over Mughal forces',
            'Set inside a serene 20-acre sculpted lakeside amphitheatre glowing beautifully at dusk'
          ]
        },
        {
          name: 'Amb Sahib Gurudwara (Phase 8)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic shrine honoring Guru Har Rai Ji’s visit featuring a famed mango tree legend',
            'Revered deeply across the Tricity for its spotless marble hall and peaceful sarovar',
            'Hosts large annual Maghi gatherings and continuous community langar'
          ]
        },
        {
          name: 'Sanatan Dharma / Shiva Temple (Phase 4–7)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Prominent marble neighborhood temples serving Mohali’s thriving residential sectors',
            'Renowned for calm evening aratis, devotional singing, and Navratri celebrations',
            'Easily paired with strolls across landscaped adjacent sector parks'
          ]
        },
        {
          name: 'VR Punjab Mall & CP67 Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'VR Punjab (Kharar Road) and sleek CP67 (Airport Road) rank among the Tricity’s top malls',
            'Combine global high-street fashion, multiplex cinemas, bowling, and lively dining decks',
            'Popular evening hangout drawing youth from Chandigarh, Panchkula, and Mohali'
          ]
        },
        {
          name: 'IS Bindra PCA Cricket Stadium',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Legendary 27,000-seat international cricket venue built in 1993 in Phase 9',
            'Site of iconic World Cup semifinals, IPL thrillers, and unforgettable Test history',
            'Distinctive floodlight towers anchor Mohali’s sporty identity across India'
          ]
        },
        {
          name: 'Sukhna-style Sector 71 & Silvi Park',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Silvi Park in Phase 10 features quiet wooded loops, fountains, and rose clearings',
            'Well-planned neighborhood green belts make morning cycling effortless across sectors',
            'Relaxed calm oasis tucked right between bustling IT corridors'
          ]
        },
        {
          name: 'Gurudwara Fatehgarh Sahib (Nearby Sirhind)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Deeply moving shrine 35 km west marking the martyrdom of Guru Gobind Singh’s young sons',
            'Contains the sacred Thanda Burj and historic red-brick walls of deep emotional reverence',
            'Essential short heritage extension for every Tricity traveller'
          ]
        },
        {
          name: 'Phase 3B2 & CP67 Food Promenade',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Phase 3B2 is Mohali’s energetic evening street famed for tikkis, momos, and late-night chai',
            'Contemporary brewpubs and artisan coffee roasters line Airport Road and Sector 67',
            'Reflects vibrant contemporary Punjabi hospitality till well after midnight'
          ]
        }
      ]
    },
    {
      city: 'Kapurthala',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 31.3792,
      lng: 75.3814,
      overview: 'Nicknamed the "Paris of Punjab" for its extraordinary Indo-French royal architecture commissioned by Maharaja Jagatjit Singh, Kapurthala surprises visitors with Versailles-styled palaces, Moorish mosques, and grand clock towers. Set calmly beside wetland wildlife reserves, it offers one of North India’s most distinctive aesthetic tours.',
      thoughts: 'Photograph Jagatjit Palace early morning when soft sunlight glows over its grand pink mansard domes, then walk 10 minutes to marvel at the unexpected Moroccan courtyard artistry inside Moorish Mosque.',
      spots: [
        {
          name: 'Jagatjit Palace (Sainik School)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Exquisite 1908 royal residence inspired directly by France’s Palace of Versailles',
            'Designed by French architect Marcel with Italian marble ceilings and formal gardens',
            'Currently functions proudly as Kapurthala’s prestigious Sainik School campus'
          ]
        },
        {
          name: 'Moorish Mosque',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Remarkable 1930 pastel-pink mosque modelled directly after Marrakesh’s Koutoubia Mosque',
            'Commissioned by Maharaja Jagatjit Singh and decorated inside by Mayo School artisans',
            'One of the finest unique Indo-Moroccan architectural gems anywhere in South Asia'
          ]
        },
        {
          name: 'Panch Mandir',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Unusual five-domed heritage temple built under the reign of Sardar Fateh Singh Ahluwalia',
            'Architectural layout allows devotees to view all five sacred sanctums from a single spot',
            'Peaceful central shrine echoing Kapurthala’s multi-faith royal patronage'
          ]
        },
        {
          name: 'Kapurthala Mall Road & Sadar Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Quiet tree-lined heritage shopping corridor carrying textiles, footwear, and brass goods',
            'Small local emporiums stock embroidered Phulkari shawls and traditional Punjabi suits',
            'Nearby Jalandhar road connects quickly to major regional malls within 25 minutes'
          ]
        },
        {
          name: 'Elysee Palace',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Graceful 1862 Indo-French heritage mansion originally built for Kunwar Bikram Singh',
            'Showcases refined stucco arches, classical proportions, and wide shady verandas',
            'Repurposed gracefully as a government educational school preserving exterior beauty'
          ]
        },
        {
          name: 'State Gurudwara & Ber Sahib (Sultanpur Lodhi)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Grand red-sandstone State Gurudwara reflects majestic Indo-Saracenic royal domes',
            'Nearby historic Sultanpur Lodhi preserves sacred Ber Sahib linked directly to Guru Nanak',
            'Serene pilgrimage extension deeply revered across global Sikh history'
          ]
        },
        {
          name: 'Kanjli Wetland',
          type: 'Wildlife',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Ramsar-listed peaceful wetland along the historic Kali Bein stream 4 km from town',
            'Attracted migratory winter waterfowl including pochards, teal, and colorful kingfishers',
            'Quiet riverside embankments invite relaxed dawn birdwatching walks'
          ]
        },
        {
          name: 'Shalimar Bagh & Old Town Sweets',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic royal Shalimar Bagh contains white-marble cenotaphs of Ahluwalia Maharajas',
            'Old corner halwais serve crisp hot jalebis, creamy pedas, and chilled saffron lassi',
            'Easy relaxed small-town walking cadence completely free of metro rush'
          ]
        }
      ]
    },
    {
      city: 'Pathankot',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 32.2643,
      lng: 75.6421,
      overview: 'Strategically positioned where Punjab, Himachal Pradesh, and Jammu & Kashmir meet beside the Ravi and Chakki rivers, Pathankot is the bustling rail and road gateway to Dalhousie, Dharamshala, and Kashmir. Rich ancient trade history survives inside 16th-century Nurpur Fort ruins and the massive turquoise Ranjit Sagar Dam.',
      thoughts: 'Avoid treating Pathankot purely as a railway transfer—take a crisp morning drive 30 minutes north to admire expansive Shivalik fjord-like reflections spanning Ranjit Sagar Dam reservoir.',
      spots: [
        {
          name: 'Ranjit Sagar Dam (Thein Dam)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Colossal hydroelectric dam spanning the Ravi River right along the Punjab–J&K border',
            'Creates an expansive turquoise mountain reservoir ringed by forested Shivalik ridges',
            'Offers breathtaking sunrise vistas and crisp uncrowded panoramic pullouts'
          ]
        },
        {
          name: 'Mukteshwar Mahadev Cave Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered 5,500-year-old ancient rock-cut cliff cave shrine perched high above the Ravi River',
            'Traditionally believed to have sheltered the Pandavas during their forest exile',
            'Dramatic stone stairway descends into peaceful sacred caverns surrounded by green cliffs'
          ]
        },
        {
          name: 'Kathgarh Temple (Indora)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Rare ancient Shiva shrine en route housing a naturally split towering stone lingam',
            'Believed locally to be unified Shiva-Parvati forms whose gap changes slightly with seasons',
            'Draws immense regional devotee gatherings especially during Maha Shivaratri'
          ]
        },
        {
          name: 'Novelty Mall & Gandhi Chowk Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Novelty Mall on Dalhousie Road supplies cinema, branded clothing, and modern cafés',
            'Historic Gandhi Chowk and Main Bazaar offer woolens, Kashmiri dry fruits, and shawls',
            'Popular stocking-up stop before ascending into remote Himachal or J&K towns'
          ]
        },
        {
          name: 'Shahpurkandi Fort',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '16th-century hilltop stone fort overlooking the turquoise Ravi gorge built by Rajput chiefs',
            'Restored as a tranquil heritage viewpoint framing distant snow-clad Dhauladhar peaks',
            'Historically guarded trade routes connecting Kangra Valley straight into Punjab plains'
          ]
        },
        {
          name: 'Nurpur Fort (Nearby Himachal Border)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Atmospheric ruined stone citadel 25 km east housing the extraordinary Brij Raj Swami temple',
            'Rare Krishna idol inside faces deep Rajasthani-Chittorgarh heritage ties to Meera Bai',
            'Sweeping quiet walls overlook lush citrus and mango orchards below'
          ]
        },
        {
          name: 'Ashapurni Mandir & Kali Mata Shrine',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Beloved ancient Shakti shrine standing near Pathankot’s railway junction core',
            'Peaceful glowing morning aratis welcome travellers beginning mountain pilgrimages',
            'Highlights the town’s long-standing identity as a gateway to Himalayan Shakti Peethas'
          ]
        },
        {
          name: 'Dhangu Road & Highway Dhaba Strip',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Classic transition cuisine blending buttery Punjabi dhabas with Pahadi rajma chawal',
            'Grab piping hot Amritsari kulchas, crispy pakoras, and fresh mango shakes in summer',
            'Friendly late-night stops cater reliably to mountain bus and rail passengers'
          ]
        }
      ]
    },
    {
      city: 'Hoshiarpur',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 31.5143,
      lng: 75.9115,
      overview: 'Tucked softly against the fragrant Shivalik foothills inside eastern Punjab, Hoshiarpur is known across India as the "City of Saints" and famous globally for exquisite wooden ivory-inlay handicrafts passed down for centuries. Ancient brick temples, calm Shivalik dams, and rich folk traditions lend it quiet old-world authenticity.',
      thoughts: 'Take time to visit working wood-inlay artisan workshops along Bassi Ghulam Hussain lanes—watching brass and bone motifs inlaid smoothly into seasoned sheesham wood is unforgettable.',
      spots: [
        {
          name: 'Wood-Inlay Craft Lanes (Bassi Ghulam Hussain)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Globally celebrated GI-tagged craft hub creating intricate floral wood-inlay art',
            'Master artisans hand-set fine geometric bone and brass patterns inside dark sheesham wood',
            'Buy jewelry boxes, side tables, and wall panels directly from multi-generational families'
          ]
        },
        {
          name: 'Kamahi Devi Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Serene hilltop Goddess Durga shrine tucked inside forested Shivalik hills 40 km north',
            'Traditionally believed to be established by the Pandavas during their exile',
            'Lush forest breezes and stone views make it a peaceful morning pilgrim drive'
          ]
        },
        {
          name: 'Dera Baba Charan Shah / Sadhu Ashram',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Calm spiritual sanctuary reflecting Hoshiarpur’s celebrated identity as "City of Saints"',
            'Well-tended courtyards preserve quiet meditation traditions and Sanskrit scholarship',
            'Visited softly by locals seeking unhurried peace away from city noise'
          ]
        },
        {
          name: 'Hoshiarpur Clock Tower & Main Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Historic Ghanta Ghar square anchors Hoshiarpur’s lively textile and brassware streets',
            'Unique regional buy: authentic hand-inlaid wooden chessboards, coasters, and trays',
            'Nearby Jalandhar Road retail arcades add modern apparel showrooms and cafés'
          ]
        },
        {
          name: 'Sheesh Mahal (Dholbaha Road / Old City)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic 1911 mirror-mosaic mansion showcasing fine Kangra and Sikh mural craftsmanship',
            'Richly colored glasswork reflects soft light across quiet carved reception halls',
            'Rare intimate survivor illustrating prosperous early 20th-century Doaba heritage'
          ]
        },
        {
          name: 'Archaeological Museum (Dholbaha)',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Treasured regional museum 30 km northwest displaying Stone Age tools and fossils',
            'Preserves rare 8th–11th century medieval sandstone temple sculptures found in Shivalik streams',
            'Surrounded by peaceful forested dam waters rarely discovered by casual tourists'
          ]
        },
        {
          name: 'Takhni-Rehmapur Wildlife Sanctuary',
          type: 'Wildlife',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            '382-hectare serene deciduous forest pocket hugging the Shivalik ridges',
            'Shelters barking deer, wild boar, pangolins, peacocks, and diverse woodland birds',
            'Tranquil walking tracks peak cleanly during crisp post-monsoon autumn mornings'
          ]
        },
        {
          name: 'Bramh Kund & Model Town Food Corner',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Famous local winter favorites include piping hot sarson ka saag, kulfi, and Amritsari kulche',
            'Old sweet shops serve fresh khoya barfi, besan laddoo, and crisp morning jalebis',
            'Welcoming affordable small-town eateries brim with Doaba warmth'
          ]
        }
      ]
    }
  ],
  'Uttarakhand': [
    {
      city: 'Rishikesh',
      category: 'Spiritual',
      bestSeason: 'Sep–Jun',
      recommendedDays: 3,
      lat: 30.0869,
      lng: 78.2676,
      overview: 'Emerging right where the emerald Ganga leaves the dramatic Shivalik gorges onto the plains, Rishikesh is hailed worldwide as the "Yoga Capital of the World". Suspended steel bridges, serene riverside ashrams, hypnotic evening Ganga Aarti, and exhilarating whitewater rapids unite deep spiritual stillness with high-adrenaline adventure.',
      thoughts: 'Attend the intimate, singing-bowl-accompanied Ganga Aarti at Parmarth Niketan or Shatrughan Ghat rather than rushing only to Haridwar. Wake early for quiet riverside meditation and spend afternoons drifting past boulders on a 16 km raft run.',
      spots: [
        {
          name: 'Ram Jhula & Triveni Ghat Ganga Aarti',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Iconic 450-foot iron suspension bridge spanning emerald waters linking Swarg Ashram and Sivananda Nagar',
            'Triveni Ghat hosts a luminous sunset Maha Aarti with brass lamps, conch shells, and chanting',
            'Walk along glowing riverfront steps free of cars and brimming with pilgrim devotion'
          ]
        },
        {
          name: 'Parmarth Niketan Ashram',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'One of Rishikesh’s largest riverside yoga ashrams housing over 1,000 residential rooms',
            'Famous daily sunset havan and choir-led Ganga Aarti overlooking the giant seated Shiva idol',
            'Annual host of the globally celebrated International Yoga Festival every March'
          ]
        },
        {
          name: 'Neelkanth Mahadev Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Revered hilltop Shiva shrine at 1,330 metres 32 km east encircled by dense Nar-Narayan forests',
            'Marks the mythological site where Shiva drank cosmic poison turning his throat blue',
            'Scenic mountain climb frames sweeping emerald views down across the Ganga valley'
          ]
        },
        {
          name: 'Lakshman Jhula / Tapovan Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Bustling hippie-meets-spiritual lanes filled with handwoven yoga wear, rudraksha, and singing bowls',
            'Buy organic Himalayan herbal teas, cotton kurtas, incense, and Ayurvedic oils',
            'No commercial malls — soulful open-air artisan alleys define Rishikesh retail'
          ]
        },
        {
          name: 'The Beatles Ashram (Chaurasi Kutia)',
          type: 'Heritage & Fort',
          entryFeeInr: 200,
          avgDurationHrs: 2,
          points: [
            'Abandoned jungle meditation campus inside Rajaji reserve where The Beatles stayed in 1968',
            'John Lennon and Paul McCartney wrote much of the White Album among its domed stone cells',
            'Now a vivid open-air street-art gallery blanketed in vibrant murals and birdsong'
          ]
        },
        {
          name: 'Shivpuri Whitewater Rafting Stretch',
          type: 'Nature & Viewpoint',
          entryFeeInr: 600,
          avgDurationHrs: 3,
          points: [
            'Classic 16 km thrilling Grade III–IV rafting run crashing through Roller Coaster and Golf Course rapids',
            'Operates mid-September through June with certified safety kayakers and cliff-jumping stops',
            'Surrounded by misty forested canyons and dazzling white sandy river beaches'
          ]
        },
        {
          name: 'Tera Manzil Temple (Trimbakeshwar)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Towering 13-storey brightly painted riverside temple standing opposite Lakshman Jhula',
            'Each level houses dedicated shrines celebrating diverse deities across Hindu tradition',
            'Upper balconies grant sweeping panoramic river-bend views of Janki Setu bridge'
          ]
        },
        {
          name: 'Tapovan Café & Pure-Veg Chotiwala Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Strictly vegetarian alcohol-free holy town serving sublime vegan bowls and Ayurvedic thalis',
            'Iconic spots like Little Buddha Café, Ganga View Café, and Freedom Café overhang the river',
            'Don’t miss classic North Indian comfort plates at historic Chotiwala near Ram Jhula'
          ]
        }
      ]
    },
    {
      city: 'Haridwar',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 29.9457,
      lng: 78.1642,
      overview: 'Literally meaning "Gateway to God", Haridwar is one of Hinduism’s seven holiest Sapta Puri cities where the sacred Ganga descends from the Himalayas onto the North Indian plains. Millions gather on its stepped stone ghats and hilltop Shakti temples, culminating every twelve years in the monumental Kumbh Mela.',
      thoughts: 'Arrive at Har Ki Pauri by 5:00 PM sharp to claim a front-row marble step along the canal for the awe-inspiring dusk Ganga Aarti. Ride the early-morning ropeways to Mansa Devi and Chandi Devi before midday heat climbs.',
      spots: [
        {
          name: 'Har Ki Pauri & Evening Ganga Aarti',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Most sacred riverside ghat in North India anchored by the footprint shrine of Lord Vishnu',
            'Nightly Maha Aarti fills the fast-flowing Ganga with thousands of flickering marigold diyas',
            'Host to the colossal Kumbh and Ardh Kumbh pilgrimage festivals drawing tens of millions'
          ]
        },
        {
          name: 'Mansa Devi Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Revered wish-fulfilling Siddh Peeth perched atop Bilwa Parvat ridge overlooking Haridwar',
            'Reached swiftly via the Udaan Khatola aerial ropeway or a steep 1.5 km paved footpath',
            'Traditional pilgrims tie sacred red threads to the temple tree seeking fulfilled vows'
          ]
        },
        {
          name: 'Chandi Devi Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Historic 1929 hilltop Shakti shrine crowning Neel Parvat built by Maharaja Suchat Singh',
            'Accessible by scenic ropeway across the river granting dramatic views over the whole city',
            'Completes the sacred Haridwar Siddh Peeth triangle alongside Mansa Devi and Maya Devi'
          ]
        },
        {
          name: 'Bara Bazaar & Pentagon Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Bustling Bara Bazaar near Har Ki Pauri overflows with brass idols, rudraksha, and sacred Ganga Jal cans',
            'Pentagon Mall in SIDCUL anchors contemporary cinema, fashion labels, and family dining',
            'Also renowned for colorful glass bangles, Ayurvedic herbs, and wooden devotional art'
          ]
        },
        {
          name: 'Daksh Mahadev Temple (Kankhal)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient revered Shiva shrine in quiet Kankhal suburb linked to the legend of Goddess Sati',
            'Houses a peaceful ceremonial yagna pit beside the rushing Ganga canal bank',
            'Significantly calmer and richer in traditional temple quiet than central ghats'
          ]
        },
        {
          name: 'Shantikunj Gayatri Parivar Ashram',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Globally respected spiritual awakening center founded in 1971 promoting Vedic values',
            'Spotless campus houses sacred yagnashalas, meditation halls, and herbal gardens',
            'Welcomes curious travellers warmly for morning prayers and peaceful reflection'
          ]
        },
        {
          name: 'Rajaji National Park (Chilla Range)',
          type: 'Wildlife',
          entryFeeInr: 150,
          avgDurationHrs: 3.5,
          points: [
            '820 sq km forested Shivalik tiger and Asian elephant sanctuary directly bordering Haridwar',
            'Open mid-November to mid-June offering morning and afternoon open-gypsy safaris',
            'Frequent sightings of wild elephants, spotted deer, sambars, and vibrant hornbills'
          ]
        },
        {
          name: 'Hoshiyar Puri & Mohan Puri Wale',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Iconic pure-vegetarian heritage joints serving crisp aloo puri, kachori, and spicy chole',
            'Sip thick chilled saffron lassi in earthen kulhads beside Moti Bazaar lanes',
            'Try warm rabri milk and fresh ghewar sweets after returning from evening Aarti'
          ]
        }
      ]
    },
    {
      city: 'Nainital',
      category: 'Hill Station',
      bestSeason: 'Mar–Jun, Sep–Dec',
      recommendedDays: 3,
      lat: 29.3919,
      lng: 79.4542,
      overview: 'Cradled like a gleaming emerald teardrop inside a steep Kumaon volcanic bowl at 2,084 metres, Nainital was founded by British sugar merchant P. Barron in 1841. Its boating lake, Victorian churches, high snow-view ropeways, and vibrant lakeside Tibetan Market make it Uttarakhand’s quintessential colonial lake town.',
      thoughts: 'Take the aerial ropeway up to Snow View Point right after sunrise when clear horizons reveal soaring Nanda Devi and Trishul peaks. Stay uphill in quieter Ayarpatta or nearby Bhimtal to sleep far above busy Mall Road horns.',
      spots: [
        {
          name: 'Naini Lake & Mall Road Promenade',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Iconic crescent-shaped freshwater lake surrounded by seven lush wooded Kumaon hills',
            'Classic colorful wooden yachts and paddleboats glide softly past historic British boat clubs',
            'Evening pedestrian-only Mall Road glows warmly across mirror-calm water reflections'
          ]
        },
        {
          name: 'Naina Devi Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Deeply revered Shakti Peetha perched along the northern shore overlooking Naini Lake',
            'Marks the legendary spot where Goddess Sati’s eyes are believed to have fallen',
            'Rebuilt carefully after an 1880 landslide; draws dense devotional gatherings during Nanda Devi Fair'
          ]
        },
        {
          name: 'Hanuman Garhi Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Peaceful hilltop shrine at 1,951 m founded by revered mystic Neem Karoli Baba in 1950',
            'Houses a grand striking statue of Hanuman tearing open his chest to reveal Rama and Sita',
            'Famed locally for breathtaking sunset vistas melting across distant valley slopes'
          ]
        },
        {
          name: 'Tibetan Market & Bara Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Lively lakeside Tibetan (Bhotia) Market brims with woolens, scented beeswax candles, and bags',
            'Famous local specialty is hand-dipped decorative aromatic Nainital candles in every shape',
            'Bara Bazaar in Mallital serves traditional Kumaoni sweets, wool caps, and dry fruits'
          ]
        },
        {
          name: 'Snow View Point & Aerial Ropeway',
          type: 'Nature & Viewpoint',
          entryFeeInr: 300,
          avgDurationHrs: 2,
          points: [
            'Elevated 2,270 m vantage reached swiftly by sleek cable car soaring above steep pines',
            'Crisp winter and autumn mornings unveil majestic snow walls of Nanda Devi (7,816 m)',
            'Includes small binoculars terrace, wooden temple, and cozy tea stalls'
          ]
        },
        {
          name: 'Tiffin Top (Dorothy’s Seat)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Classic 4 km shaded oak-and-rhododendron hike climbing Ayarpatta hill to 2,292 m',
            'Stone picnic perch built in memory of English artist Dorothy Kellet frames panoramic vistas',
            'Inviting morning alternative to crowded commercial valley viewpoints'
          ]
        },
        {
          name: 'Kainchi Dham Ashram (Nearby Bhawali)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Globally celebrated riverside Hanuman ashram founded by Neem Karoli Baba 17 km north',
            'Visited famously by Steve Jobs and Mark Zuckerberg seeking spiritual grounding',
            'Spotless quiet hillside sanctuary shaded by pine bends and mountain streams'
          ]
        },
        {
          name: 'Sakley’s & Embassy Bakery Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sakley’s has served legendary sticky toffee pudding, pies, and Swiss rolls since 1944',
            'Try classic Kumaoni Bal Mithai (caramelized khoya rolled in sugar beads) at local halwais',
            'Cozy lake-view restaurants serve hot momos, trout, and steaming ginger honey tea'
          ]
        }
      ]
    },
    {
      city: 'Mussoorie',
      category: 'Hill Station',
      bestSeason: 'Mar–Jun, Sep–Dec',
      recommendedDays: 3,
      lat: 30.4598,
      lng: 78.0644,
      overview: 'Stretching along a dramatic limestone ridge at 2,005 metres overlooking both the glittering Doon Valley and soaring snow-clad Garhwal Himalayas, Mussoorie earned its enduring crown as the "Queen of Hills". Colonial cottages, misty camel-back promenades, and Landour’s timeless literary bakeries preserve enchanting old-world charm.',
      thoughts: 'Spend your mornings strolling peacefully up in quieter Landour past Char Dukan and Sisters Bazaar — you might spot Ruskin Bond’s neighborhood lanes while escaping bustling Mall Road crowds below.',
      spots: [
        {
          name: 'Gun Hill & Camel’s Back Road',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Second-highest summit in Mussoorie accessed by scenic 400 m ropeway straight from Mall Road',
            'Sweeping Doon Valley and Himalayan peaks stretch seamlessly on clear autumn mornings',
            '3 km Camel’s Back Road loops around quiet cemetery stones and rocky camel-shaped outcrops'
          ]
        },
        {
          name: 'Mall Road & Kulri Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Iconic elevated Victorian promenade linking Picture Palace straight to Library Chowk',
            'Packed with woolen boutiques, wooden walking sticks, books, brassware, and vintage cafés',
            'Vehicle restrictions in peak evening hours create a lively sunset pedestrian stroll'
          ]
        },
        {
          name: 'Jwala Devi Temple (Benog Hill)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Serene hilltop Goddess Durga shrine crowning Benog ridge at 2,104 metres',
            'Surrounded tightly by towering deodar woods overlooking the winding Yamuna valley',
            'Quiet scenic half-day trek rewarding visitors with sweeping mountain stillness'
          ]
        },
        {
          name: 'Nag Devta Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient stone serpent temple perched quietly along the Cart Road 6 km from center',
            'Deeply revered by local Garhwali families offering prayers especially during Nag Panchami',
            'Panoramic quiet terrace gazes directly down over sparkling Dehradun plains'
          ]
        },
        {
          name: 'Kempty Falls',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Famous 40-foot cascading mountain waterfall tumbling into rocky splash pools 15 km west',
            'Originally developed by British officer John Mekinan as a scenic summer tea picnic spot',
            'Reach before 9 AM to enjoy refreshing mist without busy afternoon crowds'
          ]
        },
        {
          name: 'Landour Bakehouse & Char Dukan',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Historic upper cantonment hamlet celebrated for fresh apple crumble, cinnamon buns, and peanut butter',
            'Char Dukan serves legendary bun omelettes, warm waffles, and steaming masala chai',
            'Lined by misty 19th-century ivy cottages and Ruskin Bond’s beloved literary haunts'
          ]
        },
        {
          name: 'George Everest House & Cloud’s End',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Restored 1832 stone observatory home of Sir George Everest, namesake of the world’s highest peak',
            'Cloud’s End marks Mussoorie’s tranquil western forest edge shrouded frequently in mist',
            'Dramatic cliffside picnic lawns offer unbeatable wide sunset views toward Yamuna valley'
          ]
        },
        {
          name: 'Kellogg Memorial Church & St. Paul’s',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Atmospheric 1903 Presbyterian grey-stone church nestled quietly amid Landour cedars',
            'Adjacent St. Paul’s (1840) preserves quiet colonial pews and historic brass plaques',
            'Peaceful shaded grounds invite unhurried quiet reflection away from tourist bustle'
          ]
        }
      ]
    },
    {
      city: 'Dehradun',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 30.3165,
      lng: 78.0322,
      overview: 'Cradled warmly inside the lush fertile Doon Valley between the Shivaliks and lesser Himalayas, Uttarakhand’s capital is renowned for prestigious boarding schools, India’s Forest Research Institute, and fragrant long-grain Basmati rice. Surrounded by natural sulfur springs, monumental Buddhist stupas, and leafy avenues, it exudes poised valley charm.',
      thoughts: 'Cycle or stroll quietly across the colossal colonial campus of Forest Research Institute at sunrise before traffic warms up, and finish afternoon shopping with legendary cream-rolls at Ellora’s on Rajpur Road.',
      spots: [
        {
          name: 'Forest Research Institute (FRI)',
          type: 'Face of the City',
          entryFeeInr: 40,
          avgDurationHrs: 2.5,
          points: [
            'Monumental 450-hectare Greco-Roman red-brick heritage campus built in 1929',
            'Six fascinating botanical and timber museums showcase India’s diverse forest heritage',
            'Towering tree-lined avenues frame one of Asia’s most photogenic institutional landmarks'
          ]
        },
        {
          name: 'Tapkeshwar Mahadev Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Ancient natural limestone cave temple set along the seasonal Asan River banks',
            'Continuous natural water drops drip steadily onto the Shiva lingam from rocky ceilings',
            'Deeply linked to Mahabharata legends of Guru Dronacharya’s peaceful forest ashram'
          ]
        },
        {
          name: 'Mindrolling Monastery (Buddha Temple)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'One of India’s largest Tibetan Buddhist Nyingma monasteries nestled quietly in Clement Town',
            'Anchored by the towering 220-foot Great Stupa filled with colorful sacred wall frescoes',
            'Tranquil manicured lawns, prayer wheels, and golden Buddha shine brilliantly at dusk'
          ]
        },
        {
          name: 'Pacific Mall & Paltan Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Pacific Mall on Rajpur Road anchors upscale apparel, PVR cinema, and vibrant dining decks',
            'Historic Paltan Bazaar near Clock Tower sells woolens, Basmati rice, and Doon wooden crafts',
            'Pick up classic Ellora’s stick jaws, rusks, and plum cakes before catching the train home'
          ]
        },
        {
          name: 'Robber’s Cave (Guchhupani)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 35,
          avgDurationHrs: 2,
          points: [
            'Playful 600-metre natural limestone gorge slicing cleanly between soaring shaded rock walls',
            'Wade barefoot right through cool knee-deep spring streams ending at a hidden mini-cascade',
            'Super refreshing morning escape during crisp spring and warm early summer months'
          ]
        },
        {
          name: 'Sahastradhara Sulfur Springs',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Scenic "Thousand-Fold Spring" dropping steadily over terraced mineral-rich limestone ledges',
            'Sulfur-infused pools are cherished locally for soothing therapeutic skin properties',
            'Ropeway lifts visitors straight atop Baldi hills for sweeping valley breezes'
          ]
        },
        {
          name: 'Daat Kali Mandir (Mohand Pass)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Beloved 19th-century Goddess Kali shrine guarding the dramatic tunnel entrance into Doon Valley',
            'Virtually every local driver pauses here to offer gratitude for safe mountain journeys',
            'Always illuminated warmly alongside lively floral and prasad stalls'
          ]
        },
        {
          name: 'Rajpur Road & Ellora’s Melting Moments',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Ellora’s Bakery (since 1953) is world-famous locally for buttery plum cakes and rusks',
            'Chetan Puriwala and Anandam serve beloved Doon breakfasts and crisp snacks',
            'Trendy leafy cafés line upper Rajpur Road leading gently toward Mussoorie foothills'
          ]
        }
      ]
    },
    {
      city: 'Jim Corbett (Ramnagar)',
      category: 'Wildlife',
      bestSeason: 'Nov–Jun',
      recommendedDays: 3,
      lat: 29.3948,
      lng: 79.1265,
      overview: 'Established in 1936 as Hailey National Park — India’s very first national park — Jim Corbett sprawls dramatically across 520 sq km of sal forests, riverine grasslands, and Ramganga boulder gorges. Renowned globally for pioneering Project Tiger, it shelters dense Bengal tiger, wild elephant, gharial, and over 600 vibrant bird species.',
      thoughts: 'Book your online forest permit at least 30–45 days ahead — Dhikala inside-park rest houses and Bijrani morning jeep zones sell out fastest. Dress in muted earth tones and keep voices quiet on open-gypsy tracks.',
      spots: [
        {
          name: 'Jim Corbett Safari (Dhikala & Bijrani Zones)',
          type: 'Face of the City',
          entryFeeInr: 1500,
          avgDurationHrs: 4,
          points: [
            'India’s oldest national park and premier Bengal tiger conservation sanctuary since 1936',
            'Dramatic misty riverine sal forests open into sweeping chaurs patrolled by wild elephants',
            'Dawn canter and gypsy safaris offer highest wildlife spotting odds across every zone'
          ]
        },
        {
          name: 'Garjiya Devi Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Remarkable red-and-white Goddess shrine perched atop a colossal boulder inside Kosi River',
            'Reached by climbing steep curving stone stairs surrounded by swirling rushing rapids',
            'One of Kumaon’s most visually striking sacred shrines 14 km north of Ramnagar'
          ]
        },
        {
          name: 'Hanuman Dham (Ramnagar)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Expansive modern temple complex celebrating nine distinct forms of Lord Hanuman',
            'Peaceful landscaped courtyards glow beautifully against serene Shivalik skies at sunset',
            'Clean well-maintained spiritual stopover ideal between afternoon safaris'
          ]
        },
        {
          name: 'Ramnagar Bazaar & Eco-Craft Shops',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Bustling base-town market stocking khaki safari gear, binoculars, and wildflower honey',
            'Souvenir shops offer wooden wildlife carvings, Kumaoni woolens, and local spice rubs',
            'No large malls — authentic forest-gateway bazaar character defines Ramnagar'
          ]
        },
        {
          name: 'Corbett Falls',
          type: 'Nature & Viewpoint',
          entryFeeInr: 50,
          avgDurationHrs: 1.5,
          points: [
            'Scenic 66-foot jungle waterfall tucked quietly inside dense teak forests near Kaladhungi',
            'Easy 1.5 km shaded woodland trail echoes continuously with cicadas and hornbills',
            'Tranquil picnic break completely free of noisy amusement rides'
          ]
        },
        {
          name: 'Corbett Museum (Kaladhungi)',
          type: 'Museum & Culture',
          entryFeeInr: 50,
          avgDurationHrs: 1.5,
          points: [
            'Former winter bungalow of legendary hunter-turned-conservationist Jim Corbett',
            'Preserves his letters, personal belongings, antique photographs, and wildlife anecdotes',
            'Surrounded by calm citrus groves and peaceful Chhoti Haldwani heritage village'
          ]
        },
        {
          name: 'Sitabani Forest Buffer & Valmiki Shrine',
          type: 'Wildlife',
          entryFeeInr: 200,
          avgDurationHrs: 3,
          points: [
            'Scenic open-access buffer zone famed for quiet birding, sambar herds, and natural streams',
            'No strict advance permit hurdle compared to core zones — great backup safari option',
            'Encompasses an ancient peaceful woodland temple honoring Goddess Sita'
          ]
        },
        {
          name: 'Kosi Riverside Resort Dining & Kumaoni Thali',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sample earthy local Kumaoni dishes: bhatt ki churkani, aloo ke gutke, and mandua roti',
            'Evening jungle dinners beside the rushing Kosi River create pure wilderness ambiance',
            'Local Ramnagar sweet shops serve rich Bal Mithai and fresh crisp morning jalebis'
          ]
        }
      ]
    },
    {
      city: 'Auli',
      category: 'Adventure',
      bestSeason: 'Dec–Mar (Ski), May–Oct (Treks)',
      recommendedDays: 3,
      lat: 30.5300,
      lng: 79.5667,
      overview: 'Perched high at 2,800 metres above Joshimath amid sprawling oak-framed Garhwal slopes, Auli is India’s undisputed premier alpine ski destination. Commanding jaw-dropping straight-line panoramas of India’s second-highest peak Nanda Devi (7,816 m), it pairs exhilarating cable-car rides with lush meadow treks up to Gorson Bugyal.',
      thoughts: 'Stay closer to the upper chairlift or Clifftop slopes for unforgettable sunrise pink alpenglow striking Nanda Devi right from your window. Pack solid waterproof snow boots and sunglasses during January–February powder months.',
      spots: [
        {
          name: 'Auli Ropeway & Ski Slopes',
          type: 'Face of the City',
          entryFeeInr: 1000,
          avgDurationHrs: 3.5,
          points: [
            'Asia’s longest scenic cable car spanning 4 km climbing smoothly from Joshimath to Auli',
            'Hosts international winter ski championships across smooth groomed high-altitude bowls',
            'Unmatched crisp panoramic horizons reveal Nanda Devi, Kamet, and Mana Parvat peaks'
          ]
        },
        {
          name: 'Narsingh Temple (Joshimath)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered winter seat of Lord Badrinath located down in Joshimath town below Auli',
            'Houses an ancient sacred black-stone idol tied closely to Adi Shankaracharya',
            'Calm stone courtyard pulses softly with chanting priests throughout snowy winters'
          ]
        },
        {
          name: 'Kalpeshwar / Shankaracharya Math (Joshimath)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic Jyotirmath monastic seat established by Adi Shankaracharya in the 8th century',
            'Preserves the ancient 2,500-year-old Kalpavriksha mulberry tree spreading immense shade',
            'Quiet timeless cornerstone of India’s four sacred cardinal monastic directions'
          ]
        },
        {
          name: 'Joshimath Market & Auli Ski Rental Lane',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Compact mountain hub offering warm down jackets, snow boots, ski rentals, and dry fruits',
            'Pick up authentic Garhwali woolen caps, locally spun shawls, and hill honey',
            'No malls exist — simple high-mountain outfitter bazaars serve all visitors'
          ]
        },
        {
          name: 'Gorson Bugyal Alpine Trek',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Gentle 3 km meadow hike climbing from Auli chairlift top right to 3,056 metres',
            'Transforms from snowy wonderland in winter to emerald wildflower pasture every summer',
            'Frames awe-inspiring close-up silhouettes soaring above deep oak forests'
          ]
        },
        {
          name: 'Auli Artificial Lake',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'One of the world’s highest man-made lakes developed to supply slope snow-making guns',
            'Shimmering turquoise reservoir brilliantly mirrors giant jagged snow walls behind it',
            'Super calm sunrise photography stop steps from main lodge terraces'
          ]
        },
        {
          name: 'Chattrakund Lake',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Crystal-clear serene tarn tucked silently inside thick birch and oak forest 4 km away',
            'Short pleasant side excursion off Gorson Bugyal trail free of lift-station noise',
            'Reflects towering white peaks vividly on windless crisp mornings'
          ]
        },
        {
          name: 'GMVN Terrace & Garhwali Mountain Kitchens',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Warm fireplace lounges dish out hearty Garhwali dal, rajma rice, and spicy momos',
            'Sip steaming ginger-tulsi chai outdoors facing towering icy peaks glowing gold',
            'Simple wholesome winter comfort meals keep chilled skiers energized'
          ]
        }
      ]
    },
    {
      city: 'Almora',
      category: 'Hill Station',
      bestSeason: 'Mar–Jun, Sep–Nov',
      recommendedDays: 2,
      lat: 29.5892,
      lng: 79.6467,
      overview: 'Balancing gracefully along a 5 km horseshoe pine ridge at 1,638 metres, historic Almora was the proud 16th-century royal capital of the Kumaon Chand dynasty. Untouched by glass sprawl, its stone-paved Lala Bazaar, copperware workshops, ancient Jageshwar temple clusters, and golden Nanda Devi vistas define authentic Kumaoni culture.',
      thoughts: 'Walk down the quiet stone slabs of heritage Lala Bazaar early morning before shops open, then drive out to Kasar Devi ridge for sunset and meditation inside Swami Vivekananda’s storied cosmic hill sanctuary.',
      spots: [
        {
          name: 'Kasar Devi Temple & Crank’s Ridge',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            '2nd-century hilltop Goddess shrine celebrated globally for its tranquil geomagnetic aura',
            'Visited famously by Swami Vivekananda, Bob Dylan, and Allen Ginsberg seeking quiet depth',
            'Dramatic ridge panoramas sweep straight across glistening 300-km snow walls of Himalayas'
          ]
        },
        {
          name: 'Nanda Devi Temple (Almora)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            '1,000-year-old exquisite Chand-era stone temple dedicated to Kumaon’s patron goddess',
            'Features finely sculpted grey sandstone pillars and peaceful wooden pavilions',
            'Anchors the historic annual Nanda Devi Raj Jat & cultural heritage fair each autumn'
          ]
        },
        {
          name: 'Chitai Golu Devta Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Extraordinary shrine 8 km east hung thickly with thousands of brass bells and wish letters',
            'Honors Golu Devta, Kumaon’s revered "God of Justice" petitioned directly on stamp paper',
            'Unforgettable ringing acoustics and vivid heartfelt folk faith unlike anywhere in India'
          ]
        },
        {
          name: 'Lala Bazaar & Tamta Mohalla',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            '200-year-old stone-flagged pedestrian market famed for traditional carved wooden storefronts',
            'Tamta Mohalla preserves multi-generational artisans hand-hammering gleaming copper utensils',
            'Pick up GI-tagged Kumaoni Pichora veils, tweeds, and organic Himalayan herbal spices'
          ]
        },
        {
          name: 'Jageshwar Dham Temple Cluster (Excursion)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Mystical complex of 125+ ancient carved stone temples dating 9th–13th century',
            'Cradled deeply beneath towering whispering deodar forests beside a rushing brook',
            'One of India’s most atmospheric protected ASI heritage temple landscapes'
          ]
        },
        {
          name: 'Bright End Corner',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Legendary ridge viewpoint marking the dramatic western edge of Almora town',
            'Famous across generations for glowing golden sunrises and fiery sunsets above peaks',
            'Quiet shaded benches overlook deep terraced pine valleys below'
          ]
        },
        {
          name: 'Binsar Wildlife Sanctuary (Nearby)',
          type: 'Wildlife',
          entryFeeInr: 200,
          avgDurationHrs: 3,
          points: [
            'Serene protected oak-and-rhododendron hilltop forest 33 km north soaring to 2,420 m',
            'Zero Point trail delivers astonishing panoramic snow views including Panchachuli and Kedarnath',
            'Peaceful habitat sheltering barking deer, Himalayan monals, and elusive leopards'
          ]
        },
        {
          name: 'Khim Singh Mohan Singh Rautela Sweets',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic town landmark serving authentic Almora Bal Mithai and Singori wrapped in maalu leaf',
            'Taste rustic Kumaoni thalis featuring bhatt ki dal, madua roti, and spicy hemp chutney',
            'Cozy Kasar Devi ridge cafés pair homemade wood-fired meals with endless Himalayan vistas'
          ]
        }
      ]
    },
    {
      city: 'Badrinath',
      category: 'Spiritual',
      bestSeason: 'May–Jun, Sep–Oct',
      recommendedDays: 2,
      lat: 30.7433,
      lng: 79.4938,
      overview: 'Towering at 3,133 metres between majestic Nar and Narayan mountain peaks along the rushing Alaknanda River, Badrinath is one of Hinduism’s four supreme Char Dham pilgrimage shrines. Rebuilt in vibrant painted stone beneath snow-capped Neelkanth Peak, it radiates serene sacred majesty throughout its brief six-month alpine opening.',
      thoughts: 'Take a quick healing dip in the steaming natural Tapt Kund hot spring right before morning darshan, and walk 4 km up to Mana — India’s scenic first village beside Bhim Pul and Saraswati canyon.',
      spots: [
        {
          name: 'Badrinath Temple (Badrivishal)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Revered supreme Vishnu shrine established by Adi Shankaracharya in the 8th century',
            'Distinctive vibrant painted entrance facade crowned by a gleaming gilded canopy dome',
            'Dramatically backed by soaring snow-topped pyramid of Neelkanth Peak (6,596 m)'
          ]
        },
        {
          name: 'Tapt Kund & Narad Kund',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Natural steaming geothermal sulfur springs bubbling continuously beside icy Alaknanda River',
            'Water holds steady soothing 45°C warmth even during frosty morning mountain winds',
            'Traditional pilgrims take a purifying dip before entering the main temple sanctum'
          ]
        },
        {
          name: 'Mata Murti Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Tranquil ancient stone shrine perched 3 km up-valley honoring the mother of Nara-Narayana',
            'Framed vividly by untouched alpine boulder slopes and roaring glacial waters',
            'Peaceful scenic morning hike completely calm away from central pilgrim queues'
          ]
        },
        {
          name: 'Badrinath Pilgrim Bazaar & Mana Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Seasonal mountain lane selling rudraksha, woolen shawls, brass idols, and sacred Tulsi garlands',
            'Bhotiya women artisans in Mana village weave warm hand-spun sheep-wool sweaters and caps',
            'Zero malls exist — simple high-altitude pilgrim market stalls define town shopping'
          ]
        },
        {
          name: 'Mana Village (First Indian Village)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Charming historic border hamlet set at 3,200 m beside the Indo-Tibetan trade trail',
            'Includes Vyasa Cave (where the Mahabharata was composed), Ganesh Cave, and dramatic Bhim Pul',
            'Sip steaming chai at India’s iconic "First Tea Shop" perched over the roaring Saraswati gorge'
          ]
        },
        {
          name: 'Vasudhara Falls Trek',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 4,
          points: [
            'Spectacular 400-foot sheer glacial cascade plunging 5 km upstream beyond Mana village',
            'Moderate scenic rock-lined hike sweeps past towering snowy Satopanth peaks',
            'Best attempted early morning with sturdy walking shoes and layered windbreakers'
          ]
        },
        {
          name: 'Brahma Kapal Ghat',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Hallowed flat riverside stone platform perched gently along the bank of Alaknanda',
            'Sacred ancestral ritual site where families perform final shraddha and pind daan prayers',
            'Intensely solemn atmosphere echoing softly with roaring river currents'
          ]
        },
        {
          name: 'Sattvic Pilgrim Bhojanalayas',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Strictly pure-vegetarian town serving comforting hot dal-roti, khichdi, and sabzi thalis',
            'Roadside stalls provide steaming masala chai, roasted peanuts, and warm ginger soup',
            'Simple hearty nourishment tailored for cold thin-air high-altitude pilgrimages'
          ]
        }
      ]
    },
    {
      city: 'Kedarnath',
      category: 'Spiritual',
      bestSeason: 'May–Jun, Sep–Oct',
      recommendedDays: 2,
      lat: 30.7346,
      lng: 79.0669,
      overview: 'Standing solemnly at 3,583 metres beneath towering icy ramparts of the 6,940-metre Kedarnath Peak, this ancient granite temple is the highest of Hinduism’s twelve sacred Jyotirlingas. Reached only by a strenuous 16 km mountain trek or helicopter up the Mandakini valley, its survival through centuries and raw glacial silence inspire profound awe.',
      thoughts: 'Book official Uttarakhand Char Dham biometric registration and helicopter/mule slots well ahead. Pace your 16 km climb steadily from Gaurikund starting by 5 AM, and soak in unforgettable dusk bells echoing off snowy granite walls.',
      spots: [
        {
          name: 'Kedarnath Temple (Jyotirlinga)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Ancient 8th-century dark-granite Shiva shrine standing majestically at 3,583 metres',
            'One of twelve supreme Jyotirlingas and crown jewel of Uttarakhand’s sacred Char Dham',
            'Miraculously shielded during the 2013 glacial floods by the massive sacred Bhim Shila boulder'
          ]
        },
        {
          name: 'Bhairavnath Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'High cliffside guardian shrine perched on a grassy knoll 500 m above the main temple',
            'Believed traditionally to watch over and protect Kedarnath Valley through snowy winters',
            'Grants jaw-dropping sweeping panoramas down over the temple courtyard and jagged glaciers'
          ]
        },
        {
          name: 'Adi Shankaracharya Samadhi',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Newly sculpted serene black-stone memorial located directly behind the main temple sanctum',
            'Honors the visionary 8th-century philosopher who unified India’s sacred monastic traditions',
            'Sits quietly beside dramatic sheer peaks framed by swirling thin clouds'
          ]
        },
        {
          name: 'Kedarnath Base Lane & Wool Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Compact alpine pilgrim walkway offering emergency thermal layers, socks, raincoats, and canes',
            'Small souvenir stalls sell framed temple prints, wooden prayer beads, and blessed prasad',
            'Zero commercial malls exist — remote glacier valley strictly serves pilgrims'
          ]
        },
        {
          name: 'Gaurikund Hot Spring & Trailhead',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic 1,982 m starting village launching the famous 16 km trek along rushing Mandakini',
            'Houses a revered shrine to Goddess Parvati beside a steaming natural hot spring',
            'Classic blessing pause marking the threshold between road travel and pure alpine trail'
          ]
        },
        {
          name: 'Bhim Shila Sacred Boulder',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Colossal boulder resting directly behind Kedarnath that split roaring 2013 floodwaters',
            'Venerated deeply with marigolds and vermilion by grateful pilgrims visiting every season',
            'Powerful tangible reminder of Himalayan fragility and enduring spiritual resilience'
          ]
        },
        {
          name: 'Chorabari Tal / Vasuki Tal Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'High-altitude glacial basin stretching directly toward soaring white snowy peak walls',
            'Dramatic quiet morning light reflects vivid pale sky blues against rocky moraines',
            'Venture upward only with registered local guides and clear weather forecasts'
          ]
        },
        {
          name: 'High-Altitude Langar & Garhwali Tea Stalls',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Simple pilgrim kitchens serve hot khichdi, dal chawal, aloo parathas, and steaming soup',
            'Trailside tea huts offer energizing lemon-honey-ginger chai and warm biscuits',
            'Light easy-to-digest meals keep energy high inside crisp thin mountain air'
          ]
        }
      ]
    }
  ],

  'Uttar Pradesh': [
    {
      city: 'Agra',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 27.1767,
      lng: 78.0081,
      overview: 'Standing proudly along the sweeping southern bend of the Yamuna River, Agra served as the glittering imperial capital of the Mughal Empire throughout the 16th and 17th centuries. Home to three extraordinary UNESCO World Heritage sites — the Taj Mahal, Agra Fort, and Fatehpur Sikri — its marble inlay crafts and sweet petha preserve imperial splendor.',
      thoughts: 'Enter the Taj Mahal via the East Gate at 6:00 AM sharp (closed Fridays!) when pale dawn mist bathes white marble in pink and gold. For sunset, cross the river to Mehtab Bagh for quiet reflection photos free of queuing crowds.',
      spots: [
        {
          name: 'Taj Mahal',
          type: 'Face of the City',
          entryFeeInr: 50,
          avgDurationHrs: 3,
          points: [
            'UNESCO World Heritage ivory-white marble mausoleum built 1632–1653 by Shah Jahan',
            'Crowned globally among the Seven Wonders of the World with intricate pietra dura floral inlay',
            'Closed every Friday — buy extra ₹200 mausoleum ticket to view central cenotaph chambers'
          ]
        },
        {
          name: 'Agra Fort',
          type: 'Heritage & Fort',
          entryFeeInr: 50,
          avgDurationHrs: 2.5,
          points: [
            'Massive 16th-century UNESCO red-sandstone citadel serving as primary Mughal royal residence',
            'Includes Jahangir Palace, Khas Mahal, Diwan-i-Aam, and marble Musamman Burj balcony',
            'From this ornate octagonal tower, imprisoned Shah Jahan gazed across at the Taj Mahal'
          ]
        },
        {
          name: 'Mankameshwar Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient revered Shiva shrine tucked quietly inside Rawatpara lanes near Agra Fort',
            'Legend holds Lord Shiva himself established the silver-encased lingam upon seeing baby Krishna',
            'Vibrant traditional morning arati reveals authentic living spirituality of old Agra'
          ]
        },
        {
          name: 'Sadar Bazaar & Kinari Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Sadar Bazaar delivers handcrafted marble inlay tables, leather shoes, and evening chaat',
            'Kinari Bazaar near Jama Masjid overflows with glittering wedding trims and zari embroidery',
            'TDI Mall on Fatehabad Road adds modern air-conditioned retail brands and multiplex cinema'
          ]
        },
        {
          name: 'Itmad-ud-Daulah ("Baby Taj")',
          type: 'Heritage & Fort',
          entryFeeInr: 30,
          avgDurationHrs: 1.5,
          points: [
            'Jewel-box 1628 white-marble riverfront tomb built by Nur Jahan for her father',
            'First major Mughal monument executed completely in marble anticipating the Taj Mahal',
            'Remarkably calm tranquil garden setting ideal for quiet afternoon architecture photography'
          ]
        },
        {
          name: 'Mehtab Bagh (Moonlight Garden)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 30,
          avgDurationHrs: 1.5,
          points: [
            'Restored Persian Charbagh garden sitting directly opposite Taj Mahal across the Yamuna',
            'Unmatched golden-hour sunset silhouette frame without tight courtyard crowd jostling',
            'Peaceful shaded brick lanes align symmetrically with the central tomb axis'
          ]
        },
        {
          name: 'Balkeshwar / Kailash Mahadev Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic riverbank shrine in Sikandra preserving twin ancient stone Shiva lingams',
            'Surrounded peacefully along Yamuna bends away from busy tourist bus avenues',
            'Deeply revered local gathering site especially bustling every Monday of Sawan'
          ]
        },
        {
          name: 'Panchhi Petha & Chaat Gali Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Take home original translucent ash-gourd Agra Petha from authorized Panchhi Petha shops',
            'Morning breakfast classic: crisp flaky Bedai paired with spicy hing-infused aloo sabzi',
            'Sadar Bazaar Chaat Gali sizzles evenings with crispy tikki, jalebi, and creamy dalmoth'
          ]
        }
      ]
    },
    {
      city: 'Varanasi',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 3,
      lat: 25.3176,
      lng: 82.9739,
      overview: 'Continuously inhabited for over 3,000 years along the sweeping crescent of the sacred Ganga, Varanasi (Kashi) is one of the world’s oldest living cities and Hinduism’s supreme spiritual nexus. Ancient stepped ghats, gilded Kashi Vishwanath spire, soaring evening fire aartis, silk handloom alleys, and nearby Buddhist Sarnath embody eternal timelessness.',
      thoughts: 'Take a wooden rowboat at 5:30 AM from Assi Ghat gliding north past glowing stone palaces as morning bathers wake the river. Return on foot around dusk for the electrifying synced lamps at Dashashwamedh Ghat.',
      spots: [
        {
          name: 'Dashashwamedh Ghat & Ganga Aarti',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Most vibrant of Varanasi’s 84 stepped stone riverfront ghats pulsing continuously with life',
            'Nightly choreographed Maha Aarti uses towering tiered brass fire lamps, incense, and drums',
            'Hire a boat slightly offshore by 6 PM for unforgettable unobstructed water reflections'
          ]
        },
        {
          name: 'Kashi Vishwanath Temple & Corridor',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'One of twelve supreme Shiva Jyotirlingas crowned with gleaming solid-gold spires',
            'Grand redeveloped corridor links the sanctum straight down to Manikarnika & Lalita Ghats',
            'Leave phones and smartwatches safely in hotel lockers before queuing inside'
          ]
        },
        {
          name: 'Sankat Mochan Hanuman & Durga Kund',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Deeply beloved 16th-century temple founded by poet-saint Goswami Tulsidas',
            'Nearby vermilion-painted 18th-century Durga Kund shrine sits gracefully beside a stone tank',
            'Draws immense heartfelt Tuesday & Saturday chants plus famous Besan Laddoo prasad'
          ]
        },
        {
          name: 'Godowlia Chowk & JHV Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Historic handloom heartland famed globally for GI-tagged gold-brocaded Banarasi silk sarees',
            'Thatheri Bazaar sells antique brassware while JHV Mall adds modern cinema and retail comfort',
            'Ask weavers to demonstrate real pit-loom silk before investing in heirloom brocades'
          ]
        },
        {
          name: 'Sarnath Archaeological Site',
          type: 'Spiritual & Shrine',
          entryFeeInr: 25,
          avgDurationHrs: 2.5,
          points: [
            'Peaceful deer park 10 km north where Gautama Buddha delivered his historic first sermon',
            'Features towering 43-metre Dhamek Stupa, Ashokan Pillar ruins, and serene museum relics',
            'Refreshing tranquil morning antidote to intense Old City lane buzz'
          ]
        },
        {
          name: 'Assi Ghat Morning Subah-e-Banaras',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Southernmost beloved ghat hosting soulful dawn classical ragas, yoga, and Vedic chanting',
            'Popular hub for travellers, BHU scholars, and quiet golden sunrise photography',
            'Cozy riverside cafés like Pizzeria Vaatika and Open Hand serve superb morning espresso'
          ]
        },
        {
          name: 'Ramnagar Fort & Museum',
          type: 'Heritage & Fort',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            '18th-century sandstone riverfront palace of the Kashi Maharajas across the eastern bank',
            'Houses quirky vintage cars, ivory palanquins, antique clocks, and royal weapon halls',
            'Enjoy dramatic sweeping twilight silhouettes looking back across glowing western ghats'
          ]
        },
        {
          name: 'Kashi Chaat Bhandar & Malaiyyo Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Winter sunrise specialty: airy saffron-topped milk froth Malaiyyo sold in clay kulhads',
            'Savour spicy Banarasi Tamatar Chaat, crispy Kachori Sabzi, and Blue Lassi fruit bowls',
            'Finish evenings with iconic chilled sweet Banarasi Meetha Paan leaf folded fresh'
          ]
        }
      ]
    },
    {
      city: 'Lucknow',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 3,
      lat: 26.8467,
      lng: 80.9462,
      overview: 'Gracefully spanning the quiet Gomti River, the capital of Uttar Pradesh radiated unmatched courtly refinement as the seat of the Nawabs of Awadh. Celebrated worldwide for poetic tehzeeb etiquette, labyrinthine vaulted Imambaras, delicate white Chikankari embroidery, and melt-in-mouth Galouti kebabs, Lucknow charms every sense.',
      thoughts: 'Enter Bara Imambara with a certified guide early to decode the baffling 489-doorway Bhool Bhulaiya maze and Shahi Baoli stepwell. Spend twilight strolling Hazratganj ("Ganjing") before diving straight into Aminabad’s Tunday Kababi.',
      spots: [
        {
          name: 'Bara Imambara & Bhool Bhulaiya',
          type: 'Face of the City',
          entryFeeInr: 50,
          avgDurationHrs: 2.5,
          points: [
            'Monumental 1784 vaulted hall built by Nawab Asaf-ud-Daula using zero iron beams or wood',
            'Houses one of the world’s largest unsupported arched halls atop a dizzying 489-door maze',
            'Includes the deep tiered Shahi Baoli stepwell and grand Asfi Mosque courtyard'
          ]
        },
        {
          name: 'Hanuman Setu Mandir',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered riverside Hanuman shrine rebuilt near the Gomti bridge guided by Neem Karoli Baba',
            'Draws immense peaceful local crowds especially on Tuesdays and Saturdays',
            'Spotless quiet temple precincts bridge historic Old Lucknow toward modern Hazratganj'
          ]
        },
        {
          name: 'Chandrika Devi Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Ancient serene Goddess shrine resting 28 km north along the curving Gomti river bend',
            'Deeply rooted in Ramayana legends linked to Prince Chandraketu, son of Lakshman',
            'Peaceful scenic escape glowing warmly on new-moon Amavasya festivals'
          ]
        },
        {
          name: 'Lulu Mall Lucknow & Hazratganj Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Massive Lulu Mall spans 2.2 million sq ft anchoring North India’s premier modern retail hub',
            'Historic Victorian Hazratganj and Chowk overflow with authentic hand-embroidered Chikankari',
            'Look closely for fine shadow-work cotton kurtas, attar perfumes, and zardozi crafts'
          ]
        },
        {
          name: 'Rumi Darwaza & Chota Imambara',
          type: 'Heritage & Fort',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Soaring 60-foot ornate 1784 Awadhi gateway nicknamed the "Turkish Gate" — Lucknow’s emblem',
            'Chota Imambara dazzles inside with Belgian glass chandeliers and mirror-work calligraphy',
            'Dramatic heritage boulevard links Imambaras smoothly for golden-hour photography'
          ]
        },
        {
          name: 'The Residency Ruins & Museum',
          type: 'Museum & Culture',
          entryFeeInr: 25,
          avgDurationHrs: 2,
          points: [
            'Atmospheric ivy-draped 1857 Siege bullet-scarred ruins set inside quiet green lawns',
            'Museum preserves historic dioramas, diaries, and maps of India’s First War of Independence',
            'Remarkably peaceful bird-filled heritage park ideal for contemplative morning walks'
          ]
        },
        {
          name: 'Janeshwar Mishra Park',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Colossal 376-acre landscaped urban oasis in Gomti Nagar modeled after London’s Hyde Park',
            'Features mirror-calm boating lakes, cycling loops, migratory bird ponds, and rose paths',
            'Favorite sunset hangout for families and runners away from crowded old bazaars'
          ]
        },
        {
          name: 'Chowk & Aminabad Food Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Iconic Tunday Kababi serves legendary 160-spice melt-in-mouth Galouti kebabs on ulte tawe paratha',
            'Idris serves aromatic saffron-kissed Awadhi Biryani; Rahim excels at rich slow-cooked Nihari',
            'Finish evenings with Royal Café Basket Chaat and velvety Prakash Kulfi in Aminabad'
          ]
        }
      ]
    },
    {
      city: 'Ayodhya',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 26.7922,
      lng: 82.1998,
      overview: 'Lying gracefully beside the wide tranquil Sarayu River in eastern Uttar Pradesh, Ayodhya is revered across Hindu tradition as the ancient birthplace of Lord Rama and one of India’s seven holiest Sapta Puri cities. Anchored by the monumental newly consecrated Ram Janmabhoomi Mandir, gilded river ghats, and luminous Deepotsav festivals, it inspires immense pilgrimage devotion.',
      thoughts: 'Book your free online Sugam Darshan or Aarti pass early, and stay late to watch the evening Sarayu River Aarti and mesmerizing musical laser projection glowing gently across Ram Ki Paidi steps.',
      spots: [
        {
          name: 'Shri Ram Janmabhoomi Mandir',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Colossal three-storey pink Bansi Paharpur sandstone Nagara temple consecrated January 2024',
            'Crafted using zero iron or steel with intricately carved pillars housing Balak Ram Lalla',
            'Deposit mobile phones safely at smooth free locker plazas outside before entry'
          ]
        },
        {
          name: 'Hanuman Garhi',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '10th-century fortress-styled hilltop shrine revered as Ayodhya’s spiritual guardian seat',
            'Traditional pilgrims climb 76 steps to seek Hanuman’s blessings before Ram Lalla darshan',
            'Lively red-and-ochre shrine fills continuously with resonant bells and devotion'
          ]
        },
        {
          name: 'Kanak Bhawan',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Graceful golden-hues courtyard palace gifted traditionally to Goddess Sita after marriage',
            'Rebuilt cleanly in 1891 featuring charming Bundelkhandi arches and gilded silver idols',
            'Famous across Ayodhya for soulful joyous bhajans sung softly throughout evenings'
          ]
        },
        {
          name: 'Ram Path Bazaar & Main Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Redeveloped wide pedestrian heritage corridor lined with uniform cream-and-gold facades',
            'Specializes in brass Ram Darbar statues, tulsi malas, temple replicas, and silk textiles',
            'Pick up classic local khoya pedas and sacred wooden khadaun souvenir keepsakes'
          ]
        },
        {
          name: 'Ram Ki Paidi & Sarayu Ghat Aarti',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Sweeping series of glowing marble bathing ghats flowing smoothly along the Sarayu canal',
            'Holds Guinness World Records each Diwali during Deepotsav lighting over 2 million oil lamps',
            'Nightly riverside aarti illuminates shimmering palace facades with laser water shows'
          ]
        },
        {
          name: 'Surya Kund (Darshan Nagar)',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Restored ancient solar water tank linked historically to the royal Suryavansh dynasty',
            'Features crisp sandstone pavilions, landscaped lawns, and vivid evening water-light shows',
            'Calm serene evening stroll just 4 km from the bustling temple core'
          ]
        },
        {
          name: 'Guptar Ghat',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Tranquil wide riverside ghat 9 km away revered as where Lord Rama departed earthly life',
            'Significantly calmer than central town offering gentle wooden boat rides on the Sarayu',
            'Flanked by lush serene mango groves and historic stone step temples'
          ]
        },
        {
          name: 'Pure-Veg Pilgrim Thalis & Sweet Lanes',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ayodhya serves strictly sattvic pure-vegetarian cuisine inside the sacred temple zone',
            'Sample crispy morning kachori-sabzi, tangy chaat, rabri-jalebi, and sweet saffron lassi',
            'Cozy traditional bhojanalayas serve hygienic hearty thalis welcoming pilgrims worldwide'
          ]
        }
      ]
    },
    {
      city: 'Mathura',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 27.4924,
      lng: 77.6737,
      overview: 'Stretching across the historic west bank of the Yamuna in the Braj heartland, Mathura is revered as the sacred birthplace of Lord Krishna and an ancient crossroads of Buddhist, Jain, and Gupta sculpture. Its gilded stepped ghats, joyous Holi festivals, and famous caramelized milk pedas pulse with vibrant centuries-old bhakti.',
      thoughts: 'Take a morning wooden boat glide along Vishram Ghat when temple bells ripple across misty Yamuna waters, and visit the underrated Government Museum to marvel at world-class 2nd-century Kushan stone sculptures.',
      spots: [
        {
          name: 'Shri Krishna Janmabhoomi Temple',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Revered supreme pilgrimage site enshrining the exact prison chamber of Lord Krishna’s birth',
            'Includes Kesavadeva Temple, Garbha Griha cell, and grand Bhagavata Bhawan halls',
            'Strict security applies — keep phones, cameras, and bags inside official locker kiosks'
          ]
        },
        {
          name: 'Dwarkadhish Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Magnificent 1814 Rajasthani-styled courtyard shrine built right near Vishram Ghat',
            'Celebrated for vivid ceiling frescoes, carved pillars, and electric festival swing rituals',
            'Unmatched joy erupts inside during Janmashtami, Annakut, and vibrant Braj Holi'
          ]
        },
        {
          name: 'Vishram Ghat & Yamuna Aarti',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Primary sacred stepped riverfront ghat where Krishna rested after slaying tyrant Kansa',
            'Evening Yamuna Aarti fills calm dark currents with glowing leaf-boat diyas and chants',
            'Lined symmetrically by 25 small atmospheric riverside shrines and arched balconies'
          ]
        },
        {
          name: 'Holi Gate Market & Highway Plaza Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Historic Holi Gate lanes brim with brass Laddu Gopal idols, flute stalls, and silk poshaaks',
            'Highway Plaza Mall on NH-19 adds modern apparel stores, cinema, and air-conditioned dining',
            'Stock up on real saffron Mathura Peda packed cleanly at heritage halwai shops'
          ]
        },
        {
          name: 'Government Museum Mathura',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 2,
          points: [
            'Internationally renowned museum founded in 1874 preserving Kushan and Gupta masterpieces',
            'Showcases iconic red-sandstone standing Buddha sculptures and ancient Yakshi figures',
            'Essential stop revealing Mathura’s dazzling global legacy in classical Indian art'
          ]
        },
        {
          name: 'Kusum Sarovar & Govardhan Hill (Excursion)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Exquisite 18th-century sandstone stepped water tank framed by royal Jat cenotaphs',
            'Sits gracefully along the sacred 21 km Govardhan Parikrama hill pilgrimage loop',
            'Unmatched golden sunset reflections across peaceful symmetrical stone domes'
          ]
        },
        {
          name: 'Gita Mandir (Birla Temple)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ornate red-sandstone temple along Vrindavan road inscribed completely with Bhagavad Gita verses',
            'Centered on a striking stone pillar displaying all 18 chapters alongside serene chariot art',
            'Spotlessly maintained lush garden setting ideal for peaceful afternoon pauses'
          ]
        },
        {
          name: 'Brijwasi Sweets & Chhappan Bhog Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic Brijwasi Mithaiwala popularized authentic slow-browned cardamom Mathura Peda',
            'Breakfast classics pair piping hot kachori-jalebi with spiced curd-based aloo dubki',
            'Cool off afternoons with thick saffron-pistachio clay-cup lassi near Holi Gate'
          ]
        }
      ]
    },
    {
      city: 'Vrindavan',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 27.5806,
      lng: 77.7006,
      overview: 'Barely 12 km north of Mathura along a winding bend of the Yamuna, Vrindavan is the luminous devotional town where Lord Krishna spent his joyful childhood playing flute amid ancient kadamba groves. Packed with over 5,000 temples ranging from soaring marble wonders to timeless red-sandstone shrines, it radiates ecstatic living bhakti.',
      thoughts: 'Visit Banke Bihari Temple early morning or wait until evening lighting transforms Prem Mandir’s carved white marble facade into dazzling kaleidoscopic color. Respect local traditions inside Nidhivan — gates lock strictly before dusk.',
      spots: [
        {
          name: 'Banke Bihari Temple',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Deeply beloved 19th-century Rajasthani shrine housing the iconic Tribhanga-posture Krishna idol',
            'Curtains open and close playfully every few minutes symbolizing intense loving devotion',
            'Arrive just at morning opening or via quieter side lanes to manage peak festival rushes'
          ]
        },
        {
          name: 'Prem Mandir',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Colossal carved Italian white-marble monument spanning 55 acres inaugurated in 2012',
            'Depicts lush sculptural dioramas of Krishna’s pastimes illuminated vividly every night',
            'Nightly musical dancing fountain show mesmerizes crowds across spotless garden paths'
          ]
        },
        {
          name: 'ISKCON Vrindavan (Krishna Balaram Mandir)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Globally famous white-marble temple established in 1975 by Srila Prabhupada',
            'Non-stop ecstatic Hare Krishna kirtans uplift international devotees throughout every hour',
            'Clean grounds feature Govinda’s sattvic restaurant, bookstore, and tranquil courtyard'
          ]
        },
        {
          name: 'Loi Bazaar & Omaxe Eternity Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Ancient Loi Bazaar brims with brass idols, embroidered deity dresses, tulsi beads, and flutes',
            'Omaxe Eternity zone supplies contemporary shopping, family dining, and air-conditioned convenience',
            'Unique souvenirs include fragrant sandalwood paste, rose attars, and devotional books'
          ]
        },
        {
          name: 'Nidhivan Sacred Grove',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Mystical ancient grove of uniquely twisted low-branching tulsi trees steeped in sacred lore',
            'Houses tiny Rang Mahal shrine — devout tradition locks gates completely after sunset',
            'Serene hushed atmosphere contrasting starkly against bustling market alleys outside'
          ]
        },
        {
          name: 'Madan Mohan & Govind Dev Temple',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Soaring 16th-century red-sandstone temples blending Mughal arches with Hindu shikharas',
            'Govind Dev (1590) was crafted magnificently using pink sandstone gifted by Emperor Akbar',
            'Madan Mohan stands atop a lofty river bluff with timeless tranquil Yamuna horizons'
          ]
        },
        {
          name: 'Kesi Ghat',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Finest architectural stone bathing ghat in Vrindavan crowned by carved palace facades',
            'Evening riverfront aarti reflects shimmering brass lamps softly across dark calm waters',
            'Ideal sunrise boat glide spot capturing serene heritage silhouettes'
          ]
        },
        {
          name: 'Govinda’s & Pure-Veg Sattvic Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            '100% pure-vegetarian town serving sattvic zero-onion meals, dal baati, and pasta',
            'MvT and Govinda’s deliver clean global-meets-Indian café comfort amid leafy courtyards',
            'Refresh midday walks with frothy earthen-cup lassi topped generously with thick malai'
          ]
        }
      ]
    },
    {
      city: 'Prayagraj',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 25.4358,
      lng: 81.8463,
      overview: 'Lying strategically at the sacred Triveni Sangam where the mighty Ganga, emerald Yamuna, and mythical subterranean Saraswati converge, Prayagraj (formerly Allahabad) hosts the largest human gathering on Earth: the Maha Kumbh Mela. Beyond profound spiritual heritage, it preserves Mughal riverside forts, grand colonial cathedrals, and India’s independence legacy.',
      thoughts: 'Hire a wooden rowboat at dawn directly from Boat Club or Kila Ghat to reach the striking visible line where pale Ganga meets deep-blue Yamuna waters. Pair an evening stroll along Civil Lines with historic Loknath street snacks.',
      spots: [
        {
          name: 'Triveni Sangam Confluence',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Supreme holy confluence of Ganga, Yamuna, and invisible Saraswati rivers',
            'Visibly distinct river colors merge clearly on calm sunny mornings viewed from wooden boats',
            'Site of the monumental 12-year Kumbh Mela and annual winter Magh Mela pilgrimage cities'
          ]
        },
        {
          name: 'Bade Hanuman Ji Temple (Lete Hanuman)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Rare underground shrine beside Sangam featuring a 20-foot reclining statue of Lord Hanuman',
            'Traditionally submerges slightly each monsoon — locals celebrate the river touching his feet',
            'Draws intense heartfelt crowds daily from sunrise straight past dusk'
          ]
        },
        {
          name: 'Alopi Devi Mandir',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Unusual ancient Shakti Peetha housing no idol — devotees worship a wooden carriage swing',
            'Deeply rooted in local traditions marking where Goddess Sati’s last relic disappeared',
            'Quiet shaded courtyard pulsing softly with folk faith away from river bustle'
          ]
        },
        {
          name: 'Civil Lines High Street & Vinayak City Centre',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Vinayak City Centre Mall anchors cinema, contemporary apparel, and family food court',
            'Wide tree-lined Civil Lines hosts iconic bookstores, cafés, and heritage boutiques',
            'Historic Chowk market excels at traditional silk sarees, brassware, and sweet shops'
          ]
        },
        {
          name: 'Anand Bhavan Museum',
          type: 'Museum & Culture',
          entryFeeInr: 40,
          avgDurationHrs: 2,
          points: [
            'Grand white-columned ancestral estate of the Nehru-Gandhi family donated to the nation',
            'Preserves original period furniture, manuscripts, and spinning wheels of freedom leaders',
            'Adjacent Jawahar Planetarium delivers captivating daily astronomy shows'
          ]
        },
        {
          name: 'Khusro Bagh',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Atmospheric walled 17th-century Mughal garden enclosing towering sandstone royal tombs',
            'Houses the carved mausoleums of Prince Khusrau, Shah Begum, and Sultan Nithar Begum',
            'Quiet shaded guava-and-mango grove preserving refined early Jahangir-era frescoes'
          ]
        },
        {
          name: 'All Saints’ Cathedral (Patthar Girja)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Stunning 1887 Victorian Gothic limestone cathedral designed by Sir William Emerson',
            'Gleaming white marble altar and tall lancet arches anchor Civil Lines’ iconic roundabout',
            'One of North India’s grandest standing colonial architectural churches'
          ]
        },
        {
          name: 'Netram & Loknath Street Food Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic Netram Mulchand dishes out legendary crisp desi ghee kachoris with pumpkin curry',
            'Loknath lane sizzles evenings with steaming masala dahi bhalle, samosas, and kulfi',
            'Taste sweet rosy-pink Allahabad guavas famous nationwide during cool winter months'
          ]
        }
      ]
    },
    {
      city: 'Noida',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 28.5355,
      lng: 77.3910,
      overview: 'Planned right across the eastern Yamuna bank from Delhi as part of modern NCR, Noida blends gleaming expressway IT corridors, monumental retail megamalls, and serene ecological bird sanctuaries. Its wide green avenues, contemporary cultural hubs like Akshardham corridor access, and bustling culinary plazas define sleek New India.',
      thoughts: 'Spend crisp dawn hours spotting migratory pelicans and kingfishers inside Okhla Bird Sanctuary before the urban buzz kicks in, then unwind late evening across DLF Mall of India or Sector 18 dining.',
      spots: [
        {
          name: 'DLF Mall of India (Sector 18)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Colossal 2-million-sq-ft shopping landmark spanning seven retail levels across five zones',
            'Combines luxury international fashion, Snow World entertainment, and massive food courts',
            'Linked smoothly via Sector 18 Blue Line metro station serving all NCR'
          ]
        },
        {
          name: 'ISKCON Temple Noida (Sector 33)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Grand Sri Sri Radha Govinda white-and-pink marble complex radiating calm elegance',
            'Includes spacious prayer halls, spiritual bookstore, and wholesome Govinda’s dining hall',
            'Draws massive peaceful gatherings every evening arati and Janmashtami festival'
          ]
        },
        {
          name: 'Sai Baba Mandir (Sector 61) & Kali Bari',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered marble temple anchors Sector 61 hosting Thursday bhajans and charity kitchens',
            'Sector 26 Kali Bari radiates soulful Bengali temple traditions and grand Durga Puja',
            'Reflects Noida’s welcoming cosmopolitan community spirit'
          ]
        },
        {
          name: 'The Great India Place & Gardens Galleria',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Gardens Galleria delivers NCR’s liveliest open-air courtyard of brewpubs and restaurants',
            'Adjacent Great India Place and Atta Market span budget street fashion to multiplex fun',
            'Complete all-in-one day-to-night lifestyle precinct anchoring central Noida'
          ]
        },
        {
          name: 'Okhla Bird Sanctuary',
          type: 'Wildlife',
          entryFeeInr: 30,
          avgDurationHrs: 2.5,
          points: [
            '4 sq km lush Yamuna wetland reserve right along the Noida–Delhi DND boundary',
            'Shelters over 300 resident and migratory bird species including flamingoes and herons',
            'Raised tranquil walking embankments shine best early winter mornings (Nov–Feb)'
          ]
        },
        {
          name: 'Rashtriya Dalit Prerna Sthal',
          type: 'Heritage & Fort',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Monumental 82-acre sandstone memorial park flanking the sweeping Noida Expressway',
            'Showcases soaring bronze statues, giant stone elephants, and grand architectural stupas',
            'Dramatically illuminated against open evening river skies'
          ]
        },
        {
          name: 'Botanical Garden & Brahmaputra Market',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sector 29 Brahmaputra Market is Noida’s legendary late-evening street-food paradise',
            'Crowd-pleasers include flaky momos, rolls, kebabs, pav bhaji, and kulhad chai',
            'Pairs effortlessly with breezy twilight strolls through nearby Sector 38 parks'
          ]
        },
        {
          name: 'Worlds of Wonder Amusement Park',
          type: 'Lake/Park',
          entryFeeInr: 999,
          avgDurationHrs: 4,
          points: [
            'Popular 10-acre family amusement and water splash park attached beside GIP Mall',
            'Features exhilarating roller coasters, lazy river rides, and summer wave pools',
            'Classic high-energy weekend outing for families and college groups across NCR'
          ]
        }
      ]
    },
    {
      city: 'Kanpur',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 26.4499,
      lng: 80.3319,
      overview: 'Stretching heavily along the southern Ganga bank, historic Kanpur rose from a colonial military outpost into North India’s premier leather and textile powerhouse — earning the classic title "Manchester of the East". Behind its energetic industrial pulse stand soaring marble temples like JK Temple, poignant 1857 heritage, and iconic Awadhi-meets-Kanpuri street food.',
      thoughts: 'Admire the rare airy modern-classical fusion architecture of JK Temple right after sunrise, then swing past lush Ganga Barrage at twilight for cool river breezes and piping hot chai.',
      spots: [
        {
          name: 'JK Temple (Radhakrishna Temple)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Exquisite 1960 white-marble temple uniting traditional Nagara towers with clean modern arches',
            'Designed thoughtfully with high open vents letting natural sunlight and breezes circulate freely',
            'Surrounded by manicured tranquil gardens and reflective pools anchoring Sarvodaya Nagar'
          ]
        },
        {
          name: 'ISKCON Temple Kanpur',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Gleaming sprawling marble temple complex positioned on the scenic Bithoor approach road',
            'Houses luminous painted ceilings, peaceful gardens, and beloved Govinda’s sattvic café',
            'Hosts uplifting evening kirtans drawing huge crowds across the city'
          ]
        },
        {
          name: 'Bithoor (Valmiki Ashram & Brahmavart Ghat)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Sacred tranquil riverside town 23 km upstream tied to Sage Valmiki, Sita, and Luv-Kush',
            'Deeply intertwined with 1857 freedom icons Nana Sahib, Rani Lakshmibai, and Tatya Tope',
            'Quiet peaceful Ganga ghats offer dramatic sunrise stillness far from urban noise'
          ]
        },
        {
          name: 'Z Square Mall & Naveen Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Z Square Mall ranks among UP’s largest upscale retail malls with global labels and cinema',
            'Nearby Naveen Market and Meston Road showcase famed genuine Kanpur leather bags and shoes',
            'Traditional Sisamau and Parade bazaars bustle with fabrics, jewelry, and street eats'
          ]
        },
        {
          name: 'Kanpur Memorial Church (All Souls)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Monumental 1875 red-brick Gothic cathedral commemorating British casualties of 1857',
            'Shaded quiet garden encloses finely sculpted marble plaques and tall stained-glass arches',
            'Poignant architectural survivor illustrating Kanpur’s crucial colonial history'
          ]
        },
        {
          name: 'Allen Forest Zoo',
          type: 'Wildlife',
          entryFeeInr: 70,
          avgDurationHrs: 2.5,
          points: [
            'Sprawling 77-hectare rare natural-forest zoological park featuring a tranquil central lake',
            'Designed with open natural moats sheltering white tigers, rhinos, bears, and lions',
            'Lush shade canopy keeps morning walks pleasantly cool even in late spring'
          ]
        },
        {
          name: 'Moti Jheel & Ganga Barrage',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic rectangular reservoir and landscaped promenade forming Kanpur’s favorite evening lung',
            'Scenic Ganga Barrage draws sunset strollers savoring fresh breezy riverfront views',
            'Popular spot for nostalgic street Maggi, corn, and cool winter coffee'
          ]
        },
        {
          name: 'Thaggu Ke Laddu & Swaroop Nagar Food Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Iconic Thaggu Ke Laddu (since 1958) popularized rich Badnaam Kulfi and semolina laddoos',
            'Sample Baba Biryani, Banarsi’s crispy street chaat, and early-morning Hing-kachori',
            'Rich bold flavors define Kanpur’s proudly unpretentious foodie culture'
          ]
        }
      ]
    },
    {
      city: 'Jhansi',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 25.4484,
      lng: 78.5685,
      overview: 'Positioned at the rocky granite heart of historic Bundelkhand, Jhansi stands immortal in Indian memory as the defiant stronghold of Queen Rani Lakshmibai during the 1857 First War of Independence. Its massive 17th-century hilltop citadel, royal mahals, nearby medieval Orchha spires, and serene lakes evoke timeless courage.',
      thoughts: 'Climb up to Jhansi Fort’s upper ramparts by 4:30 PM for sweeping golden views over Bundelkhand’s rooftops and stay for the moving evening sound-and-light show. Add an unforgettable half-day hop 18 km east to serene Orchha.',
      spots: [
        {
          name: 'Jhansi Fort (Jhansi Ka Qila)',
          type: 'Face of the City',
          entryFeeInr: 25,
          avgDurationHrs: 2.5,
          points: [
            'Massive 1613 granite hilltop fortress erected by Raja Bir Singh Deo of Orchha',
            'Houses famous Kadak Bijli cannon, Shiva temple, and Rani Lakshmibai’s legendary leap bastion',
            'Evening sound-and-light show dramatically narrates the heroic 1857 defence'
          ]
        },
        {
          name: 'Rani Mahal',
          type: 'Heritage & Fort',
          entryFeeInr: 25,
          avgDurationHrs: 1.5,
          points: [
            'Former palace residence of Rani Lakshmibai tucked inside the bustling walled old city',
            'Features an airy open courtyard, painted arches, and vibrant floral ceiling murals',
            'Ground-floor museum preserves rare 9th–12th century Bundelkhandi stone sculptures'
          ]
        },
        {
          name: 'Panchkuiya Devi & Ganesh Mandir',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic royal Ganesh shrine inside old town where Rani Lakshmibai’s wedding occurred',
            'Nearby ancient Panchkuiya Devi temple preserves peaceful multi-century Bundelkhand devotion',
            'Atmospheric daily ringing bells immerse visitors in deep living town traditions'
          ]
        },
        {
          name: 'Manik Chowk & Sipri Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Historic Manik Chowk and Sadar Bazaar brim with brass crafts, bangles, and handloom saris',
            'Sipri Bazaar serves modern clothing stores, electronics, and family cafés',
            'Convenient regional shopping core linking seamlessly across Jhansi’s heritage landmarks'
          ]
        },
        {
          name: 'Government Museum Jhansi',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Dedicated thoroughly to Bundelkhand’s heroic past spanning Chandela art to 1857',
            'Displays antique arms, royal silver, coins, rare bronze icons, and historic paintings',
            'Clean well-arranged galleries sit right near the fort foothills'
          ]
        },
        {
          name: 'St. Jude’s Shrine',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Prominent Roman Catholic cathedral revered nationally as the Shrine of St. Jude',
            'Blends dignified sandstone arches with serene shaded gardens and prayer halls',
            'Draws immense interfaith gatherings especially during the annual October Feast Week'
          ]
        },
        {
          name: 'Maharaja Gangadhar Rao Ki Chhatri & Lakshmi Tal',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Exquisite 1853 domed sandstone cenotaph overlooking the calm reflective waters of Lakshmi Tal',
            'Built by Rani Lakshmibai honoring her late husband with tranquil riverside symmetry',
            'Peaceful sunrise photo spot largely free of tourist buses'
          ]
        },
        {
          name: 'Sipri & Narayan Chaat Food Lane',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Sample authentic Bundelkhandi snacks: flaky crispy samosas, aloo chaat, and spiced rabri',
            'Sweet shops specialize in fresh khoya gujiyas, crispy jalebis, and saffron pedas',
            'Hearty warm hospitality welcomes rail travellers connecting onward to Khajuraho and Orchha'
          ]
        }
      ]
    }
  ],

  'Chandigarh': [
    {
      city: 'Sector 17 Plaza',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 30.7415,
      lng: 76.7821,
      overview: 'Conceived by legendary Swiss-French architect Le Corbusier as the vibrant civic heart ("City Centre") of India’s first planned modern city, Sector 17 Plaza forms a sweeping pedestrian concrete esplanade completely free of cars. Surrounded by modernist brise-soleil facades, glowing musical fountains, flagship showrooms, and historic coffee houses, it radiates timeless urban poise.',
      thoughts: 'Stroll the plaza right around 6:30 PM when the central musical fountain erupts in colored lights and young families gather outdoors. Duck inside Indian Coffee House for old-world filter coffee and cutlets.',
      spots: [
        {
          name: 'Sector 17 Central Plaza & Musical Fountain',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Iconic pedestrian-only modernist square anchored by Chandigarh’s famous central water fountain',
            'Framed symmetrically by Le Corbusier’s raw exposed concrete and brick civic blocks',
            'Hosts seasonal flower shows, street musicians, and glowing evening community strolls'
          ]
        },
        {
          name: 'Sector 17 Bridge Market & Flagship Arcades',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Expansive open-air shopping precinct housing international apparel, books, and bridal boutiques',
            'Pedestrian underpass links seamlessly toward Rose Garden reducing main-road crossings',
            'Classic Chandigarh retail rite blending retro boutiques with sleek flagship stores'
          ]
        },
        {
          name: 'Sanatan Dharma / Sector 18–19 Shri Hanuman Mandir',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Prominent neighborhood temple serving central sectors right beside Sector 17 Plaza',
            'Well-maintained marble halls ring warmly with daily bhajans and evening arati',
            'Easy calm spiritual detour steps off the bustling shopping boulevards'
          ]
        },
        {
          name: 'Gurudwara Sri Guru Singh Sabha (Sector 19)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'One of Chandigarh’s most respected historic Sikh shrines minutes from Sector 17',
            'Spotless sunlit marble hall hosts soothing kirtan and hospitable daily langar meals',
            'Admired for calm disciplined community warmth'
          ]
        },
        {
          name: 'National Gallery of Portraits (Sector 17)',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Compact evocative gallery honoring key pioneers and events of India’s freedom movement',
            'Displays rare archival photographs, historic correspondence, and audio-visual timelines',
            'Quiet air-conditioned respite right off the main central square'
          ]
        },
        {
          name: 'Parade Ground',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Vast open civic ground hosting Chandigarh’s annual Republic Day and Independence parades',
            'Transforms seasonally into lively trade fairs, book expos, and heritage exhibitions',
            'Framed neatly by crisp modernist concrete grandstands and manicured hedges'
          ]
        },
        {
          name: 'Sindhi Sweets & Indian Coffee House',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Indian Coffee House has poured nostalgic coffee and crisp dosas since the 1960s',
            'Sindhi Sweets serves legendary crispy golgappe, raj kachori, and fresh paneer jalebis',
            'Softie Corner remains a beloved decades-old sunset ice-cream landmark'
          ]
        },
        {
          name: 'Shanti Kunj Green Corridor',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Lush linear green park connecting central sectors straight north toward the Rose Garden',
            'Divided quietly into themed meditation zones free of vehicle horns',
            'Peak spring canopy blooms transform walking trails into pastel tunnels'
          ]
        }
      ]
    },
    {
      city: 'Rock Garden Zone',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 30.7525,
      lng: 76.8101,
      overview: 'Carved secretly over eighteen years out of discarded ceramic tiles, broken bangles, electrical sockets, and industrial waste by government road inspector Nek Chand, Chandigarh’s Rock Garden stands as one of the world’s most extraordinary triumphs of visionary outsider art. Tucked gracefully between Capitol Complex and Sukhna Lake, its labyrinthine waterfalls inspire awe across all ages.',
      thoughts: 'Arrive right at 9 AM opening when cool morning sunlight sparkles through narrow recycled-porcelain arches and tour buses haven’t filled the narrow canyon passages yet. Pair effortlessly with Sukhna Lake next door.',
      spots: [
        {
          name: 'Nek Chand’s Rock Garden',
          type: 'Face of the City',
          entryFeeInr: 30,
          avgDurationHrs: 2.5,
          points: [
            '40-acre magical labyrinth built secretly from 1957 using recycled urban and ceramic waste',
            'Features thousands of expressive sculpted figures, roaring waterfalls, and tiled courtyards',
            'Celebrated worldwide as one of the greatest outsider-art sculptures on Earth'
          ]
        },
        {
          name: 'Phase 3 Amphitheatre & Giant Swings',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Expansive final phase of Rock Garden featuring soaring archways and massive hanging swings',
            'Open-air terraced stone amphitheatre hosts vibrant folk dance and theatre events',
            'Interactive whimsical scale delights photographers and families equally'
          ]
        },
        {
          name: 'Shani / Shiv Temple (Sector 1 / Lake Belt)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Quiet shaded local shrine anchoring the peaceful northern residential belt near the lake',
            'Serene morning bell chanting blends softly with birdsong from adjacent forested buffers',
            'Welcoming community spiritual pause right outside the Rock Garden gates'
          ]
        },
        {
          name: 'Gurudwara Nanaksar / Sector 4–7 Shrines',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Serene neighborhood Sikh prayer halls serving northern sectors with calm kirtan',
            'Spotless open courtyards uphold warm Punjabi hospitality and selfless seva',
            'Moments away via wide tree-canopied boulevards skirting the Shivalik foothills'
          ]
        },
        {
          name: 'Rock Garden Craft Kiosks & Sector 7–8 Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Garden gate stalls sell miniature recycled-art keepsakes, Phulkari scarves, and bamboo crafts',
            'Nearby Sector 7–8 Inner Markets host designer boutiques, artisan bakeries, and gift shops',
            'Pleasant low-rise arcade architecture stays true to Corbusier’s neighborhood plan'
          ]
        },
        {
          name: 'Forest Reserve & Doll Museum Approach',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Thick forested belt buffers the Rock Garden seamlessly from noisy highway traffic',
            'Peacocks, bulbuls, and squirrels regularly dart across calm shaded garden paths',
            'Keeps morning walking temperatures remarkably crisp even in warm months'
          ]
        },
        {
          name: 'Sukhna–Rock Garden Connector Walkway',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Pleasant shaded 1 km footpath linking Rock Garden exit directly to Sukhna Lake Promenade',
            'Lined cleanly by flowering bougainvillea and tranquil mountain foothill silhouettes',
            'Saves driving and parking hassle between Chandigarh’s top two icons'
          ]
        },
        {
          name: 'Rock Garden Terrace Café & Sector 7 Social',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Grab refreshing nimbu pani and cold coffee inside the breezy garden courtyard kiosk',
            'Nearby Sector 7 Madhya Marg boasts Chandigarh’s finest contemporary brewpubs and bistros',
            'Smooth easy transition from morning art wander to chic late-afternoon lunch'
          ]
        }
      ]
    },
    {
      city: 'Sukhna Lakefront',
      category: 'Nature',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 30.7421,
      lng: 76.8188,
      overview: 'Created in 1958 by damming a seasonal Shivalik hill stream at the base of the mountains, Sukhna Lake is Chandigarh’s beloved 3 sq km mirror-calm sanctuary. Completely free of motorized boats, its sweeping stone promenade draws morning joggers, painters, rowers, and winter Siberian migratory ducks beneath serene foothill skies.',
      thoughts: 'Walk the tranquil 2.5 km promenade at 6:00 AM as mist lifts off the Shivalik ridges and the entire sky paints orange across glassy water. Keep voices quiet around the wetland end near Kansal for winter bird sightings.',
      spots: [
        {
          name: 'Sukhna Lake Promenade & Boating Deck',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            '3 sq km rain-fed reservoir framed directly by green misty Shivalik hill ridges',
            'Strict motorboat ban preserves peaceful quiet for pedal boats, kayaks, and scullers',
            'Unmatched sunrise reflections make it Chandigarh’s most photographed daily gathering spot'
          ]
        },
        {
          name: 'Garden of Silence',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Meditative terraced stone amphitheatre tucked peacefully at the lake’s quieter far end',
            'Crowned by a serene seated statue of Lord Buddha overlooking calm hillside waters',
            'Maintains strict hush policy — ideal sanctuary for sunset mindfulness and breathing'
          ]
        },
        {
          name: 'Sukhna Wildlife Sanctuary',
          type: 'Wildlife',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Protected 26 sq km forested reserve rising directly into the foothills behind the lake',
            'Shelters sambar deer, peacocks, pangolins, wild boar, and over 150 woodland birds',
            'Permitted scenic dirt nature trails showcase raw wild Shivalik terrain minutes from city'
          ]
        },
        {
          name: 'Lakefront Souvenir Stalls & Sector 9 Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Lakeside kiosks offer handmade Punjabi jewelry, wooden caricatures, and painted portraits',
            'Nearby upscale Sector 9 Inner Market stocks boutique apparel, florists, and luxury cafés',
            'Zero loud billboards — minimalist lakeside signage respects Corbusier’s vision'
          ]
        },
        {
          name: 'Saketri Shiva Temple (Foothill Approach)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic revered Shiva shrine resting serenely along the foothills just beyond Sukhna',
            'Draws immense devout gatherings from Chandigarh and Panchkula every Maha Shivaratri',
            'Peaceful open valley backdrop framed vividly by green hill slopes'
          ]
        },
        {
          name: 'Sukhna Lake Tower & Watch Deck',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Sculpted modernist brick observation pavilion anchoring the eastern lakeside walk',
            'Grants sweeping telephoto vistas framing migratory waterfowl resting across winter reeds',
            'Dramatic golden-hour light illuminates every stone arch warmly'
          ]
        },
        {
          name: 'Nepli / Kansal Forest Reserve Gate',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Shaded forest cycling track weaving quietly through tall eucalyptus and khair trees',
            'Early mornings frequently reward walkers with quiet spotted deer and bright parakeet flocks',
            'Refreshing wild contrast just ten minutes from manicured urban roundabouts'
          ]
        },
        {
          name: 'CITCO Lakeview Café & Sector 9 Eateries',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Open-deck CITCO cafeteria serves breezy morning idlis, masala chai, and fresh sandwiches',
            'Lakeside vendors dish out hot roasted corn cobs and sweet cotton candy at dusk',
            'Nearby Sector 9 cafés like Backpackers and Nik Baker’s serve premier city brunch'
          ]
        }
      ]
    },
    {
      city: 'Sector 1 Capitol Complex',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 30.7590,
      lng: 76.8054,
      overview: 'Inscribed proudly as a UNESCO World Heritage Site in 2016, Chandigarh’s Sector 1 Capitol Complex represents the supreme architectural crowning glory of Swiss-French visionary Le Corbusier. Rising monumentally against open green plazas and misty Shivalik peaks, its brutalist raw-concrete ministries, sweeping ramps, and soaring Open Hand Monument redefined global civic design.',
      thoughts: 'Book your free entry permit at the Sector 1 Tourist Information Centre (carry valid government ID!) for the morning 10 AM guided walking tour. Bring a wide-angle lens to capture the immense concrete geometry.',
      spots: [
        {
          name: 'Open Hand Monument & UNESCO Capitol Complex',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'UNESCO World Heritage ensemble containing Secretariat, High Court, and Legislative Assembly',
            'Towering 26-metre spinning metal Open Hand symbol ("open to give, open to receive")',
            'Dramatic raw béton brut concrete louvers frame shimmering reflecting pools against hills'
          ]
        },
        {
          name: 'Palace of Assembly & High Court',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Monumental sculpted curved roof canopy crowned with geometric cooling-tower skylights',
            'Vibrant hand-woven tapestry panels decorate the grand High Court halls inside',
            'Guided architectural tour decodes Corbusier’s sunlight and rainwater masterstroke engineering'
          ]
        },
        {
          name: 'Tower of Shadows & Geometric Hill',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Experimental open concrete sun-breaker pavilion engineered to prove shade controls heat',
            'Adjacent Geometric Hill features clean landscaped earthen pyramids balancing visual scale',
            'Quiet architectural playground cherished by design students from around the globe'
          ]
        },
        {
          name: 'Chandigarh Tourist Shop & Sector 8–9 Arcades',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Capitol Tourist Centre stocks official Le Corbusier blueprints, coffee-table books, and prints',
            'Minutes south lie polished Sector 8 & 9 retail markets full of fashion and gift boutiques',
            'Reflects clean modernist shopping blocks free of cluttered neon signage'
          ]
        },
        {
          name: 'Saketri / Chandi Mandir Foothill Shrine (Approach)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient Goddess Chandi temple east of Sector 1 that gave Chandigarh its very name',
            'Surrounded by calm foothill breezes along the scenic army cantonment approach',
            'Deep historic root contrasting poetically against ultra-modern UNESCO concrete nearby'
          ]
        },
        {
          name: 'Gurudwara Sri Guru Tegh Bahadur (Sector 34 / Belt)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Respected local Sikh shrine welcoming visitors calmly with daily shabad kirtan',
            'Clean open marble floor emphasizes equality, simplicity, and warm hospitality',
            'Peaceful grounding counterpoint to monumental government structures'
          ]
        },
        {
          name: 'Rajendra Park & Bougainvillea Garden',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sweeping green park bordering Sector 1 featuring rare flowering bougainvillea arches',
            'Lush manicured slopes afford clean distant telephoto frames of the Capitol spires',
            'Quiet morning jogging and birdwatching retreat largely ignored by hurried tourists'
          ]
        },
        {
          name: 'Sector 8 Inner Market Café Strip',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Minutes from Sector 1 lies beloved Sector 8 famed for artisanal bakeries and momos',
            'Classic local picks include Chota Banaras south-Indian fare and gourmet coffee roasters',
            'Breezy shaded verandas make an ideal post-tour architectural debrief lunch'
          ]
        }
      ]
    },
    {
      city: 'Sector 22 Shastri Market',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 30.7310,
      lng: 76.7717,
      overview: 'Among Chandigarh’s very oldest inhabited residential sectors built right after 1951, Sector 22 pulses with vibrant everyday Punjabi energy. Centered on the bustling Shastri Market — the city’s celebrated haven for bridal wear, Phulkari dupattas, and embroidered juttis — it blends colorful bargain shopping with iconic decades-old street eats.',
      thoughts: 'Park near Aroma Chowk and wander on foot deep into Shastri Market’s colorful pedestrian alleys late afternoon — polite bargaining works well for dupattas and juttis before sitting down for Sindhi snacks.',
      spots: [
        {
          name: 'Shastri Market (Sector 22)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Chandigarh’s liveliest traditional open-air market spanning textiles, footwear, and jewelry',
            'Famous nationwide for colorful hand-embroidered Punjabi juttis and bridal Phulkari dupattas',
            'Friendly accessible pricing contrasts starkly with luxury upscale mall showrooms'
          ]
        },
        {
          name: 'Shastri Market Mobile & Boutique Arcades',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Dedicated adjacent blocks house trusted electronics dealers, watchmakers, and suit tailors',
            'Bustling Nehru & Shastri lanes brim continuously with festive wedding shoppers',
            'Pick up classic Patiala salwar fabric sets stitched affordably within 48 hours'
          ]
        },
        {
          name: 'Sanatan Dharma Mandir (Sector 22)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Beloved community temple serving Sector 22 families continuously since Chandigarh’s early days',
            'Peaceful inner sanctum glows warmly during evening bhajans and Janmashtami displays',
            'Tucked quietly away from energetic textile bazaar lanes just steps away'
          ]
        },
        {
          name: 'Gurudwara Sector 22-D',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic serene neighborhood gurudwara upholding continuous shabad kirtan and community langar',
            'Provides spotless quiet reflection amid the vibrant commercial core of central Chandigarh',
            'Welcomes shoppers and travellers kindly throughout every season'
          ]
        },
        {
          name: 'Aroma Hotel & Heritage Sector 22 Streetscape',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic Hotel Aroma anchors one of the city’s earliest iconic post-Partition corners',
            'Low-rise exposed-brick modernist homes illustrate original Maxwell Fry residential planning',
            'Fascinating nostalgic contrast against towering new NCR high-rises'
          ]
        },
        {
          name: 'Nehru Park (Sector 22)',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Charming central leafy green pocket offering benches, shaded banyans, and jogging tracks',
            'Hosts cheerful neighborhood walks, evening laughter clubs, and quiet reading pauses',
            'Exemplifies Chandigarh’s thoughtful sector-level urban green distribution'
          ]
        },
        {
          name: 'Sector 22 Kiran Cinema & Cultural Corner',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Nostalgic vintage single-screen neighborhood landmark reflecting mid-century civic life',
            'Surrounding streets hum with classic bookstores, stationery shops, and heritage tailors',
            'Offers authentic everyday slice of Chandigarh beyond postcard monuments'
          ]
        },
        {
          name: 'Garg Chaat & Pal Dhaba Belt',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Garg Chaat serves iconic crisp golgappe, dahi bhalle, and tangy aloo tikkis',
            'Nearby Sector 28 Pal Dhaba (classic detour) is legendary for butter chicken and dal makhani',
            'Finish late evenings with creamy kulfi faluda and sizzling fresh roadside momos'
          ]
        }
      ]
    },
    {
      city: 'Elante & Industrial Area Hub',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 30.7055,
      lng: 76.8013,
      overview: 'Positioned cleanly inside Chandigarh’s modern Industrial Area Phase I, the Nexus Elante hub anchors the entire Tricity’s contemporary luxury retail, fine dining, multiplex entertainment, and corporate hospitality scene. Surrounded by bustling microbreweries, boutique hotels, and design showrooms, it defines Chandigarh’s chic twenty-first-century energy.',
      thoughts: 'Hit Elante Mall’s sunny open-air courtyard right around dusk for global dining and live weekend pop-ups. Avoid bumper-to-bumper Saturday evening arrival traffic by entering early before 4 PM.',
      spots: [
        {
          name: 'Nexus Elante Mall',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3.5,
          points: [
            'One of North India’s premier luxury malls spanning over 1.15 million sq ft',
            'Features 200+ global fashion brands, sprawling food court, and 8-screen PVR multiplex',
            'Landscaped sunlit open courtyard hosts concerts, seasonal decor, and chic alfresco cafés'
          ]
        },
        {
          name: 'Elante Courtyard & Home Centre Precinct',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Showcases flagship home decor, luxury watches, athletic gear, and high-street cosmetics',
            'Directly connected to five-star Hyatt Regency creating a seamless upscale weekend hub',
            'Popular air-conditioned haven drawing shoppers from across Punjab, Haryana, and Himachal'
          ]
        },
        {
          name: 'Sri Laxmi Narayan Mandir (Sector 20 Belt)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Venerable peaceful temple serving nearby southern sectors minutes west of Elante',
            'Spotless marble halls celebrate daily evening aratis and joyful festive gatherings',
            'Quiet contemplative escape right off busy Industrial Area avenues'
          ]
        },
        {
          name: 'Gurudwara Sri Guru Arjan Dev (Phase 1 Belt)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Serene neighborhood Sikh prayer shrine welcoming visitors with heartfelt kirtan and langar',
            'Spotless marble courtyard provides grounded peace between bustling shopping excursions',
            'Reflects inclusive community life anchoring southern Chandigarh'
          ]
        },
        {
          name: 'Japanese Garden (Sector 31 — Nearby)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '13-acre landscaped Zen-styled park complete with pagodas, bamboo bridges, and koi ponds',
            'Features cascading water channels, arched stone tunnels, and manicured lotus pools',
            'Quiet green oasis located only 8 minutes west of the Elante retail hub'
          ]
        },
        {
          name: 'Terraced Garden (Sector 33 — Nearby)',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '10-acre floral terrace famed nationwide for Chandigarh’s dazzling December Chrysanthemum Show',
            'Includes shimmering evening musical fountains and wide family picnic lawns',
            'Refreshing gentle green stroll balancing modern glass retail architecture'
          ]
        },
        {
          name: 'Industrial Area Phase 1 Brewery & Design Belt',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Repurposed brick warehouses now showcase independent art studios, auto boutiques, and craft spaces',
            'Illustrates Chandigarh’s lively shift from light manufacturing into creative hospitality',
            'Smooth wide boulevards keep weekend cruising sleek and easy'
          ]
        },
        {
          name: 'Elante Courtyard & Microbrewery Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Top culinary choices include Mamagoto, Punjab Grill, Chilli’s, and artisan bakeries',
            'Adjacent Industrial Area hosts iconic craft microbreweries buzzing late Friday–Sunday',
            'Vibrant global flavor spanning wood-fired pizza, dim sum, and royal North Indian curries'
          ]
        }
      ]
    },
    {
      city: 'Sector 16 Rose Garden Zone',
      category: 'Nature',
      bestSeason: 'Feb–Mar (Peak Bloom), Oct–Dec',
      recommendedDays: 1,
      lat: 30.7460,
      lng: 76.7819,
      overview: 'Stretching luxuriously across 30 manicured acres inside Chandigarh’s green belt, Zakir Husain Rose Garden is Asia’s largest public rose conservatory cultivating over 1,600 varieties and 50,000 rose bushes alongside rare medicinal trees. Framed by Shanti Kunj and Sector 16’s peaceful civic avenues, it epitomizes the "City Beautiful".',
      thoughts: 'Visit during late February’s joyous annual Festival of Gardens when every terraced flower bed explodes in dazzling color and live folk performances fill the lawns. Pack morning sunglasses and enjoy a slow barefoot lawn break.',
      spots: [
        {
          name: 'Zakir Husain Rose Garden',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Asia’s largest rose garden established in 1967 showcasing 1,600+ distinct rose varieties',
            'Boasts rare green and black-tinted roses, shaded pergolas, and curved botanical paths',
            'Centerpiece venue of Chandigarh’s exuberant annual Rose Festival every February'
          ]
        },
        {
          name: 'Rose Garden Underground Passage & Sector 16 Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Renovated pedestrian underpass connects Rose Garden smoothly straight into Sector 17 Plaza',
            'Sector 16’s quaint inner market supplies florists, fresh fruit stalls, and cozy neighborhood shops',
            'Relaxed walkable modernist arcade layout completely free of chaotic traffic'
          ]
        },
        {
          name: 'Sector 16 Mandir & Shirdi Sai Shrine',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Peaceful neighborhood temple tucked beside shaded boulevards bordering Sector 16 parklands',
            'Known locally for gentle morning chanting and clean serene community upkeep',
            'Easy calm detour steps from main botanical garden paths'
          ]
        },
        {
          name: 'Christ Church / Sector 19 Church (Nearby)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Clean modernist brick church serving central residential sectors with serene Sunday services',
            'Tranquil grassy compound preserves quiet mid-century architectural harmony',
            'Reflects Chandigarh’s harmonious multi-faith civic neighborhood planning'
          ]
        },
        {
          name: 'Cricket Stadium Sector 16 (Historic Venue)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Classic 1962 international stadium where Indian legends trained for generations',
            'Hosted memorable ODIs and historic Test matches before Mohali’s newer arena opened',
            'Iconic green sporting landmark anchoring Chandigarh’s deep athletic passion'
          ]
        },
        {
          name: 'Leisure Valley Linear Park',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Continuous 8 km green lung weaving seamlessly past Rose Garden from Sector 1 to 53',
            'Connects themed botanical stops including Bougainvillea, Hibiscus, and Fitness trails',
            'Beloved morning cycling and running artery shaded brilliantly by towering native trees'
          ]
        },
        {
          name: 'Gandhi Smarak Bhawan (Sector 16)',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Graceful minimalist brick-and-concrete memorial dedicated to Mahatma Gandhi’s teachings',
            'Includes tranquil study library, seminar halls, and shaded contemplative lawns',
            'Serene architectural jewel exemplifying calm civic elegance'
          ]
        },
        {
          name: 'Rose Garden Kiosks & Sector 15–16 Eats',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sip fresh cold sugarcane juice or hot masala chai beside blooming pergola arches',
            'Minutes west lies bustling Sector 15 Patel Market famed for student-budget momos and rolls',
            'Classic blend of peaceful botanical stroll followed by energetic street-food indulgence'
          ]
        }
      ]
    },
    {
      city: 'Sector 10 Museum District',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 30.7489,
      lng: 76.7875,
      overview: 'Planned by Le Corbusier as Chandigarh’s refined cultural and academic campus, Sector 10 pairs iconic red-brick museums housing priceless ancient Gandhara sculptures with sweeping tree-shaded lawns, modernist art galleries, and tranquil college avenues. It offers North India’s calmest, sharpest window into Himalayan sculpture and modernist architecture.',
      thoughts: 'Dedicate a quiet morning inside the Government Museum (closed Mondays) to admire 2,000-year-old Gandhara Buddhas and Kangra Pahari miniature paintings under skylit galleries. Follow immediately with a coffee walk across Sector 10’s stylish inner market.',
      spots: [
        {
          name: 'Government Museum & Art Gallery',
          type: 'Face of the City',
          entryFeeInr: 10,
          avgDurationHrs: 2.5,
          points: [
            'Iconic Le Corbusier-designed red-brick museum housing one of India’s finest Gandhara collections',
            'Showcases priceless Greco-Buddhist stone sculptures, Pahari miniatures, and modern art',
            'Serene airy skylit galleries remain wonderfully calm and uncrowded year-round'
          ]
        },
        {
          name: 'Le Corbusier Centre (Sector 19 — Nearby)',
          type: 'Museum & Culture',
          entryFeeInr: 10,
          avgDurationHrs: 1.5,
          points: [
            'Former architectural office where Le Corbusier and Pierre Jeanneret sketched Chandigarh',
            'Displays original hand-drawn city blueprints, scale models, furniture, and archival letters',
            'Essential pilgrimage stop for every architecture and urban-design enthusiast'
          ]
        },
        {
          name: 'Natural History Museum & Child Art Gallery',
          type: 'Museum & Culture',
          entryFeeInr: 10,
          avgDurationHrs: 1.5,
          points: [
            'Positioned seamlessly beside the main art museum across lush connected courtyard lawns',
            'Exhibits dramatic Shivalik prehistoric dinosaur fossils and geological evolutionary eras',
            'Interactive displays delight curious younger travellers and families effortlessly'
          ]
        },
        {
          name: 'Sector 10 Market (Coal Depot) & Boutiques',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Hip restored neighborhood market known locally as one of Chandigarh’s chicest cafés strips',
            'Combines curated fashion boutiques, artisan chocolatiers, bakeries, and book corners',
            'Relaxed outdoor seating framed neatly by lush overhanging gulmohar trees'
          ]
        },
        {
          name: 'Sector 10 Shiva / Durga Community Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Clean serene neighborhood shrine serving residents and nearby college campus students',
            'Quiet shaded courtyard offers calm prayer pause along tree-lined sector lanes',
            'Reflects understated architectural modesty blending harmoniously with green surrounds'
          ]
        },
        {
          name: 'Gurudwara Panjabi Heritage / Sector 15–11 Shrines',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Revered calm community gurudwara near Panjab University welcoming students and visitors',
            'Provides soothing kirtan, clean sunlit marble floors, and selfless daily langar',
            'Moments away via cycling tracks connecting Sector 10 cleanly toward Sector 11'
          ]
        },
        {
          name: 'Leisure Valley & Rose Belt Overlook',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Manicured lawn corridor facing directly across Jan Marg into Zakir Husain Rose Garden',
            'Framed by architectural concrete sculptures and seasonal flowering cassia trees',
            'Inviting calm picnic pause midway through an art-filled museum day'
          ]
        },
        {
          name: 'Brooklyn Central & Nik Baker’s Sector 10',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Stylish sunlit cafés serve gourmet sourdough toast, pancakes, burgers, and artisan pastries',
            'Favorite brunch hangouts for Chandigarh’s creative artists, designers, and students',
            'Calm cosmopolitan atmosphere worlds away from noisy commercial malls'
          ]
        }
      ]
    },
    {
      city: 'Sector 35 Food & Hotel Belt',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 30.7229,
      lng: 76.7611,
      overview: 'Famous across the entire Tricity as Chandigarh’s premier culinary and hospitality avenue, Sector 35 blends leafy mid-century residential blocks with hundreds of restaurants, iconic tandoori dhabas, boutique hotels, and chic dessert parlors. From butter-rich Punjabi staples to global wood-fired bistros, its energetic evening markets capture the city’s jovial appetite.',
      thoughts: 'Come hungry after 6:30 PM when Sector 35 Inner Markets explode with neon glow, steaming tandoor smoke, and bustling outdoor diners. Pair savory snacks in 35-B with a late-night gelato walk under leafy sector avenues.',
      spots: [
        {
          name: 'Sector 35-B & 35-C Culinary Boulevard',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Chandigarh’s most iconic dining destination packing 100+ eateries within compact walkable blocks',
            'Spans legendary Punjabi dhabas, Korean cafés, rooftop lounges, and classic South Indian joints',
            'Stays vividly energetic well past 11 PM with families, students, and weekend tourists'
          ]
        },
        {
          name: 'Sector 35 Shopping Arcades & Boutique Row',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Clean modernist corridors line fashion boutiques, sports stores, salons, and optical flagships',
            'Easy walkable layout connects smoothly toward adjacent Sector 34 Furniture Market',
            'Combines everyday modern convenience with relaxed neighborhood scale'
          ]
        },
        {
          name: 'Sanatan Dharma / Shiva Temple (Sector 35)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Peaceful central marble shrine tucked inside Sector 35’s leafy residential inner blocks',
            'Well-attended daily evening arati radiates gentle devotional warmth across families',
            'Tranquil serene counterpoint steps behind busy culinary streets'
          ]
        },
        {
          name: 'Gurudwara Sri Guru Tegh Bahadur (Sector 34 — Adjacent)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Major landmark Sikh shrine directly across the dividing boulevard in neighboring Sector 34',
            'Expansive marble prayer hall hosts soothing kirtan, weddings, and warm daily langar',
            'Illuminates gracefully every evening welcoming travellers across southern sectors'
          ]
        },
        {
          name: 'Sector 35 Central Park & Fitness Track',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Lush well-maintained green park anchoring the quiet interior of Sector 35',
            'Lined by shaded walking tracks, outdoor gym stations, and seasonal marigold beds',
            'Ideal sunrise walk before exploring nearby urban dining hubs'
          ]
        },
        {
          name: 'Sector 34 Library & Cultural Plaza (Adjacent)',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'State Central Library anchors one of Chandigarh’s liveliest intellectual coaching districts',
            'Regularly surrounded by open-air craft fairs, food festivals, and student book stalls',
            'Captures the bright youthful energy defining modern Chandigarh'
          ]
        },
        {
          name: 'Topiary Park (Sector 35)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Whimsical themed neighborhood park filled with sculpted leafy animal topiaries',
            'Shaded curved trails delight visiting children and peaceful morning strollers',
            'Quiet green gem hiding right between busy Sector 35 hotels'
          ]
        },
        {
          name: 'Swagath, Sindhi Sweets & Nik Baker’s',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Legendary Swagath serves celebrated coastal Mangalorean seafood and North Indian curries',
            'Gobind Sweets & Sindhi Sweets shine for hot paneer pakoras, tikki, and gulab jamun',
            'Finish late evenings with creamy fresh waffles and artisanal cakes at Nik Baker’s'
          ]
        }
      ]
    },
    {
      city: 'Manimajra',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 30.7155,
      lng: 76.8427,
      overview: 'Predating Le Corbusier’s planned Chandigarh by over 350 years, historic Manimajra preserves an evocative pre-modern medieval town right on Chandigarh’s eastern edge bordering Panchkula. Anchored by its atmospheric 17th-century sandstone fort, bustling traditional bazaars, and modern IT Park enclave, it reveals Chandigarh’s deep living ancestral roots.',
      thoughts: 'Wander through Manimajra’s narrow historic fort gates early morning for unhurried architectural glimpses of weathered Rajput domes before visiting nearby Mansa Devi shrine and evening dinner at IT Park cafés.',
      spots: [
        {
          name: 'Manimajra Fort (Qila Manimajra)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic 1656 brick-and-stone fortress constructed by ruler Gareeb Das during Mughal times',
            'Preserves towering arched gateways, thick defensive walls, and traditional heritage courtyards',
            'Rare tangible window into the medieval settlement preceding Chandigarh’s 1950s creation'
          ]
        },
        {
          name: 'Thakurdwara / Ancient Shiv Mandir (Old Town)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Centuries-old heritage shrines tucked deep inside winding pedestrian Manimajra lanes',
            'Reflect timeless Pahadi-Punjabi fresco traditions predating modern sector architecture',
            'Lively ringing bells and festive lamps preserve heartfelt ancestral village faith'
          ]
        },
        {
          name: 'Gurudwara Sri Manji Sahib / Shish Mahal Enclave',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Respected local Sikh shrine uniting Manimajra’s diverse historic residential community',
            'Welcomes travellers warmly with peaceful kirtan and hospitable daily langar',
            'Offers calm clean marble sanctuary just steps from busy heritage markets'
          ]
        },
        {
          name: 'DLF City Centre Mall (IT Park) & Gobindpura Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Sleek DLF City Centre Mall in neighboring IT Park offers cinema, global labels, and dining',
            'Historic Manimajra Motor & Main Bazaar buzz with auto-parts, fabrics, and everyday essentials',
            'Dramatic contrast uniting sleek IT glass towers beside 17th-century bazaar streets'
          ]
        },
        {
          name: 'Chandigarh IT Park (Rajiv Gandhi Tech Park)',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Lush green modern glass campus nestled cleanly along the base of the Shivalik foothills',
            'Showcases Chandigarh’s sustainable low-density technology architecture and serene parks',
            'Surrounded neatly by upscale hospitality hotels and leafy walking paths'
          ]
        },
        {
          name: 'Sukhna Choe & Foothill Green Belt',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Green seasonal stream buffer separating Manimajra’s heritage lanes from modern sectors',
            'Crisp winter mornings grant clear silhouettes of rising Morni and Shivalik ridges',
            'Popular quiet cycling corridor linking east Chandigarh directly to Panchkula'
          ]
        },
        {
          name: 'Modern Housing Complex (MHC) Parks',
          type: 'Lake/Park',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Well-maintained residential lawns shaded generously by mature mango and neem trees',
            'Cheerful neighborhood walking paths busy at dawn and sunset with local families',
            'Buffers quiet residential pockets cleanly away from main Panchkula highway traffic'
          ]
        },
        {
          name: 'Old Manimajra Sweets & Highway Dhabas',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Traditional old-town halwais serve crisp hot samosas, paneer pakoras, and milky jalebis',
            'Evening snack carts dish out comforting Punjabi chole kulche and spiced kulhad chai',
            'Delivers authentic old-school local flavor at wonderfully modest prices'
          ]
        }
      ]
    }
  ]
};

module.exports = { REGIONS };
