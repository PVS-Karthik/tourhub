/**
 * TourHub Atlas — South & Island India Encyclopedia
 * 8 regions × 10 destinations = 80 real destinations × 8 spots = 640 curated attractions.
 */

const REGIONS = {
  'Andhra Pradesh': [
    {
      city: 'Visakhapatnam',
      category: 'Beach',
      bestSeason: 'Oct–Mar',
      recommendedDays: 3,
      lat: 17.6868,
      lng: 83.2185,
      overview: 'Visakhapatnam, popularly known as Vizag, is Andhra Pradesh’s largest city and a major Bay of Bengal port nestled between the Eastern Ghats and golden shoreline. It is home to the Eastern Naval Command, India’s oldest shipyard, ancient Buddhist sites, and sweeping coastal hills.',
      thoughts: 'Drive the Beach Road from RK Beach to Bheemunipatnam at sunrise for empty sands and crisp ocean air. Pair a morning at Kailasagiri with an evening plate of bamboo chicken near Rushikonda.',
      spots: [
        {
          name: 'Ramakrishna Beach (RK Beach)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Vizag’s signature waterfront promenade stretching along the Bay of Bengal in the heart of the city.',
            'Lined with parks, a Kali temple, memorial statues, and evening street snacks including muri mixture.',
            'Strong currents make it best for sunrise walks, photography, and people-watching rather than swimming.'
          ]
        },
        {
          name: 'INS Kursura Submarine Museum',
          type: 'Museum & Culture',
          entryFeeInr: 40,
          avgDurationHrs: 1.5,
          points: [
            'A real Soviet-built Kalvari-class diesel-electric submarine retired from the Indian Navy and preserved on RK Beach.',
            'Walk through narrow torpedo compartments, sonar rooms, and crew quarters with ex-naval personnel as guides.',
            'One of only a handful of submarine museums in Asia, paired across the road with the TU-142 Aircraft Museum.'
          ]
        },
        {
          name: 'Simhachalam Varaha Lakshmi Narasimha Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Celebrated 11th-century Kalinga-Dravidian hilltop temple dedicated to Vishnu’s Varaha-Narasimha incarnation.',
            'The deity stays covered in fragrant sandalwood paste year-round except on Akshaya Tritiya for Nijaroopa Darshan.',
            'Features a richly carved 16-pillar Kalyana Mandapam and sweeping views over the surrounding wooded hills.'
          ]
        },
        {
          name: 'Kailasagiri Hilltop Park',
          type: 'Nature & Viewpoint',
          entryFeeInr: 100,
          avgDurationHrs: 2,
          points: [
            'Landscaped 380-acre hill park accessible via scenic ropeway or winding ghat road above the coastline.',
            'Crowned by a 40-foot monolithic Shiva-Parvati statue and a circular panoramic toy train loop.',
            'Offers wide views of the curved coastline, port cranes, and city lights descending into the sea.'
          ]
        },
        {
          name: 'Rushikonda Beach',
          type: 'Beach & Lake',
          entryFeeInr: 20,
          avgDurationHrs: 2.5,
          points: [
            'Golden-sand crescent beach ringed by low green hills about 15 km north of central Vizag.',
            'Awarded Blue Flag certification for cleanliness, safety infrastructure, and water quality management.',
            'Popular hub for swimming, kayaking, jet-skiing, and beginner surfing lessons with certified instructors.'
          ]
        },
        {
          name: 'CMR Central Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Visakhapatnam’s flagship shopping destination on Maddilapalem junction across five bustling floors.',
            'Houses national apparel brands, electronics, a multiplex cinema, bowling zone, and family food court.',
            'Convenient air-conditioned break between midday temple visits and evening beach road strolls.'
          ]
        },
        {
          name: 'Thotlakonda Buddhist Complex',
          type: 'Heritage & Fort',
          entryFeeInr: 15,
          avgDurationHrs: 1.5,
          points: [
            'Excavated Theravada Buddhist monastery complex dating from the 2nd century BCE to 2nd century CE.',
            'Includes stone stupas, votive chaityas, refectory ruins, and rock-cut water cisterns perched on a sea-facing hill.',
            'Discovered during an aerial naval survey and treasured for its quiet breeze and sweeping coastal horizon.'
          ]
        },
        {
          name: 'Jagadamba Centre & Poorna Market',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic commercial crossroads and traditional market known for fresh spices, brassware, and textiles.',
            'Surrounding lanes serve classic Andhra meals, punugulu, filter coffee, and coastal seafood snacks.',
            'Gives a candid look at everyday Vizag commerce beyond the manicured beachfront boulevard.'
          ]
        }
      ]
    },
    {
      city: 'Tirupati',
      category: 'Spiritual',
      bestSeason: 'Sep–Mar',
      recommendedDays: 2,
      lat: 13.6288,
      lng: 79.4192,
      overview: 'Tirupati sits at the foot of the sacred seven-peaked Seshachalam Hills in southern Andhra Pradesh and serves as the gateway to Tirumala. Its ancient Sri Venkateswara Temple is among the world’s most visited and revered pilgrimage shrines.',
      thoughts: 'Always pre-book Special Entry Darshan online weeks in advance and follow traditional dress code strictly. Climb or drive up the lush Alipiri–Tirumala ghat road early morning to beat heat and highway queues.',
      spots: [
        {
          name: 'Sri Venkateswara Swamy Temple, Tirumala',
          type: 'Face of the City',
          entryFeeInr: 300,
          avgDurationHrs: 4,
          points: [
            'Revered Dravidian hill shrine perched at 853 metres in the Seshachalam range dedicated to Lord Venkateswara.',
            'Renowned for its gilded Ananda Nilayam vimana, centuries-old Chola and Vijayanagara inscriptions, and grand rituals.',
            'Famed worldwide for the GI-tagged Tirupati Laddu prasadam distributed to millions of devotees annually.'
          ]
        },
        {
          name: 'Sri Padmavathi Ammavari Temple, Tiruchanur',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sacred shrine dedicated to Goddess Padmavathi, consort of Lord Venkateswara, located 5 km from Tirupati.',
            'Pilgrims traditionally offer prayers here to complete the Tirumala pilgrimage cycle.',
            'Features a wide stone temple tank (Padma Sarovaram) and vibrant morning supravatam rituals.'
          ]
        },
        {
          name: 'Sri Govindaraja Swamy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'One of the oldest and largest temples in Tirupati town, consecrated in 1130 CE with contributions by Ramanujacharya.',
            'Its seven-tiered eastern gopuram dominates the city skyline with intricate stucco sculptures of Vishnu’s incarnations.',
            'Hosts the lively Annual Brahmotsavam chariot procession through the surrounding historic streets.'
          ]
        },
        {
          name: 'Silathoranam (Natural Rock Arch)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Rare geological rock arch near the Tirumala temple estimated to be over 2.5 billion years old.',
            'One of only a few natural quartzite arches of its kind known globally, measuring 8 metres wide and 3 metres high.',
            'Surrounded by landscaped gardens and quiet hilltop walking paths away from the main queue complex.'
          ]
        },
        {
          name: 'Chandragiri Fort & Palace',
          type: 'Heritage & Fort',
          entryFeeInr: 25,
          avgDurationHrs: 2,
          points: [
            '11th-century fort that served as the final capital of the Vijayanagara Empire in the late 16th century.',
            'Contains the graceful Indo-Saracenic Raja Mahal and Rani Mahal built without timber using lime-mortar arches.',
            'Historians note the 1639 land grant for Fort St. George (modern Chennai) was signed inside this very complex.'
          ]
        },
        {
          name: 'Kapila Theertham Waterfall & Temple',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'The only prominent Shiva shrine in Tirupati, dramatically tucked beside a seasonal mountain waterfall.',
            'Water cascades directly from the Tirumala cliffs into the sacred stone tank during monsoon and post-monsoon months.',
            'Set against sheer red-brown escarpments at the base of the Alipiri footpath.'
          ]
        },
        {
          name: 'South India Shopping Mall & Bazaar Street',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Major multi-floor retail hub on Tilak Road popular for Kanchipuram and Dharmavaram silk sarees and festive wear.',
            'Flanked by traditional shops selling brass oil lamps, temple prints, sandalwood, and wooden Tirumala dolls.',
            'A practical stop for pilgrimage souvenirs and authentic Andhra textiles before departing town.'
          ]
        },
        {
          name: 'Sri Venkateswara Museum, Tirumala',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'TTD-maintained museum showcasing ancient temple bronzes, copper-plate inscriptions, and archival photographs.',
            'Displays traditional musical instruments, ritual vessels, and scale models illustrating temple architecture.',
            'Provides quiet historical context for the evolution of South Indian temple patronage across two millennia.'
          ]
        }
      ]
    },
    {
      city: 'Vijayawada',
      category: 'City',
      bestSeason: 'Oct–Feb',
      recommendedDays: 2,
      lat: 16.5062,
      lng: 80.6480,
      overview: 'Vijayawada is a bustling commercial and cultural crossroads on the banks of the Krishna River framed by rugged Indrakeeladri hills. Known historically as Bezawada, it bridges Andhra’s coastal delta, Buddhist antiquity, and modern transit corridors.',
      thoughts: 'Summers regularly cross 42°C here, so stick to morning cave visits and sunset bridge walks along the Krishna barrage. Don’t leave without trying crisp pesarattu and fiery Andhra veg meals near Governorpet.',
      spots: [
        {
          name: 'Prakasam Barrage',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Iconic 1,223-metre-long road bridge and irrigation barrage spanning the Krishna River since 1957.',
            'Illuminated arches reflect dramatically in the wide river reservoir after dusk, anchoring city evenings.',
            'Connects Krishna and Guntur districts while feeding the fertile delta canal network.'
          ]
        },
        {
          name: 'Kanaka Durga Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Foremost Shakti temple perched atop Indrakeeladri Hill overlooking the curving Krishna River below.',
            'Dedicated to Goddess Durga as Mahishasura Mardini, celebrated across Telugu regions during the ten-day Dasara festival.',
            'Accessible via road, steps, or elevator, with golden-clad vimana gleaming above the riverfront.'
          ]
        },
        {
          name: 'Undavalli Caves',
          type: 'Heritage & Fort',
          entryFeeInr: 25,
          avgDurationHrs: 1.5,
          points: [
            'Four-storey rock-cut sandstone cave complex carved into a hillside during the 4th–5th centuries CE.',
            'Houses a monumental five-metre monolithic sculpture of reclining Vishnu (Anantapadmanabha) on the second level.',
            'Reflects early Vishnukundina patronage blending Buddhist vihara layouts with classical Hindu iconography.'
          ]
        },
        {
          name: 'Mangalagiri Panakala Narasimha Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Unique hill temple where priests pour jaggery water (panakam) into the deity’s open mouth, half of which gurgles back.',
            'Famous for having one of South India’s tallest eleven-storey gopurams at the lower Lakshmi Narasimha shrine.',
            'Nearby Mangalagiri town is renowned nationwide for crisp handloom cotton sarees with Nizam borders.'
          ]
        },
        {
          name: 'Bhavani Island',
          type: 'Nature & Viewpoint',
          entryFeeInr: 100,
          avgDurationHrs: 2.5,
          points: [
            'One of India’s largest river islands spanning 133 acres inside the Krishna River upstream of Prakasam Barrage.',
            'Reached by short motorboat rides offering shaded cycling paths, botanical gardens, and riverfront lawns.',
            'A breezy family escape with kayaking, rope courses, and sunset viewpoints facing the temple hill.'
          ]
        },
        {
          name: 'PVP Square Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Premier air-conditioned shopping mall on MG Road with fashion flagships, hypermarket, and multi-screen cinema.',
            'Features a lively rooftop food zone and gaming arcade popular with students and families.',
            'Central base close to cafés, sweet shops, and bookshops along Bandar Road.'
          ]
        },
        {
          name: 'Victoria Jubilee Museum (Bapu Museum)',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 1,
          points: [
            'Indo-Saracenic red-brick museum founded in 1887 and refreshed with modern digital archaeology exhibits.',
            'Displays Amaravati limestone sculptures, ancient coins, Stone Age tools, and coastal Andhra bronzes.',
            'Offers a calm, well-lit introduction to the region’s Satavahana and Buddhist heritage.'
          ]
        },
        {
          name: 'Kondapalli Fort & Toy Village',
          type: 'Food & Bazaar',
          entryFeeInr: 20,
          avgDurationHrs: 2.5,
          points: [
            '14th-century hill citadel featuring three successive stone gateways, granaries, and royal darbar ruins.',
            'The village below is famous for GI-tagged Kondapalli Bommalu carved from lightweight Tella Poniki wood.',
            'Visitors can watch artisan families hand-paint mythological figures and buy directly from workshops.'
          ]
        }
      ]
    },
    {
      city: 'Araku Valley',
      category: 'Hill Station',
      bestSeason: 'Sep–Mar',
      recommendedDays: 2,
      lat: 18.3273,
      lng: 82.8775,
      overview: 'Araku Valley is a misty Eastern Ghats plateau nestled at 910 metres above sea level near the Odisha border. Celebrated for organic shade-grown Arabica coffee, indigenous tribal traditions, and dramatic limestone caves, it is Andhra’s favorite mountain retreat.',
      thoughts: 'Take the Vistadome glass-roof train from Vizag through 58 tunnels and soaring viaducts—it is half the magic. Stop at roadside stalls for freshly roasted bamboo chicken and single-estate tribal coffee.',
      spots: [
        {
          name: 'Borra Caves',
          type: 'Face of the City',
          entryFeeInr: 80,
          avgDurationHrs: 2,
          points: [
            'Million-year-old karstic limestone caves descending up to 80 metres, among the deepest in India.',
            'Sculpted by the Gosthani River into towering stalactites and stalagmites lit in theatrical hues.',
            'Contains natural Shiva lingam formations revered by local tribes and steps framed by lush Ananthagiri forests.'
          ]
        },
        {
          name: 'Araku Tribal Museum',
          type: 'Museum & Culture',
          entryFeeInr: 40,
          avgDurationHrs: 1.5,
          points: [
            'Thoughtfully curated museum showcasing clay dioramas, tools, jewelry, and dwellings of 19 Eastern Ghats tribes.',
            'Highlights the celebrated Dhimsa folk dance tradition alongside shifting cultivation practices and herbal lore.',
            'Features a craft courtyard selling authentic handmade bamboo goods, beeswax honey, and handwoven textiles.'
          ]
        },
        {
          name: 'Padmapuram Botanical Gardens',
          type: 'Nature & Viewpoint',
          entryFeeInr: 40,
          avgDurationHrs: 1.5,
          points: [
            '26-acre heritage garden originally planted in 1942 to supply fresh vegetables to World War II soldiers.',
            'Features towering silver oak trees, rare orchids, rose beds, and elevated treetop wooden cottages.',
            'A miniature toy train winds slowly through shaded pathways ideal for families and relaxed walks.'
          ]
        },
        {
          name: 'Coffee Museum & Plantation Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Chronicles how Araku’s organic Arabica beans grew into an internationally acclaimed cooperative brand.',
            'Walk through roasting demonstrations and taste freshly brewed espresso, pour-overs, and artisanal dark chocolates.',
            'Pick up vacuum-packed tribal coffee beans, pepper, and forest honey directly from growers.'
          ]
        },
        {
          name: 'Chaparai Water Cascade',
          type: 'Nature & Viewpoint',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Broad, smooth granite sheet-rock stream surrounded by dense woodland about 15 km from Araku town.',
            'Safe shallow flows draw picnickers and photographers especially during post-monsoon greenery.',
            'Roadside stalls nearby grill marinated bamboo chicken right over wood embers.'
          ]
        },
        {
          name: 'Galikonda Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Highest viewpoint along the Vizag–Araku highway at roughly 1,300 metres above sea level.',
            'Provides sweeping views of layered Eastern Ghats ridges, terraced coffee estates, and drifting cloud banks.',
            'Best visited early morning before valley mist lifts for dramatic golden light.'
          ]
        },
        {
          name: 'Sri Modakondamma Temple, Paderu',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered tribal goddess shrine set amid emerald hills on the Paderu–Araku circuit.',
            'Draws thousands of devotees from Andhra and Odisha during its vibrant annual May jatra festival.',
            'Offers a deeply rooted look at regional hill spirituality and community traditions.'
          ]
        },
        {
          name: 'Araku Weekly Shandy & GCC Girijan Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Traditional Friday tribal market and Girijan Cooperative emporium serving as the valley’s primary shopping hub.',
            'Sells organic turmeric, wild honey, tamarind, jackfruit, bamboo baskets, and hand-loomed cotton shawls.',
            'No concrete malls exist in the valley—this vibrant cooperative bazaar is the authentic place to shop.'
          ]
        }
      ]
    },
    {
      city: 'Amaravati',
      category: 'Heritage',
      bestSeason: 'Oct–Feb',
      recommendedDays: 1,
      lat: 16.5729,
      lng: 80.3575,
      overview: 'Amaravati on the southern bank of the Krishna River was once the illustrious capital of the Satavahana dynasty and a global beacon of Buddhist learning. Today it blends sacred Hindu pilgrimage with monumental stupa archaeology and riverside calm.',
      thoughts: 'Visit right after Vijayawada—it is only a scenic 40-minute drive along the river. Pair the calm Archaeological Museum with sunset prayers at the Amareshwara Temple ghats.',
      spots: [
        {
          name: 'Amaravati Mahachaitya (Great Stupa)',
          type: 'Face of the City',
          entryFeeInr: 25,
          avgDurationHrs: 1.5,
          points: [
            'Site of an extraordinary Buddhist stupa begun in the 3rd century BCE under Emperor Ashoka and enlarged by the Satavahanas.',
            'Once clad in intricately carved greenish-white limestone slabs depicting Jataka tales and Buddha’s life.',
            'The manicured ASI ruins include circular drum foundations, votive stupas, and tranquil meditation lawns.'
          ]
        },
        {
          name: 'Amareshwara Swamy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'One of the five revered Pancharama Kshetras dedicated to Lord Shiva in Andhra Pradesh.',
            'Houses a towering 15-foot white marble Shiva lingam spanning two floors of the historic sanctum.',
            'Situated along broad stone ghats descending directly to the calm waters of the Krishna River.'
          ]
        },
        {
          name: 'Dhyana Buddha Statue',
          type: 'Spiritual & Shrine',
          entryFeeInr: 20,
          avgDurationHrs: 1,
          points: [
            'Towering 125-foot white statue of Gautama Buddha seated in meditative Dhyana mudra on a lotus pedestal.',
            'The circular base houses a three-storey museum with replica reliefs from the original Amaravati marbles.',
            'Surrounded by landscaped riverfront gardens representing the four noble truths.'
          ]
        },
        {
          name: 'Archaeological Museum, Amaravati',
          type: 'Museum & Culture',
          entryFeeInr: 10,
          avgDurationHrs: 1,
          points: [
            'Compact ASI museum preserving original 2,000-year-old Amaravati School limestone sculptures and medallions.',
            'Highlights lotus roundels, Brahmi inscriptions, and relic caskets excavated from the adjacent Mahachaitya.',
            'Essential stop to visualize how the stupa’s carved railings once rivaled Sanchi and Bharhut.'
          ]
        },
        {
          name: 'Dharanikota Fort Ruins',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Ancient Satavahana river-port capital site adjacent to Amaravati village with earthen ramparts visible today.',
            'Archaeological digs uncovered Roman trade coins, northern black polished ware, and riverside wharf traces.',
            'Quiet countryside views underline the strategic importance of the Krishna waterway in antiquity.'
          ]
        },
        {
          name: 'Krishna Riverfront Ghats & Boating Point',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Wide masonry steps leading to the gently flowing Krishna where pilgrims take morning ritual dips.',
            'Local country boats and evening breeze create a serene contrast to busy Vijayawada downstream.',
            'Especially atmospheric during Kartika Masam when thousands of floating oil lamps glow along the bank.'
          ]
        },
        {
          name: 'Vaikuntapuram Venkateswara Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Calm hilltop shrine nearby dedicated to Lord Venkateswara, surrounded by mango groves and river views.',
            'Appreciated by locals for peaceful darshan without heavy weekend queues.',
            'Features crisp modern Dravidian masonry echoing classic Andhra temple proportions.'
          ]
        },
        {
          name: 'Amaravati Temple Street & Craft Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Traditional pedestrian market linking the Amareshwara Temple to the Dhyana Buddha precinct.',
            'Offers brass lamps, Buddhist stone replicas, handloom sarees, and fresh Guntur-style spice blends.',
            'Local eateries serve steaming idlis, mirchi bajji, and Andhra meals on banana leaves.'
          ]
        }
      ]
    },
    {
      city: 'Gandikota',
      category: 'Adventure',
      bestSeason: 'Oct–Feb',
      recommendedDays: 2,
      lat: 14.8156,
      lng: 78.2856,
      overview: 'Gandikota is a dramatic red-sandstone citadel overlooking a sweeping gorge carved by the Penna River in Kadapa district, widely nicknamed the Grand Canyon of India. Its rugged ramparts blend Vijayanagara fortifications with Indo-Islamic domes and stark desert plateaus.',
      thoughts: 'Climb the rocky ledge behind the granary 30 minutes before sunrise—the morning glow inside the gorge is unforgettable. Stay in basic homestays or riverside tents, and carry snacks and headlamps because street lighting is minimal.',
      spots: [
        {
          name: 'Gandikota Penna Gorge Viewpoint',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Sheer 300-foot red quartzite canyon where the emerald Penna River bends sharply through jagged boulder cliffs.',
            'Famous for unspoilt sunrise and sunset panoramas across the dry Rayalaseema plateau.',
            'No railings exist on the natural boulders, so tread carefully in windy conditions or low light.'
          ]
        },
        {
          name: 'Madhavaraya Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            '16th-century Vijayanagara temple built with pink granite pillars depicting musicians, yalis, and mythological reliefs.',
            'Though no active worship occurs inside the historic monument, its gopuram frames classic fort photographs.',
            'Sits gracefully inside the fortified enclosure along the walk toward the canyon edge.'
          ]
        },
        {
          name: 'Ranganatha Swamy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Older 15th-century stone temple standing opposite the Madhavaraya complex inside the citadel walls.',
            'Celebrated for delicate geometric ceiling carvings and sturdy Dravidian pillared mandapams.',
            'Evokes the prosperity of Pemmasani rulers who expanded Gandikota’s defenses.'
          ]
        },
        {
          name: 'Jama Masjid & Granary (Dhanyagara)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Striking Qutb Shahi mosque featuring symmetrical twin minarets, carved arches, and a wide ablution pond.',
            'Right beside it rises the massive vaulted granite granary used to store siege rations during wartime.',
            'Together with nearby temples, they illustrate the fort’s layered Hindu and Sultanate history.'
          ]
        },
        {
          name: 'Gandikota Fort Ramparts & Jail',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Over five kilometres of massive red granite perimeter walls punctuated by bastions and narrow sentry gates.',
            'Includes the stone-roofed Rayala Cheruvu tank, powder magazine, and old prison quarters.',
            'Walking the sunlit battlements reveals how impossible the fortress was to breach from the river side.'
          ]
        },
        {
          name: 'Belum Caves (Day Excursion)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 65,
          avgDurationHrs: 2,
          points: [
            'India’s second-largest cave system accessible to tourists, stretching 3.2 km underground about 60 km from Gandikota.',
            'Well-lit passages wind through subterranean chambers like Patalaganga and the Meditation Hall.',
            'Pairs seamlessly with Gandikota as an unforgettable weekend geological circuit.'
          ]
        },
        {
          name: 'Mylavaram Dam Backwaters',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Expansive calm reservoir built across the Penna River upstream from the canyon, flanked by low barren ridges.',
            'Popular spot for quiet evening breezes, birdwatching, and golden reflections.',
            'Offers occasional seasonal kayaking and boating operated by state tourism staff.'
          ]
        },
        {
          name: 'Gandikota Village Bazaar & Rayalaseema Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Small rural village lane serving as the supply hub for hikers and campers visiting the fort.',
            'Offers Rayalaseema snacks, ragi sangati meals, terracotta keepsakes, and basic trekking supplies.',
            'Nearby Jammalamadugu town provides larger textile shops and traditional sweet marts.'
          ]
        }
      ]
    },
    {
      city: 'Lepakshi',
      category: 'Heritage',
      bestSeason: 'Oct–Feb',
      recommendedDays: 1,
      lat: 13.8041,
      lng: 77.6094,
      overview: 'Lepakshi is a serene village in Sri Sathya Sai district famed for the pinnacle of 16th-century Vijayanagara temple art and fresco painting. Located just 120 km north of Bengaluru, it packs monumental sculpture, mythology, and handloom heritage into a compact day trip.',
      thoughts: 'Arrive right at 6:00 AM opening to inspect the mural ceilings and hanging pillar before tour buses pull in. Grab local millet snacks near the Nandi statue and check out authentic Hindupur cotton sarees in town.',
      spots: [
        {
          name: 'Veerabhadra Swamy Temple',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Masterpiece 1530s Vijayanagara temple built by governors Virupanna and Veeranna on a low granite outcrop.',
            'Renowned for Asia’s largest surviving Vijayanagara-era mural ceilings painted with natural vegetable pigments.',
            'Includes the celebrated unfinished Kalyana Mandapam and soaring monolithic sculptures carved in situ.'
          ]
        },
        {
          name: 'Lepakshi Monolithic Nandi',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Colossal granite bull measuring 8.2 metres long and 4.5 metres high, carved from a single boulder.',
            'Strategically angled to gaze directly toward the monumental Nagalinga coil inside the main temple.',
            'One of India’s largest monolithic Nandi statues, surrounded by clean park lawns and photo paths.'
          ]
        },
        {
          name: 'The Hanging Pillar (Aakasha Stambha)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'One of 70 carved granite pillars inside the dance hall whose base hovers slightly clear of the stone floor.',
            'Visitors traditionally pass a thin cloth or paper beneath its base to test the celebrated engineering curiosity.',
            'Legends tell of a British engineer who shifted it slightly while probing its secret load distribution.'
          ]
        },
        {
          name: 'Monolithic Nagalinga Shrine',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Dramatic granite Shiva lingam shielded by the towering seven-hooded canopy of a coiled serpent.',
            'According to temple lore, sculptors completed it during their lunch break while waiting for meals to be served.',
            'Forms an unforgettable open-air architectural composition set against bright Rayalaseema skies.'
          ]
        },
        {
          name: 'Jatayu Theme Park (Haritha Viewpoint)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 20,
          avgDurationHrs: 1,
          points: [
            'Sculpted hilltop garden honoring the mythical eagle Jatayu, tied to the folklore behind Lepakshi’s name ("Le Pakshi" — Rise, Bird).',
            'Features a large modern statue overlooking rocky boulders, scrubland, and agricultural fields.',
            'Provides shaded benches and breezy sunset views across the southern Andhra borderlands.'
          ]
        },
        {
          name: 'Kalyana Mandapam & Footprint of Sita',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Open-air pillared wedding pavilion with exquisitely chiseled life-size reliefs of Shiva, Parvati, and musicians.',
            'Adjacent rock ledge holds a damp natural impression revered locally as Goddess Sita’s footprint.',
            'Displays how Vijayanagara masons worked seamlessly with raw natural granite outcrops.'
          ]
        },
        {
          name: 'Lepakshi Handicrafts Emporium & Village Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Authentic village craft market lending its name to Andhra Pradesh’s famous state handicrafts brand.',
            'Showcases traditional kalamkari wall hangings, Etikoppaka lacquerware, stone figurines, and block prints.',
            'Direct interaction with artisans offers meaningful souvenirs far better than highway stalls.'
          ]
        },
        {
          name: 'Penukonda Fort (Nearby Heritage Excursion)',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Historic hill fortress 35 km north that served as the secondary Vijayanagara capital under Krishnadevaraya.',
            'Houses Gagan Mahal summer palace, Babayya Dargah, and watchtowers overlooking endless boulder plains.',
            'Adds rich regional depth for travelers driving the full Bengaluru–Lepakshi–Anantapur corridor.'
          ]
        }
      ]
    },
    {
      city: 'Srisailam',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 16.0736,
      lng: 78.8685,
      overview: 'Srisailam sits deep inside the forested Nallamala Hills beside a breathtaking horseshoe gorge of the Krishna River. It is uniquely home to both a sacred Jyotirlinga and a revered Shakti Peetha within the same hilltop temple complex.',
      thoughts: 'The forest highway stays closed to private vehicles overnight (9 PM to 6 AM) to protect tigers and leopards, so plan arrival in daylight. Combine temple darshan with the ropeway down to Pathala Ganga for crisp river breezes.',
      spots: [
        {
          name: 'Mallikarjuna Jyotirlinga Temple',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'One of the twelve sacred Jyotirlingas of Lord Shiva, enclosed within mighty carved fort-like prakaram walls.',
            'Walls showcase remarkable Satavahana, Kakatiya, and Vijayanagara reliefs depicting hunting scenes and Puranic tales.',
            'Revered across India as a spiritual powerhouse drawing huge crowds during Maha Shivaratri.'
          ]
        },
        {
          name: 'Bhramaramba Devi Shakti Peetha',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sacred temple of Goddess Bhramaramba standing directly behind the Mallikarjuna sanctum in the same compound.',
            'Counted among the eighteen Maha Shakti Peethas, making Srisailam rare as both Jyotirlinga and Shakti shrine.',
            'Distinctive evening lamps and echoing temple bells create a deeply atmospheric devotional experience.'
          ]
        },
        {
          name: 'Pathala Ganga Ropeway & Riverfront',
          type: 'Nature & Viewpoint',
          entryFeeInr: 100,
          avgDurationHrs: 1.5,
          points: [
            'Scenic aerial cable car descending from the hilltop town straight into the verdant Krishna River gorge.',
            'Devotees descend stone steps for sacred dips or board short scenic boat excursions through cliff walls.',
            'Offers unforgettable elevated views of dense bamboo and deciduous Nallamala slopes.'
          ]
        },
        {
          name: 'Srisailam Dam Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Monumental hydroelectric gravity dam spanning the Krishna gorge, among India’s largest reservoir projects.',
            'During peak monsoon discharge, roaring spillway gates create dramatic mist clouds visible from the overlook.',
            'Driveway curves yield panoramic photography angles framed by steep forested ridges.'
          ]
        },
        {
          name: 'Sakshi Ganapathi Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Unique black-stone Ganesha shrine located 3 km outside Srisailam on the main highway.',
            'Tradition holds that Lord Ganesha records the names of visiting pilgrims here as divine witness ("sakshi").',
            'Surrounded by shaded forest trees and stone benches ideal for a calm pause on arrival.'
          ]
        },
        {
          name: 'Nagarjunsagar-Srisailam Tiger Reserve Safari',
          type: 'Wildlife & Safari',
          entryFeeInr: 600,
          avgDurationHrs: 2.5,
          points: [
            'Part of India’s largest tiger reserve spreading across rugged river canyons and dry deciduous forests.',
            'Guided forest department safaris spot spotted deer, sambar, Indian gaur, peacocks, and occasionally leopards.',
            'Supports vibrant Chenchu indigenous forest communities deeply knowledgeable about Nallamala ecology.'
          ]
        },
        {
          name: 'Akkamahadevi Caves',
          type: 'Heritage & Fort',
          entryFeeInr: 400,
          avgDurationHrs: 3,
          points: [
            'Natural river-cut cavern reached by a tranquil one-hour boat journey followed by a short rocky climb.',
            'Named after the famed 12th-century Kannada mystic poet who meditated inside its naturally lit limestone chamber.',
            'Features a tucked-away ancient Shiva lingam inside a cool stone passage echoing with river sounds.'
          ]
        },
        {
          name: 'Srisailam Devasthanam Shopping Complex',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Primary town market lined with temple bookstalls, rudraksha beads, forest honey, and Ayurvedic herbs.',
            'Local Chenchu cooperatives sell organic tamarind, wild jamun honey, and hand-crafted bamboo ware.',
            'Simple pure-vegetarian tiffin houses serve hot idli, dosa, and Andhra pulihora throughout the day.'
          ]
        }
      ]
    },
    {
      city: 'Kurnool',
      category: 'Heritage',
      bestSeason: 'Oct–Feb',
      recommendedDays: 2,
      lat: 15.8281,
      lng: 78.0373,
      overview: 'Kurnool sits at the confluence of the Tungabhadra and Handri rivers and once served as the capital of Andhra State. It anchors Rayalaseema’s dramatic rocky landscapes, prehistoric rock art, medieval forts, and revered pilgrimage hubs.',
      thoughts: 'Use Kurnool as an easy base to hit Orvakal Rock Garden, Yaganti, and Ahobilam with good hotel options and fiery Rayalaseema spice blends. Visit Konda Reddy Buruju right before dusk when locals gather around its lit plaza.',
      spots: [
        {
          name: 'Konda Reddy Fort (Konda Reddy Buruju)',
          type: 'Face of the City',
          entryFeeInr: 15,
          avgDurationHrs: 1,
          points: [
            'Circular semi-detached stone watchtower remaining from Kurnool’s formidable 16th-century Vijayanagara citadel.',
            'Three-storey bastion linked to underground tunnel legends and heroic resistance against Nawab rulers.',
            'Stands proudly in the busy old town center and serves as the city’s unmistakable historical emblem.'
          ]
        },
        {
          name: 'Yaganti Uma Maheswara Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            '15th-century hillside Pallava-Chola style Shiva shrine surrounded by dramatic sandstone caves and a freshwater spring.',
            'Famous for a monolithic Nandi sculpture said by devotees to be gradually growing larger over the centuries.',
            'Its crystal-clear Pushkarini tank stays replenished year-round by a sculpted bull-mouth spout.'
          ]
        },
        {
          name: 'Orvakal Rock Garden',
          type: 'Nature & Viewpoint',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Surreal 1,000-acre expanse of balanced quartzite and silica boulder formations shaped over millions of years.',
            'A frequent filming location for Telugu cinema featuring natural stone arches, caves, and calm blue pools.',
            'Best explored late afternoon when slanted sunlight paints the rock spires in deep ochre and crimson.'
          ]
        },
        {
          name: 'Mahanandi Shiva Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Ancient 7th-century Chalukyan shrine nestled on the eastern fringe of the Nallamala forests.',
            'Celebrated for perennial translucent mineral springs feeding three sacred stone-lined bathing pools.',
            'Surrounded by lush betel leaf farms, banana groves, and quiet wooded walking trails.'
          ]
        },
        {
          name: 'Rollapadu Wildlife Sanctuary',
          type: 'Wildlife & Safari',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Unique grassland sanctuary created to protect the critically endangered Great Indian Bustard.',
            'Also home to herds of blackbuck, Indian foxes, lesser floricans, and vibrant winter migratory birds.',
            'Best visited early morning with binoculars for crisp golden-hour grassland photography.'
          ]
        },
        {
          name: 'TGV Mall (City Centre)',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Kurnool’s prominent modern mall and retail plaza hosting apparel outlets, multiplex screens, and eateries.',
            'Offers an air-conditioned respite from the dry Rayalaseema heat after morning fort exploration.',
            'Situated along key town transit corridors with easy auto-rickshaw connectivity.'
          ]
        },
        {
          name: 'Abdul Wahab Tomb (Gol Gumbaz of Kurnool)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            '17th-century sandstone mausoleum built for Kurnool’s first Nawab governor overlooking the Handri River.',
            'Features double-storey arched verandas, symmetrical domes, and quiet carved stucco ornamentation.',
            'Shows clear Deccan Sultanate architectural kinship with Bijapur’s famed monuments.'
          ]
        },
        {
          name: 'Kethavaram Prehistoric Rock Paintings',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Paleolithic and Mesolithic rock shelters containing red-ochre drawings of deer, hunters, and geometric patterns.',
            'Estimated at up to 10,000 years old, perched on scenic flat-topped hills 18 km south of Kurnool.',
            'Gives travelers a rare off-beat encounter with early human life in the Deccan plateau.'
          ]
        }
      ]
    },
    {
      city: 'Kakinada',
      category: 'Nature',
      bestSeason: 'Oct–Feb',
      recommendedDays: 2,
      lat: 16.9891,
      lng: 82.2475,
      overview: 'Kakinada is a leafy, grid-planned coastal port city in the fertile East Godavari delta framed by mangrove estuaries and tranquil canals. Celebrated for its sweet Kakinada Kaja pastry and gateway access to Coringa mangroves, it offers relaxed Andhra coastal life.',
      thoughts: 'Book an early morning wooden boardwalk walk through Coringa Wildlife Sanctuary to spot kingfishers and otters before midday warmth. Stop at Kotaiah Sweets on Main Road for freshly syrup-dipped Madatha Kaja.',
      spots: [
        {
          name: 'Coringa Wildlife Sanctuary',
          type: 'Face of the City',
          entryFeeInr: 40,
          avgDurationHrs: 2.5,
          points: [
            'India’s second-largest stretch of contiguous mangrove forest, spanning 235 sq km across Godavari estuaries.',
            'A 3-km elevated wooden boardwalk winds safely above mudflats alive with fiddler crabs and mudskippers.',
            'Harbors over 120 bird species, estuarine crocodiles, smooth-coated otters, and olive ridley nesting beaches nearby.'
          ]
        },
        {
          name: 'Hope Island',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Narrow 16-km sandbar island formed by Godavari river silt that naturally shields Kakinada port from cyclones.',
            'Reached by boat rides across calm bay waters past fishing trawlers and historic lighthouses.',
            'Its quiet shoreline serves as an important seasonal nesting site for vulnerable olive ridley sea turtles.'
          ]
        },
        {
          name: 'Uppada Beach',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Broad serene coastal stretch 20 km north of Kakinada lined with casuarina trees and fishing boats.',
            'Adjacent village of Uppada is globally celebrated for gossamer GI-tagged Jamdani handloom silk sarees.',
            'Visitors often combine beach sunsets with studio visits watching master weavers on pit looms.'
          ]
        },
        {
          name: 'Bhimeswara Swamy Temple, Draksharamam',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Monumental 9th–10th century Chalukyan Pancharama temple set about 30 km southwest of Kakinada.',
            'Its towering crystalline Shiva lingam spans two storeys, glowing softly during oil-lamp aratis.',
            'Wide cloistered galleries and ancient Telugu inscriptions make it a cornerstone of coastal heritage.'
          ]
        },
        {
          name: 'Kukkuteswara Swamy Temple, Pithapuram',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered temple town 20 km away combining a Shiva shrine with the Puruhutika Devi Shakti Peetha.',
            'Famous for its sacred Gaya pond and intricate Chola-era mandapam columns.',
            'Attracts pilgrims year-round especially during Navaratri and Shivaratri.'
          ]
        },
        {
          name: 'SRMT Mall & Multiplex',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Kakinada’s premier contemporary shopping mall featuring branded apparel, supermarket, and cinema screens.',
            'Includes a bustling food court, children’s play zone, and convenient parking off the main highway.',
            'Top air-conditioned hangout in the East Godavari urban belt.'
          ]
        },
        {
          name: 'Kakinada Beach Park & Vivekananda Park',
          type: 'Nature & Viewpoint',
          entryFeeInr: 10,
          avgDurationHrs: 1,
          points: [
            'Clean waterfront park stretching beside Kakinada’s deep-water sea shore with play lawns and promenades.',
            'Calm evenings bring gentle sea breezes, local snacks, and views of distant moored cargo vessels.',
            'Connects easily to town boulevards designed during the city’s notable 19th-century layout.'
          ]
        },
        {
          name: 'Main Road & Kotaiah Kaja Bazaar',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Lively heritage commercial strip famed for original Kakinada Kaja sweets created in the late 1800s.',
            'Adjacent shops sell Uppada handloom sarees, coastal pickles, sesame chikki, and fresh cashew nuts.',
            'Pair afternoon sweet shopping with spicy Godavari prawn fry and filter coffee.'
          ]
        }
      ]
    }
  ],
  'Karnataka': [
    {
      city: 'Bengaluru',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 3,
      lat: 12.9716,
      lng: 77.5946,
      overview: 'Bengaluru, Karnataka’s cosmopolitan capital, blends leafy Victorian parks, royal Wodeyar architecture, and India’s most vibrant tech, craft-beer, and filter-coffee culture. Perched at 920 metres on the Deccan plateau, it enjoys one of India’s mildest year-round climates.',
      thoughts: 'Plan cross-town sightseeing by Metro to skip infamous outer-ring traffic. Start early with masala dosa at MTR or Vidyarthi Bhavan and spend golden hour beneath Cubbon Park’s towering rain trees.',
      spots: [
        {
          name: 'Vidhana Soudha',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Monumental Neo-Dravidian granite seat of Karnataka’s state legislature completed in 1956.',
            'Crowned by a central dome supporting the four-lion Indian emblem and illuminated brilliantly on Sunday evenings.',
            'Faces the historic red High Court building across a grand lawn corridor beside Cubbon Park.'
          ]
        },
        {
          name: 'Lalbagh Botanical Garden',
          type: 'Nature & Viewpoint',
          entryFeeInr: 30,
          avgDurationHrs: 2,
          points: [
            'Historic 240-acre botanical estate begun by Hyder Ali in 1760 housing over 1,800 tropical plant species.',
            'Anchored by the iconic 1889 Victorian Glass House, a serene lake, and a 3-billion-year-old Peninsular Gneiss rock mound.',
            'Hosts celebrated biannual Republic Day and Independence Day flower shows drawing lakhs of visitors.'
          ]
        },
        {
          name: 'Cubbon Park',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sprawling 300-acre emerald lung in central Bengaluru shaded by bamboo groves, silver oaks, and flowering tabebuias.',
            'Surrounds the red-painted State Central Library and the Government Museum in a calm pedestrian zone on Sundays.',
            'Favorite morning ritual for joggers, cyclists, dog lovers, and book clubs across the city.'
          ]
        },
        {
          name: 'Bangalore Palace',
          type: 'Heritage & Fort',
          entryFeeInr: 250,
          avgDurationHrs: 1.5,
          points: [
            'Tudor Revival royal residence inspired by Windsor Castle, constructed in 1878 for the Wodeyar dynasty.',
            'Features fortified battlements, stained-glass windows, carved floral ceilings, and vintage Raja Ravi Varma paintings.',
            'Audio guides recount royal banquets, hunting trophies, and Karnataka’s princely history.'
          ]
        },
        {
          name: 'ISKCON Temple Bengaluru',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Grand hilltop Radha-Krishna complex blending glass-and-gopuram architecture atop Hare Krishna Hill in Rajajinagar.',
            'Famed for its serene golden-plated dwaja stambha, continuous bhajans, and immaculate visitor queues.',
            'Offers panoramic evening views over western Bengaluru along with pure-sattvic prasadam.'
          ]
        },
        {
          name: 'Bull Temple (Dodda Basavana Gudi)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            '16th-century Kempegowda-era Dravidian shrine housing one of the world’s largest monolithic Nandi bulls.',
            'Carved from a single granite boulder measuring 4.5 metres high and 6 metres long, anointed regularly with butter.',
            'Adjacent Bugle Rock Park hosts ancient rock formations and the annual Kadalekai Parishe groundnut fair.'
          ]
        },
        {
          name: 'Orion Mall (Brigade Gateway)',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Flagship 820,000-sq-ft shopping mall overlooking a landscaped artificial lake in Malleshwaram-Rajajinagar.',
            'Features international fashion brands, PVR multiplex, lakeside cafés, bowling alley, and lively dining decks.',
            'One of Bengaluru’s best-designed retail destinations, directly integrated with World Trade Center plaza.'
          ]
        },
        {
          name: 'Commercial Street & VV Puram Food Street',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Commercial Street buzzes with silk sarees, footwear, silver jewelry, and bargain boutiques in historic lanes.',
            'After sunset, VV Puram ("Thindi Beedi") comes alive with vegetarian street classics like avarekalu dosa and holige.',
            'Together they showcase Bengaluru’s unbeatable blend of old-school bazaar warmth and foodie obsession.'
          ]
        }
      ]
    },
    {
      city: 'Mysuru',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 12.2958,
      lng: 76.6394,
      overview: 'Mysuru, Karnataka’s cultural capital, is celebrated for regal Wodeyar palaces, sandalwood incense, classical Ashtanga yoga, and luminous Dasara pageantry. Tree-lined boulevards and unhurried charm make it one of South India’s most graceful cities.',
      thoughts: 'Time your visit for Sunday evenings or public holidays at 7:00 PM when 97,000 bulbs ignite Mysuru Palace for 45 unforgettable minutes. Pick up genuine Mysore silk and warm Mysore Pak straight from heritage counters.',
      spots: [
        {
          name: 'Mysore Palace (Amba Vilas Palace)',
          type: 'Face of the City',
          entryFeeInr: 120,
          avgDurationHrs: 2,
          points: [
            'Opulent Indo-Saracenic royal residence of the Wodeyar dynasty redesigned by Henry Irwin and completed in 1912.',
            'Dazzles with stained-glass skylights, gilded Kalyan Mandapam dome, carved rosewood doors, and jeweled thrones.',
            'Ranks among India’s most visited monuments, famously illuminated by nearly 100,000 bulbs on Sunday nights.'
          ]
        },
        {
          name: 'Chamundeshwari Temple, Chamundi Hill',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Ancient hilltop Shakti Peetha rising 1,000 metres above Mysuru, crowned by a soaring seven-storey Dravidian gopuram.',
            'Dedicated to Goddess Chamundeshwari, fierce slayer of Mahishasura from whom Mysuru draws its name.',
            'Pass the iconic 17th-century monolithic Nandi bull halfway up the winding stone staircase or hill road.'
          ]
        },
        {
          name: 'St. Philomena’s Cathedral',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Towering Neo-Gothic church modeled on Cologne Cathedral, completed in 1956 with twin 175-foot spires.',
            'Features luminous French stained-glass windows narrating the life of Christ above quiet timber pews.',
            'A peaceful architectural contrast to Mysuru’s predominantly Dravidian and Indo-Saracenic skyline.'
          ]
        },
        {
          name: 'Sri Chamarajendra Zoological Gardens (Mysuru Zoo)',
          type: 'Wildlife & Safari',
          entryFeeInr: 100,
          avgDurationHrs: 2.5,
          points: [
            'Founded in 1892, one of India’s oldest, cleanest, and best-maintained naturalistic zoological parks.',
            'Spans 157 lush acres housing white tigers, African elephants, giraffes, gorillas, and rich bird aviaries.',
            'Broad canopy-shaded walkways make it ideal for families and eco-conscious travelers.'
          ]
        },
        {
          name: 'Brindavan Gardens & KRS Dam',
          type: 'Nature & Viewpoint',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Symmetrical terraced Mughal-style gardens laid out below the monumental 1932 Krishna Raja Sagara Dam.',
            'Draws crowds after dusk for choreographed musical fountain displays reflecting across the calm Cauvery channel.',
            'Boating pools, manicured floral parterres, and sweeping reservoir sunsets anchor the evening excursion.'
          ]
        },
        {
          name: 'Devaraja Market',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Centuries-old covered heritage market bursting with marigold pyramids, conical kumkum dyes, and banana bunches.',
            'Famous for authentic sandalwood oil, incense sticks, jaggery, and traditional South Indian kitchenware.',
            'A sensory photographer’s paradise especially crisp between 7:30 AM and 10:00 AM.'
          ]
        },
        {
          name: 'Forum Centre City Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Mysuru’s largest modern shopping mall in Nazarbad hosting national retail brands, multiplex, and dining terraces.',
            'Pair modern retail browsing with a quick visit to nearby Government Silk Weaving Factory for GI-tagged sarees.',
            'Clean, relaxed venue offering air-conditioned downtime during warm midday hours.'
          ]
        },
        {
          name: 'Jaganmohan Palace Art Gallery',
          type: 'Museum & Culture',
          entryFeeInr: 75,
          avgDurationHrs: 1.5,
          points: [
            '1861 royal mansion housing one of South India’s richest art collections, including original Raja Ravi Varma canvases.',
            'Displays antique clocks, musical instruments, miniature ivory carvings, and the famed "Glow of Hope" painting.',
            'An intimate cultural counterpoint to the grand scale of Amba Vilas Palace.'
          ]
        }
      ]
    },
    {
      city: 'Hampi',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 3,
      lat: 15.3350,
      lng: 76.4600,
      overview: 'Hampi is a surreal UNESCO World Heritage landscape of giant balanced granite boulders, banana plantations, and soaring ruins along the Tungabhadra River. Once the 14th–16th century capital of the mighty Vijayanagara Empire, it was among the wealthiest cities in the medieval world.',
      thoughts: 'Rent a bicycle or moped to wander between the Royal and Sacred Centres—sunsets from Matanga Hill and Hemakuta Hill are pure magic. Carry refillable water bottles, sun hats, and light footwear for hot granite courtyards.',
      spots: [
        {
          name: 'Vijaya Vittala Temple & Stone Chariot',
          type: 'Face of the City',
          entryFeeInr: 40,
          avgDurationHrs: 2,
          points: [
            'Architectural jewel of Hampi featuring the iconic Garuda Stone Chariot depicted on India’s ₹50 currency note.',
            'Its Maha Mandapam houses 56 legendary musical granite pillars that emit distinct resonant notes when tapped.',
            'Approached along an atmospheric ruined colonnade street framed by golden boulders and ancient mandapas.'
          ]
        },
        {
          name: 'Virupaksha Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Oldest continuously functioning Hindu shrine in Hampi, dedicated to Lord Shiva with records dating back to the 7th century.',
            'Crowned by a soaring nine-storey eastern gopuram casting an inverted pinhole camera shadow inside an inner wall.',
            'Anchors Hampi Bazaar street right beside the rocky bathing ghats of the Tungabhadra River.'
          ]
        },
        {
          name: 'Matanga Hill Sunrise Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Highest vantage point in central Hampi yielding sweeping 360-degree views of boulders, temple spires, and paddy fields.',
            'A rewarding 30-minute stone-step scramble in the cool pre-dawn air ends atop the quiet Veerabhadra roof.',
            'Widely considered South India’s single finest sunrise and golden-hour photography location.'
          ]
        },
        {
          name: 'Lotus Mahal & Elephant Stables',
          type: 'Heritage & Fort',
          entryFeeInr: 40,
          avgDurationHrs: 1.5,
          points: [
            'Graceful two-storey Indo-Islamic pavilion inside the Zenana Enclosure designed for natural cross-ventilation.',
            'Right outside stands the monumental row of eleven domed chambers built to house royal ceremonial elephants.',
            'Demonstrates the cosmopolitan fusion of Sultanate arches with Hindu lotus motifs across Vijayanagara.'
          ]
        },
        {
          name: 'Hazara Rama Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Private royal chapel inside the citadel core famous for uninterrupted bas-relief panels narrating the Ramayana.',
            'Black-stone polished inner pillars contrast sharply with vibrant external friezes of elephants, horses, and dancers.',
            'Provides unmatched insight into everyday court ceremonies and narrative sculpture.'
          ]
        },
        {
          name: 'Hemakuta Hill Temple Complex',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Broad sloping granite ridge dotted with over 30 early pre-Vijayanagara pyramidal-roofed shrines.',
            'Also hosts the monolithic Kadalekalu and Sasivekalu Ganesha statues framed against boulder vistas.',
            'Ideal sunset perch where shadows stretch effortlessly toward Virupaksha’s tower.'
          ]
        },
        {
          name: 'Archaeological Museum, Kamalapura',
          type: 'Museum & Culture',
          entryFeeInr: 10,
          avgDurationHrs: 1,
          points: [
            'Compact museum displaying a detailed scale model of the entire fortified Vijayanagara capital.',
            'Houses excavated gold coins, stucco figurines, iron weaponry, and stone portraits of royal patrons.',
            'Helps visitors mentally stitch together the vast scattered ruins spread across 26 square kilometres.'
          ]
        },
        {
          name: 'Hampi Bazaar & Hippie Island Craft Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Atmospheric historic market street lined with handloom throws, silver jewelry, stone flutes, and banana-fibre crafts.',
            'Paired with lively river-crossing cafés across the Tungabhadra serving millet bowls and wood-fired pizzas.',
            'Since Hampi is a protected heritage zone, traditional artisan lanes replace modern concrete malls.'
          ]
        }
      ]
    },
    {
      city: 'Coorg (Madikeri)',
      category: 'Hill Station',
      bestSeason: 'Oct–May',
      recommendedDays: 3,
      lat: 12.4244,
      lng: 75.7382,
      overview: 'Coorg (Kodagu) is a misty Western Ghats highland famed for sprawling Arabica coffee plantations, pepper vines, roaring monsoon waterfalls, and proud Kodava warrior heritage. Nicknamed the Scotland of India, it unfolds in rolling emerald hills and cool pine forests.',
      thoughts: 'Stay inside a working coffee homestay rather than town center for morning birdsong and home-cooked pandi curry. Hire a local SUV for Mandalpatti before sunrise to float above sea-like clouds.',
      spots: [
        {
          name: 'Raja’s Seat',
          type: 'Face of the City',
          entryFeeInr: 20,
          avgDurationHrs: 1,
          points: [
            'Historic brick pavilion and manicured hilltop garden overlooking layers of Western Ghats valleys and rice terraces.',
            'Historically frequented by Kodava kings who gathered here each evening to watch misty crimson sunsets.',
            'Adjacent musical fountain and toy train attract families through pleasant highland dusk hours.'
          ]
        },
        {
          name: 'Abbey Falls',
          type: 'Nature & Viewpoint',
          entryFeeInr: 15,
          avgDurationHrs: 1.5,
          points: [
            'Dramatic 70-foot waterfall plunging through private coffee and cardamom estates just 8 km from Madikeri.',
            'A hanging suspension bridge directly opposite the cascade gives unobstructed mist-soaked views.',
            'At its roaring best from July to December, lined with spice-estate walking paths.'
          ]
        },
        {
          name: 'Talacauvery & Bhagamandala Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Sacred birthplace of the mighty Cauvery River perched at 1,276 metres atop Brahmagiri Hill.',
            'Marked by a small spring tank, white-walled shrine, and sweeping hilltop steps climbing into misty ridges.',
            'Downhill Bhagamandala marks the holy confluence of three rivers flanked by traditional tiled Kerala-style temples.'
          ]
        },
        {
          name: 'Omkareshwara Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Unique 1820 Shiva temple fusing Gothic-style turrets with Indo-Islamic central domes and red-tiled eaves.',
            'Built by King Lingarajendra II in repentance around a serene square fish-filled stone tank.',
            'Located steps from Madikeri town center and celebrated for peaceful evening oil-lamp prayers.'
          ]
        },
        {
          name: 'Namdroling Monastery (Golden Temple), Bylakuppe',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Largest teaching center of the Nyingma lineage of Tibetan Buddhism in the world, located near Kushalnagar.',
            'Features three towering gilded Buddha statues surrounded by radiant murals, prayer wheels, and maroon-robed monks.',
            'Offers a deeply serene spiritual atmosphere alongside Tibetan momo cafés in adjacent Bylakuppe.'
          ]
        },
        {
          name: 'Dubare Elephant Camp',
          type: 'Wildlife & Safari',
          entryFeeInr: 150,
          avgDurationHrs: 2.5,
          points: [
            'Forest department river camp across the Cauvery once used to train Mysore Dasara ceremonial elephants.',
            'Morning sessions let visitors observe elephant feeding, bathing routines, and naturalist briefings respectfully.',
            'Surrounding bamboo groves support spotted deer, peacocks, and seasonal river rafting stretches.'
          ]
        },
        {
          name: 'Madikeri Fort & Palace Museum',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            '17th-century mud fort later rebuilt in stone by Tipu Sultan and adorned with life-size masonry elephants.',
            'Contains an old Gothic chapel repurposed as a compact museum of Kodava weapons, medals, and royal portraits.',
            'Rampart corners frame breezy vistas over red-tiled hillside neighborhoods.'
          ]
        },
        {
          name: 'Kushalnagar & Madikeri Coffee-Spice Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Vibrant town high streets serving as Coorg’s authentic shopping hub for estate-grown coffee and spices.',
            'Stock up on freshly ground Arabica, Tellicherry black pepper, green cardamom, wild forest honey, and homemade fruit wines.',
            'Small cooperatives offer tasting samples before you pack fresh pouches for home.'
          ]
        }
      ]
    },
    {
      city: 'Chikmagalur',
      category: 'Hill Station',
      bestSeason: 'Sep–May',
      recommendedDays: 3,
      lat: 13.3161,
      lng: 75.7720,
      overview: 'Chikmagalur is India’s birthplace of coffee, cradled beneath Mullayanagiri—Karnataka’s highest peak—amid billowing Western Ghats shola forests. Crisp mountain air, historic Hoysala stonework, and boutique estate stays make it a beloved nature escape.',
      thoughts: 'Hit Mullayanagiri road early before clouds cloak the summit stairs and weekend jeeps jam the single-lane hairpin bends. Dedicate half a day to savoring single-origin pour-over at Coffee Museum and nearby plantations.',
      spots: [
        {
          name: 'Mullayanagiri Peak',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Highest peak in Karnataka rising to 1,930 metres along the Baba Budangiri mountain range.',
            'A dramatic 460-step stone trail climbs past wind-swept grasslands to a compact summit Shiva shrine.',
            'Clear mornings unveil rippling green ridge lines and swirling cloud carpets below the ridge.'
          ]
        },
        {
          name: 'Baba Budangiri & Manikyadhara Falls',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Sacred ridge revered by both Hindus and Muslims as the cave shrine of 17th-century Sufi saint Baba Budan.',
            'Legend credits him with smuggling seven coffee seeds from Yemen and planting India’s first coffee bushes here.',
            'Nearby Manikyadhara waterfall tumbles down mossy cliffs surrounded by rolling shola meadows.'
          ]
        },
        {
          name: 'Hebbe Falls',
          type: 'Nature & Viewpoint',
          entryFeeInr: 400,
          avgDurationHrs: 3,
          points: [
            'Thunderous 550-foot two-tier cascade (Dodda Hebbe and Chikka Hebbe) tucked deep inside Bhadra coffee forests.',
            'Reached by exhilarating government-permitted off-road jeep ride through streams and forest estates.',
            'Mist-drenched plunge pool stays icy cold year-round, infused with reputed medicinal mountain herbs.'
          ]
        },
        {
          name: 'Hirekolale Lake',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Serene highland irrigation reservoir framed symmetrically by distant Mullayanagiri peaks.',
            'Reflects blazing peach and violet sunset skies while cattle graze quietly along grassy embankments.',
            'Just 10 km from town, making it an effortless golden-hour photography detour.'
          ]
        },
        {
          name: 'Coffee Museum (Coffee Board)',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Engaging hillside museum chronicling global coffee botany, history, wet-processing, and grading methods.',
            'Offers panoramic valley windows alongside short documentaries and sensory aroma stations.',
            'Helps travelers genuinely understand why Chikmagalur’s shade-grown Arabica ranks among Asia’s finest.'
          ]
        },
        {
          name: 'Sharadamba Temple, Sringeri (Day Excursion)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Revered 8th-century Advaita Vedanta monastery founded by Adi Shankaracharya on the banks of the Tunga River.',
            'Adjacent Vidyashankara Temple features 12 zodiac pillars where morning sunlight strikes each pillar in its solar month.',
            'Pilgrims feed hundreds of gentle river carp right beside the shaded temple steps.'
          ]
        },
        {
          name: 'Bhadra Wildlife Sanctuary (Muthodi)',
          type: 'Wildlife & Safari',
          entryFeeInr: 500,
          avgDurationHrs: 3,
          points: [
            'Pristine Western Ghats tiger reserve encircling the scenic backwaters of Bhadra reservoir.',
            'Teeming with Malabar giant squirrels, Indian gaur, elephants, sambar deer, and over 250 bird species.',
            'Morning and late-afternoon safaris provide tranquil forest immersion far less crowded than Bandipur.'
          ]
        },
        {
          name: 'MG Road Estate Market & Panduranga Roasters',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Chikmagalur’s central tree-lined retail strip serving as the region’s primary shopping and café boulevard.',
            'Famous for heritage coffee roasteries selling custom Arabica-Peaberry blends, spices, and pure honey.',
            'Pair fresh bean shopping with hot Malnad akki roti and filter coffee at historic local eateries.'
          ]
        }
      ]
    },
    {
      city: 'Gokarna',
      category: 'Beach',
      bestSeason: 'Oct–Mar',
      recommendedDays: 3,
      lat: 14.5479,
      lng: 74.3188,
      overview: 'Gokarna is a soulful Konkan coastal town where sacred temple streets spill onto dramatic headland cliffs and crescent golden beaches. Far quieter than neighboring Goa, it uniquely pairs centuries-old Shiva pilgrimage with barefoot cliff trekking and yoga retreats.',
      thoughts: 'Do the legendary morning beach trek from Kudle Beach across Om, Half Moon, and Paradise beaches while carrying plenty of water. Respect modest attire inside the temple town quarter where shorts are frowned upon.',
      spots: [
        {
          name: 'Om Beach',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Iconic double-crescent sandy beach naturally curving into the auspicious shape of the Sanskrit symbol "Om".',
            'Lined with breezy wooden shacks, dolphin-spotting boat trips, kayak rentals, and surf lessons.',
            'Golden headland boulders on its southern tip frame unforgettable Arabian Sea sunsets.'
          ]
        },
        {
          name: 'Mahabaleshwar Swamy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered 4th-century Dravidian granite temple safeguarding the Atmalinga—considered one of Shiva’s holiest relics.',
            'Devotees receive rare close-up access to touch the sacred lingam inside the unadorned sanctum.',
            'Strict traditional dress code applies: men wear dhoti/veshti and women wear saree or salwar kameez.'
          ]
        },
        {
          name: 'Kudle Beach',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Wide peaceful C-shaped bay cradled between lush grassy headlands just south of Gokarna town.',
            'Popular hub for sunset fire-juggling, beginner yoga classes, gentle swimming, and relaxed hammock cafés.',
            'Accessible via a scenic 20-minute hill trail directly from the temple quarter.'
          ]
        },
        {
          name: 'Half Moon & Paradise Beach Trail',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Classic coastal ridge hike linking rocky cliff paths between Om, secluded Half Moon, and unspoiled Paradise Beach.',
            'Rewards hikers with emerald sea coves, shaded palm clusters, and virtually zero road noise.',
            'Return either along the trail before dark or hail a short scenic wooden boat ride back to Om Beach.'
          ]
        },
        {
          name: 'Maha Ganapathi Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Sacred smaller shrine situated just steps from Mahabaleshwar Temple honoring boy-form Lord Ganesha.',
            'Pilgrims traditionally offer prayers here first before proceeding to the main Atmalinga darshan.',
            'Its quiet lamp-lit interior exudes ancient coastal Karnatakan serenity.'
          ]
        },
        {
          name: 'Mirjan Fort',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Atmospheric moss-covered 16th-century laterite fort 22 km south linked to the legendary "Pepper Queen" Chennabhairadevi.',
            'Spans 10 acres of sweeping bastions, dry moats, secret wells, and dramatic arched gateways.',
            'Turns intensely emerald during post-monsoon months with virtually no crowds.'
          ]
        },
        {
          name: 'Yana Caves & Vibhooti Falls',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Towering twin jagged black karstic limestone monoliths rising abruptly inside dense Sahyadri rainforest.',
            'A short forest walk leads through a dramatic rock fissure cradling a peaceful swayambhu Shiva cave shrine.',
            'Often paired with a refreshing stop beside the cascading waters of nearby Vibhooti Falls.'
          ]
        },
        {
          name: 'Car Street Temple Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Gokarna’s historic pedestrian market street linking Mahabaleshwar Temple down toward the main beach.',
            'Sells brass lamps, rudraksha malas, boho cotton trousers, coconut craft bowls, and local Konkani snacks.',
            'Pick up roasted cashews, kokum syrup, and jackfruit papad from family-run storefronts.'
          ]
        }
      ]
    },
    {
      city: 'Badami',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 15.9189,
      lng: 75.6766,
      overview: 'Badami, once Vatapi, served as the regal 6th–8th century capital of the Early Chalukyas in northern Karnataka. Set dramatically around a jewel-green lake framed by sheer red sandstone cliffs, it anchors the architectural cradle of South Indian temple design.',
      thoughts: 'Climb the rock-cut cave temples early morning when slanted gold sunlight pours straight into Cave 1’s Nataraja panel. Combine Badami with nearby Pattadakal (UNESCO) and Aihole over two deeply rewarding days.',
      spots: [
        {
          name: 'Badami Cave Temples',
          type: 'Face of the City',
          entryFeeInr: 40,
          avgDurationHrs: 2,
          points: [
            'Four extraordinary 6th-century rock-cut temples chiseled straight into a vertical ochre sandstone cliff face.',
            'Comprises Shiva (Cave 1 with 18-armed Nataraja), Vishnu (Caves 2 & 3), and Digambara Jain (Cave 4) sanctuaries.',
            'Celebrated for breathtaking relief sculptures, bracket figures, and wide lake-facing pillared verandas.'
          ]
        },
        {
          name: 'Agastya Lake & Bhutanatha Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Picturesque 5th-century sacred reservoir ringed by soaring red cliffs, washing ghats, and warm stone steps.',
            'The amber-hued 7th-century Bhutanatha shrine group reflects mirror-perfect across its eastern bank at sunset.',
            'Combines early Nagara-Dravidian architectural forms in one of India’s most photogenic vistas.'
          ]
        },
        {
          name: 'Pattadakal UNESCO Group of Monuments',
          type: 'Heritage & Fort',
          entryFeeInr: 40,
          avgDurationHrs: 2,
          points: [
            'World Heritage ceremonial coronation site 22 km east blending North Indian Nagara and South Indian Dravidian temples.',
            'Anchored by the monumental 8th-century Virupaksha Temple built by Queen Lokamahadevi to commemorate victory.',
            'Unmatched open-air encyclopedia of early Indian structural temple evolution.'
          ]
        },
        {
          name: 'Banashankari Amma Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered living 7th-century goddess shrine surrounded by lush groves 5 km south of Badami town.',
            'Fronted by a vast stepped stone water tank flanked by colonnaded mandapams and lively flower stalls.',
            'Draws immense crowds across northern Karnataka during its annual month-long Banashankari Jatre.'
          ]
        },
        {
          name: 'Badami Fort & Upper Shivalaya',
          type: 'Heritage & Fort',
          entryFeeInr: 25,
          avgDurationHrs: 1.5,
          points: [
            'Fortified northern sandstone citadel accessed through dramatic narrow rock fissures, gateways, and granaries.',
            'Crowned by the crisp 7th-century Upper Shivalaya temple perched boldly on the cliff’s highest rim.',
            'Rewards climbers with sweeping bird’s-eye views across Agastya Lake and town rooftops below.'
          ]
        },
        {
          name: 'Archaeological Museum, Badami',
          type: 'Museum & Culture',
          entryFeeInr: 10,
          avgDurationHrs: 0.75,
          points: [
            'Neat hillside ASI museum located beside the lake path beneath the northern fort steps.',
            'Safeguards remarkable Chalukyan Lajja Gauri fertility sculpture, Makara Torana lintels, and ancient inscriptions.',
            'Provides sharp architectural context before climbing to the Upper Shivalaya.'
          ]
        },
        {
          name: 'Aihole Cradle of Indian Architecture',
          type: 'Nature & Viewpoint',
          entryFeeInr: 25,
          avgDurationHrs: 2,
          points: [
            'Over 120 surviving stone temples scattered across a tranquil village 35 km northeast of Badami.',
            'Highlights the iconic apsidal Durga Temple with sweeping pillared ambulatory and intricate celestial reliefs.',
            'Quiet pastoral roads showcase ancient experimentations that gave rise to classical Indian temple styles.'
          ]
        },
        {
          name: 'Station Road Bazaar & Ilkal Saree Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Down-to-earth market lane serving locals and travelers across Bagalkot district’s heritage belt.',
            'Best known for authentic handloom Ilkal cotton-silk sarees featuring distinctive red kasuti borders.',
            'Stop for crunchy jowar roti meals, shenga chutney, and hot bajji snacks between ruin visits.'
          ]
        }
      ]
    },
    {
      city: 'Udupi',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 13.3409,
      lng: 74.7421,
      overview: 'Udupi is a warm coastal temple town between the Western Ghats and the Arabian Sea celebrated worldwide for vegetarian cuisine, classical Yakshagana theater, and Dvaita Vedanta philosophy. Within minutes lie pristine islands, lighthouse beaches, and vibrant Konkani traditions.',
      thoughts: 'Grab morning masala dosa right beside the Car Street temple plaza and catch the boat to St. Mary’s Island before noon heat sets in. Finish your day watching blazing sunset waves from Kaup Lighthouse.',
      spots: [
        {
          name: 'Sri Krishna Matha Temple',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered 13th-century temple founded by philosopher-saint Madhvacharya surrounded by eight monastic Ashta Mathas.',
            'Devotees famously view the ornate idol through the silver-plated nine-holed window known as Navagraha Kitiki.',
            'Serves free traditional pure-vegetarian anna prasadam meals daily on banana leaves to thousands of pilgrims.'
          ]
        },
        {
          name: 'St. Mary’s Island',
          type: 'Beach & Lake',
          entryFeeInr: 400,
          avgDurationHrs: 3,
          points: [
            'Geological wonder reached by 20-minute ferry from Malpe Beach, famed for striking hexagonal basalt rock columns.',
            'Formed millions of years ago during Madagascar’s volcanic rifting away from the Indian subcontinent.',
            'Uninhabited shores boast white shell-flecked coves, crystal tide pools, and dramatic ocean photography.'
          ]
        },
        {
          name: 'Malpe Beach & Fishing Harbour',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Expansive breezy Arabian Sea shoreline anchored by Karnataka’s largest natural fishing port.',
            'Features a crisp elevated Sea Walk promenade extending directly over breaking waves for sunset strolls.',
            'Offers banana boats, parasailing, jet skis, and bustling morning fish auctions along the jetty.'
          ]
        },
        {
          name: 'Kaup (Kapu) Beach & Lighthouse',
          type: 'Nature & Viewpoint',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Rugged rock-strewn golden beach crowned by an iconic 1901 black-and-white striped British lighthouse.',
            'Climbing the 27-metre tower in late afternoon unlocks sweeping views of swaying palms and emerald surf.',
            'A favorite sunset hangout for locals and travelers between Udupi and Mangaluru.'
          ]
        },
        {
          name: 'Ananteshwara & Chandramoulishwara Temples',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Ancient twin granite shrines older than the Krishna Matha, anchoring Udupi’s sacred Car Street square.',
            'Ananteshwara is revered as the spot where saint Madhvacharya taught his core philosophical discourses.',
            'Traditional Tuluva sloped tiled roofs shield serene inner courtyards lit softly by brass oil lamps.'
          ]
        },
        {
          name: 'Hasta Shilpa Heritage Village, Manipal',
          type: 'Museum & Culture',
          entryFeeInr: 300,
          avgDurationHrs: 2.5,
          points: [
            'Extraordinary open-air architectural museum showcasing 26 authentically restored historic South Indian homes.',
            'Includes timber palaces, traditional tiled manor houses, artisan workshops, and vintage textile galleries.',
            'Guided tours bring centuries of Konkan, Kodava, and Deccan vernacular craftsmanship vividly alive.'
          ]
        },
        {
          name: 'City Centre Mall / Big Bazaar Street',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Modern compact shopping destination alongside Manipal and Udupi town hosting branded retail and cafés.',
            'Nearby Car Street shops sell brass temple wares, authentic Udupi handloom cotton sarees, and jasmine garlands.',
            'Convenient air-conditioned stop paired effortlessly with famous Mitra Samaj or Woodlands eateries.'
          ]
        },
        {
          name: 'Car Street & Mitra Samaj Food Hub',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic temple square where modern South Indian masala dosa and goli baje culture took iconic form.',
            'Lined with decades-old coffee houses serving crisp ragi dosa, neer dosa, filter coffee, and Gadbad ice cream.',
            'Also bustling with sweet shops offering fresh jaggery-coconut laddoos and coastal jackfruit chips.'
          ]
        }
      ]
    },
    {
      city: 'Mangaluru',
      category: 'City',
      bestSeason: 'Oct–Feb',
      recommendedDays: 2,
      lat: 12.9141,
      lng: 74.8560,
      overview: 'Mangaluru is a lively Konkan port city nestled between the Arabian Sea and Western Ghats where Tulu, Konkani, Beary, and Kannada cultures converge. Famed for terracotta-tiled roofs, dramatic temple festivals, golden beaches, and fiery coastal seafood, it is Karnataka’s charismatic maritime gateway.',
      thoughts: 'Eat your way through Mangaluru: neer dosa with ghee roast, kori rotti, and a legendary layered Pabba’s Gadbad ice cream before sunset at Tannirbhavi. Time visits around Navaratri or Kambala season if you can.',
      spots: [
        {
          name: 'Panambur Beach',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Clean, vibrant city beach right beside New Mangalore Port known for safety standards, lifeguards, and golden sunsets.',
            'Hosts international kite festivals, jet skiing, camel rides, and evening food stalls right along the sand.',
            'Massive anchored cargo ships on the horizon give the sunset a signature maritime backdrop.'
          ]
        },
        {
          name: 'Kudroli Gokarnanatheshwara Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Grand Chola-style gleaming golden-domed Shiva temple consecrated by social reformer Narayana Guru in 1912.',
            'Renowned across Karnataka for its dazzlingly illuminated Navaratri Dasara celebrations and cultural processions.',
            'Immaculate marble courtyards and calm lamp-lit pavilions welcome visitors from all backgrounds.'
          ]
        },
        {
          name: 'Kadri Manjunatha Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient 10th–11th century temple at the foot of Kadri Hills housing prized Chola-period bronze icons.',
            'Includes natural spring-fed stone tanks (Gomukha) and adjacent laterite caves linked to Nath Yogi ascetics.',
            'Celebrated for serene morning rituals set beneath tall coconut palms and jackfruit trees.'
          ]
        },
        {
          name: 'St. Aloysius Chapel',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Architectural gem built in 1880 atop Lighthouse Hill, famed for extraordinary wall-to-ceiling frescoes.',
            'Italian Jesuit painter Antonio Moscheni spent over two years covering virtually every inch in vivid biblical murals.',
            'Often likened to Rome’s Sistine Chapel for its artistic intimacy and serene hill breeze.'
          ]
        },
        {
          name: 'Tannirbhavi Beach & Sultan Battery',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Quieter casuarina-fringed beach reached by a quick ferry from Sultan Battery across the Gurupura River.',
            'Sultan Battery is a compact 1784 black-stone watchtower constructed by Tipu Sultan to block enemy warships.',
            'Clean boardwalks and sunset skies make this twin river-and-sea outing a local favorite.'
          ]
        },
        {
          name: 'Forum Fiza Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Largest shopping mall in coastal Karnataka along Pandeshwar Road spanning six bright modern levels.',
            'Features international fashion brands, multi-screen PVR cinema, spacious food court, and family entertainment.',
            'Convenient central hub for beating coastal humidity between temple and beach excursions.'
          ]
        },
        {
          name: 'Pilikula Nisargadhama',
          type: 'Wildlife & Safari',
          entryFeeInr: 100,
          avgDurationHrs: 3,
          points: [
            'Sprawling 370-acre eco-education complex combining biological park, botanical garden, boating lake, and science center.',
            'Includes a charming Artisan Village preserving traditional Dakshina Kannada pottery, weaving, and carpentry.',
            'Highlights the iconic heritage Guthu House displaying regional coastal manor architecture.'
          ]
        },
        {
          name: 'Central Market & Pabba’s Ice Cream Lane',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Bustling coastal commercial district brimming with fragrant spices, cashews, Mangaluru buns, and roasted coffee.',
            'Nearby iconic Pabba’s parlor draws queues daily for its towering Gadbad and Tiramisu sundae creations.',
            'Surrounding restaurants serve legendary Kundapur chicken ghee roast, seafood thalis, and neer dosa.'
          ]
        }
      ]
    },
    {
      city: 'Bandipur',
      category: 'Wildlife',
      bestSeason: 'Oct–May',
      recommendedDays: 2,
      lat: 11.6664,
      lng: 76.6292,
      overview: 'Bandipur National Park anchors the lush Nilgiri Biosphere Reserve where Karnataka, Tamil Nadu, and Kerala meet. Once the private hunting reserve of Mysore’s Maharajas, it is now one of India’s premier Project Tiger sanctuaries rich in elephants, gaur, and open teak forests.',
      thoughts: 'Book official Karnataka Forest Department jeep or canter safaris online weeks ahead—morning drives at 6:00 AM yield crispest light and best predator activity. Stay quiet in eco-resorts outside the park buffer zone.',
      spots: [
        {
          name: 'Bandipur Core Jungle Safari',
          type: 'Face of the City',
          entryFeeInr: 600,
          avgDurationHrs: 3,
          points: [
            'Thrilling guided forest safari winding through dry deciduous teak, sandalwood, and open grassy glades.',
            'Renowned for dense populations of Asian elephants, Bengal tigers, Indian leopards, dholes, and towering gaur.',
            'Operates strictly in morning and late afternoon slots under trained forest department naturalists.'
          ]
        },
        {
          name: 'Himavad Gopalaswamy Betta',
          type: 'Famous Temple',
          entryFeeInr: 20,
          avgDurationHrs: 2,
          points: [
            'Highest peak inside Bandipur National Park at 1,450 metres, frequently cloaked in dramatic swirling mist.',
            'Crowned by a peaceful 14th-century Hoysala-style temple dedicated to flute-playing Venugopalaswamy.',
            'Private vehicles stop at the base gate; eco-friendly KSRTC shuttle buses climb through wildlife-rich meadows.'
          ]
        },
        {
          name: 'Moyar River Gorge',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Dramatic deep canyon carving the boundary between Bandipur and neighboring Mudumalai Tiger Reserve.',
            'Its sweeping cliff views and meandering emerald stream attract mugger crocodiles and scavenging vultures.',
            'Classic roadside viewpoint along the scenic Mysuru–Ooty forested highway corridor.'
          ]
        },
        {
          name: 'Kabini River Backwaters (Edge Excursion)',
          type: 'Beach & Lake',
          entryFeeInr: 1500,
          avgDurationHrs: 3,
          points: [
            'Celebrated wildlife backwater shoreline adjoining Nagarhole-Bandipur where summer elephant herds gather in hundreds.',
            'Boat safaris drift calmly beside basking crocodiles, ospreys, painted storks, and riverside grazing deer.',
            'One of Asia’s most photogenic freshwater wildlife viewing experiences.'
          ]
        },
        {
          name: 'Nanjangud Srikanteshwara Temple (En Route)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic Shiva shrine along the Kabini River highway approach between Mysuru and Bandipur.',
            'Celebrated for its soaring nine-storey gopuram and vast pillared corridors featuring over 140 lingams.',
            'Local legends nickname it Dakshina Kashi, cherished by generations of Mysuru Wodeyar monarchs.'
          ]
        },
        {
          name: 'Biligirirangana Hills (BR Hills) Corridor',
          type: 'Wildlife & Safari',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Ecological bridge linking the Eastern and Western Ghats east of Bandipur with rich Soliga tribal culture.',
            'Thick evergreen canopy harbors rare orchids, giant squirrels, elephants, and serene hilltop viewpoints.',
            'Ideal scenic extension for birders and slow eco-travelers exploring southern Karnataka.'
          ]
        },
        {
          name: 'Bandipur Interpretation Centre & Museum',
          type: 'Museum & Culture',
          entryFeeInr: 30,
          avgDurationHrs: 0.75,
          points: [
            'Visitor education hall near the safari ticket counter outlining Project Tiger’s landmark 1973 origins here.',
            'Showcases ecological maps, paw-print identification charts, anti-poaching history, and bird call guides.',
            'Enriches wildlife safaris with grounded conservation understanding.'
          ]
        },
        {
          name: 'Bandipur Eco-Craft Shop & Gundlupet Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Park gate souvenir shop offering wildlife photography books, cotton field tees, organic honey, and binoculars.',
            'Nearby Gundlupet town is famed as the flower bowl of Karnataka, glowing with marigold and sunflower farms.',
            'Authentic rural stop before climbing up toward Ooty or descending back to Mysuru.'
          ]
        }
      ]
    }
  ],
  'Kerala': [
    {
      city: 'Kochi',
      category: 'Heritage',
      bestSeason: 'Sep–Mar',
      recommendedDays: 3,
      lat: 9.9312,
      lng: 76.2673,
      overview: 'Kochi (Cochin), the historic "Queen of the Arabian Sea", unfolds across spice-scented heritage islands, Chinese fishing nets, and vibrant contemporary Ernakulam. Shaped by Arab, Portuguese, Dutch, Jewish, and British maritime trade, it is Kerala’s cultural and culinary gateway.',
      thoughts: 'Take the ₹6 public ferry across the harbor from Ernakulam to Fort Kochi instead of battling bridge traffic. Spend a full afternoon exploring Mattancherry lanes, indie art cafés, and evening Kathakali performances.',
      spots: [
        {
          name: 'Fort Kochi Chinese Fishing Nets',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Iconic cantilevered teak-and-bamboo fishing nets introduced by 14th-century Chinese traders from Kublai Khan’s court.',
            'Balanced with heavy stone counterweights and hauled rhythmically at dusk by teams of local fishermen.',
            'Silhouette views against the blazing Arabian Sea sunset remain Kerala’s most recognizable postcard image.'
          ]
        },
        {
          name: 'Mattancherry Palace (Dutch Palace)',
          type: 'Heritage & Fort',
          entryFeeInr: 5,
          avgDurationHrs: 1,
          points: [
            'Built by the Portuguese around 1555 and later renovated by the Dutch for the Rajas of Cochin.',
            'Houses some of India’s finest Kerala-style mural paintings depicting episodes from the Ramayana and Mahabharata.',
            'Traditional Nalukettu courtyard architecture showcases carved wooden ceilings, palanquins, and royal portraits.'
          ]
        },
        {
          name: 'St. Francis Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'India’s oldest surviving European church, originally erected in timber in 1503 by Portuguese Franciscans.',
            'Explorer Vasco da Gama was initially buried here in 1524 before his remains were shipped to Lisbon.',
            'Features historic hand-pulled cloth punkah fans suspended quietly across a cool lime-washed nave.'
          ]
        },
        {
          name: 'Paradesi Synagogue & Jew Town',
          type: 'Spiritual & Shrine',
          entryFeeInr: 10,
          avgDurationHrs: 1.5,
          points: [
            'Oldest active synagogue in the Commonwealth, constructed in 1568 by the Malabari and Sephardi Jewish communities.',
            'Dazzles with hand-painted blue-and-white Canton porcelain floor tiles, Belgian glass chandeliers, and brass oil lamps.',
            'Adjacent Jew Town alley brims with antique warehouses, pepper traders, and artisanal spice boutiques.'
          ]
        },
        {
          name: 'Ernakulathappan Shiva Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered traditional Kerala temple right in the heart of mainland Ernakulam beside Durbar Hall grounds.',
            'Dedicated to Lord Shiva facing west toward the Arabian Sea, showcasing ornate tiled roofs and copper-clad pillars.',
            'Hosts grand Panchavadyam percussion ensembles and caparisoned elephant processions during annual utsavam.'
          ]
        },
        {
          name: 'LuLu Mall Kochi',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'One of India’s largest and busiest shopping malls in Edappally spanning 225+ global and regional stores.',
            'Houses a massive hypermarket, ice-skating rink, 9-screen PVR multiplex, and diverse Malabar-to-global food court.',
            'Directly connected to the Kochi Metro station, making it effortless to pair with Fort Kochi heritage touring.'
          ]
        },
        {
          name: 'Marine Drive Promenade',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Breezy 3-km waterfront walkway facing the tranquil Vembanad backwaters right across from Willingdon Island.',
            'Highlighted by the arching Rainbow Bridge and lively sunset cruises departing every half hour.',
            'Beloved evening promenade dotted with local ice-cream carts, bakeries, and city skyline reflections.'
          ]
        },
        {
          name: 'Kerala Folklore Museum',
          type: 'Museum & Culture',
          entryFeeInr: 200,
          avgDurationHrs: 1.5,
          points: [
            'Three-storey architectural treasure built entirely from salvaged traditional Malabar, Cochin, and Travancore timber homes.',
            'Exhibits over 4,000 artifacts including Theyyam masks, antique bronzes, musical instruments, and bridal jewelry.',
            'Hosts an intimate upstairs theater staging classic Kathakali and Mohiniyattam showcases.'
          ]
        }
      ]
    },
    {
      city: 'Munnar',
      category: 'Hill Station',
      bestSeason: 'Sep–Mar',
      recommendedDays: 3,
      lat: 10.0889,
      lng: 77.0595,
      overview: 'Munnar rises to 1,600 metres at the confluence of three mountain streams in Kerala’s High Ranges, cloaked in impeccably trimmed emerald tea gardens. Once a British planters’ retreat, it shelters rare Nilgiri tahr, cloud-kissed shola forests, and Anamudi—South India’s tallest peak.',
      thoughts: 'Stay slightly outside town toward Suryanelli or Pallivasal for quieter misty mornings overlooking tea slopes. Book Eravikulam National Park tickets early online and carry a light rain jacket even in clear winter.',
      spots: [
        {
          name: 'Kolukkumalai & Kannan Devan Tea Estates',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Endless sculptural carpets of high-altitude tea bushes rippling dramatically over steep Western Ghats contours.',
            'Kolukkumalai on the Tamil Nadu border ranks among the world’s highest organic tea plantations at 2,170 metres.',
            'Sunrise jeep climbs reveal blazing horizons and crisp fragrant air scented by orthodox tea leaves.'
          ]
        },
        {
          name: 'Eravikulam National Park',
          type: 'Wildlife & Safari',
          entryFeeInr: 200,
          avgDurationHrs: 2.5,
          points: [
            'UNESCO-listed shola-grassland sanctuary safeguarding the largest surviving population of endangered Nilgiri tahr.',
            'Offers sweeping views of Anamudi (2,695 m), the highest mountain peak in India south of the Himalayas.',
            'Famous for the once-every-twelve-years mass flowering of blue Neelakurinji blossoms carpeting the hills.'
          ]
        },
        {
          name: 'Mattupetty Dam & Kundala Lake',
          type: 'Beach & Lake',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Mirror-calm mountain reservoir ringed by rolling eucalyptus groves and manicured dairy farm meadows.',
            'Popular spot for speedboating, pedal boats, and occasional early-morning sightings of wild elephant herds.',
            'Continues smoothly along scenic hillside bends to Echo Point and tranquil Kundala Lake.'
          ]
        },
        {
          name: 'KDHP Tea Museum (Nallathanni)',
          type: 'Museum & Culture',
          entryFeeInr: 125,
          avgDurationHrs: 1.5,
          points: [
            'Engaging heritage museum located inside a working colonial tea estate tracing Munnar’s planting history since 1876.',
            'Displays antique 1905 tea rollers, rail trolleys, botanical presses, and live orthodox processing demonstrations.',
            'Ends with a guided tasting session of freshly brewed green, white, and black high-range teas.'
          ]
        },
        {
          name: 'Top Station Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic 1,700-metre ridge on the Kerala–Tamil Nadu border that once anchored an aerial tea-cargo ropeway.',
            'Provides jaw-dropping vertical panoramas tumbling down into the misty Theni plains thousands of feet below.',
            'Best reached before 10:00 AM before thick afternoon cloud banks curtain the valley floor.'
          ]
        },
        {
          name: 'Subramanya Swamy Temple, Devikulam',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Revered hilltop Lord Murugan shrine nestled amidst lush spice gardens and swaying silver oaks near Munnar.',
            'Known for vibrant Thai Poosam devotion and serene bell-filled mornings above drifting mist.',
            'Provides a calm cultural pause between tea estate trails and scenic dam viewpoints.'
          ]
        },
        {
          name: 'Mount Carmel Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'First Roman Catholic church established in the High Ranges, built in 1898 by Scottish and European planters.',
            'Features crisp cream-and-timber architecture set on a gentle hillside overlooking Munnar town bazaar.',
            'Reflects the multicultural plantation heritage that shaped early hill-station life.'
          ]
        },
        {
          name: 'Munnar Town Market & KDHP Spice Outlet',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Bustling hill-station market serving as Munnar’s authentic shopping center for teas, chocolates, and spices.',
            'Pick up factory-fresh CTC and white teas, green cardamom, cinnamon bark, eucalyptus oil, and homemade dark chocolate.',
            'Stop for flaky Malabar parotta and hot cardamom chai after browsing the terraced lanes.'
          ]
        }
      ]
    },
    {
      city: 'Alappuzha',
      category: 'Nature',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 9.4981,
      lng: 76.3388,
      overview: 'Alappuzha (Alleppey), nicknamed the Venice of the East, weaves through a serene labyrinth of palm-lined canals, emerald paddy fields below sea level, and sweeping Vembanad Lake. It is the beating heart of Kerala’s iconic kettuvallam houseboat cruises and historic coir weaving.',
      thoughts: 'Take a dawn shikara canoe through narrow Kuttanad village canals where big houseboats cannot fit—it feels magical and costs a fraction. Choose eco-certified houseboats that anchor responsibly overnight.',
      spots: [
        {
          name: 'Alleppey Backwaters & Kettuvallam Cruise',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 4,
          points: [
            'Expansive network of serene lagoons, rivers, and canals connecting Vembanad Lake with Kuttanad’s "Rice Bowl of Kerala".',
            'Traditional thatched rice barges converted into wooden houseboats drift past Toddy shops, duck farms, and churches.',
            'Includes fresh banana-leaf Sadya lunches and pearl-spot fish (Karimeen Pollichathu) cooked onboard.'
          ]
        },
        {
          name: 'Alappuzha Beach & Historic Pier',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Wide golden Arabian Sea stretch anchored by the skeletal arches of a 150-year-old iron cargo pier.',
            'Backed by the 1862 red-and-white striped Alappuzha Lighthouse offering crisp panoramic coastal climbs.',
            'Vibrant evening promenade popular with families, fried snack carts, and sea-breeze walkers.'
          ]
        },
        {
          name: 'Ambalappuzha Sree Krishna Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Celebrated 15th-century Kerala-style temple famed for sweet creamy Ambalappuzha Palpayasam (milk rice pudding).',
            'Historic birthplace of Ottamthullal satirical solo dance-theater created by legendary poet Kunchan Nambiar.',
            'Showcases exquisite timber eaves, copper roofs, and deeply peaceful morning lamp-lit rituals.'
          ]
        },
        {
          name: 'Mullakkal Rajarajeswari Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Revered Goddess Durga shrine sitting right at the vibrant commercial core of Alappuzha town.',
            'Noted for its open-roofed sanctum allowing sunlight and rain directly onto the deity.',
            'Hosts the joyous eleven-day Mullakkal Chirappu festival illuminating town streets every December.'
          ]
        },
        {
          name: 'Pathiramanal Island',
          type: 'Wildlife & Safari',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Tranquil uninhabited 10-acre emerald islet nestled inside Vembanad Lake accessible solely by boat.',
            'Haven for over 90 species of resident waterbirds and 50 winter migrants arriving from distant regions.',
            'Lush shaded pathways wind beneath giant banyans, mangroves, and whistling kingfishers.'
          ]
        },
        {
          name: 'International Coir Museum',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 1,
          points: [
            'Well-curated museum celebrating Alappuzha’s centuries-old coconut-fibre industry that shaped its global trade.',
            'Demonstrates traditional hand-spinning ratt wheels alongside modern dyed mats, geotextiles, and sculpture.',
            'Includes a gift counter with authentic handwoven coir rugs and biodegradable crafts.'
          ]
        },
        {
          name: 'Revi Karunakaran Memorial Museum',
          type: 'Museum & Culture',
          entryFeeInr: 150,
          avgDurationHrs: 1,
          points: [
            'Grand private classical mansion housing an astonishing family collection of Swarovski crystals, ivory, and jade.',
            'Showcases Tanjore paintings, vintage porcelain, and rare European artifacts gathered by coir-industry pioneers.',
            'Quiet, impeccably air-conditioned gem tucked along the leafy canal-side approach to the beach.'
          ]
        },
        {
          name: 'Mullakkal Street & Travancore Palace Coir Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Alappuzha’s bustling main shopping thoroughfare encircling the central temple precinct.',
            'Best spot for authentic Kasavu mundu/sarees, coir doormats, banana chips fried in coconut oil, and spices.',
            'Local bakeries serve warm plum cake, flaky puffs, and freshly brewed South Indian filter coffee.'
          ]
        }
      ]
    },
    {
      city: 'Wayanad',
      category: 'Nature',
      bestSeason: 'Oct–May',
      recommendedDays: 3,
      lat: 11.6854,
      lng: 76.1320,
      overview: 'Wayanad is a misty highland plateau in northern Kerala blessed with primeval rainforests, prehistoric rock carvings, emerald spice estates, and abundant wildlife sanctuaries. Bordering Karnataka and Tamil Nadu, it rewards slow travelers with waterfalls, bamboo bridges, and rich indigenous culture.',
      thoughts: 'Climb Edakkal Caves first thing in the morning before queues snake up the narrow rocky cleft. Hire a local guide to learn about Kurichia and Paniya tribal history and spot Malabar whistling thrushes.',
      spots: [
        {
          name: 'Edakkal Caves',
          type: 'Face of the City',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Pair of dramatic natural rock fissures on Ambukuthi Hill safeguarding Neolithic petroglyphs dating to 6000 BCE.',
            'Carvings depict ancient human figures, hunting symbols, wheeled carts, and animals rare in South India.',
            'A brisk uphill trek and iron-stair climb reward hikers with sweeping valley views over coffee slopes.'
          ]
        },
        {
          name: 'Banasura Sagar Dam',
          type: 'Beach & Lake',
          entryFeeInr: 40,
          avgDurationHrs: 2,
          points: [
            'India’s largest earthen dam and Asia’s second-largest, cradling a shimmering island-dotted highland reservoir.',
            'Framed boldly by towering Banasura Peak, one of Wayanad’s most dramatic trekking silhouettes.',
            'Offers thrilling speedboats, scenic lakeside walkways, and sweeping photography platforms.'
          ]
        },
        {
          name: 'Thirunelli Maha Vishnu Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Ancient 1,000-year-old granite forest temple nestled deep beneath the mist-cloaked Brahmagiri hills.',
            'Often nicknamed Kashi of the South for sacred Papanasini mountain stream rituals honoring ancestors.',
            'Surrounded by thirty sturdy granite colonnade pillars and whisper-quiet bamboo woods.'
          ]
        },
        {
          name: 'Soochipara Falls (Sentinel Rock)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 80,
          avgDurationHrs: 2,
          points: [
            'Roaring three-tiered waterfall plunging up to 200 metres down sheer granite cliffs into a forest plunge pool.',
            'Reached by a scenic 20-minute downhill trail weaving through dense evergreen woodland and spice groves.',
            'Especially dramatic immediately following monsoon rains from August through December.'
          ]
        },
        {
          name: 'Wayanad Wildlife Sanctuary (Muthanga / Tholpetty)',
          type: 'Wildlife & Safari',
          entryFeeInr: 200,
          avgDurationHrs: 2.5,
          points: [
            'Integral Nilgiri Biosphere corridor teeming with wild elephants, spotted deer, gaur, peacocks, and occasional tigers.',
            'Early morning guided jeep drives wind calmly along damp forest tracks beside reed-fringed watering holes.',
            'Less crowded alternative to Bandipur offering lush rainforest ambiance.'
          ]
        },
        {
          name: 'Pookode Lake & Kuruva Island',
          type: 'Nature & Viewpoint',
          entryFeeInr: 40,
          avgDurationHrs: 2,
          points: [
            'Freshwater natural lake shaped loosely like India’s map, ringed by shaded canopy trails and pedal boats.',
            'Nearby Kuruva Island forms a tranquil 950-acre uninhabited river delta explored on bamboo rafts.',
            'Both showcase Wayanad’s signature lush greenery and crisp cool highland air.'
          ]
        },
        {
          name: 'Wayanad Heritage Museum, Ambalavayal',
          type: 'Museum & Culture',
          entryFeeInr: 30,
          avgDurationHrs: 1,
          points: [
            'Thoughtfully organized archaeological museum exhibiting megalithic hero stones, terracotta pots, and hunting tools.',
            'Devoted galleries trace Wayanad’s tribal artistry, musical instruments, and historic spice trade.',
            'An insightful air-cooled stop conveniently close to Edakkal Caves.'
          ]
        },
        {
          name: 'Kalpetta & Sulthan Bathery Spice Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Primary highland town bazaars anchoring Wayanad’s commerce in organic spices, bamboo goods, and coffee.',
            'Stock up on authentic wild stingless-bee honey, black pepper, nutmeg, bamboo rice, and handmade soaps.',
            'Pair browsing with crispy Malabar snacks and traditional banana-leaf meals at local cafés.'
          ]
        }
      ]
    },
    {
      city: 'Thiruvananthapuram',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 8.5241,
      lng: 76.9366,
      overview: 'Thiruvananthapuram (Trivandrum), Kerala’s serene leafy capital, balances royal Travancore grandeur, ancient pilgrimage tradition, and breezy Arabian Sea beaches. It is celebrated for the opulent Padmanabhaswamy Temple, acclaimed museums, and classical Carnatic heritage.',
      thoughts: 'Men must wear a traditional mundu (available to rent right outside) and women saree or salwar kameez for Padmanabhaswamy Temple—leave phones locked in your hotel or cloakroom. Pair a morning shrine visit with sunset cliffs at Kovalam.',
      spots: [
        {
          name: 'Sree Padmanabhaswamy Temple',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Monumental Dravidian-Kerala temple famed for its soaring gilded seven-storey gopuram and granite corridor.',
            'Enshrines Lord Vishnu reclining on the five-hooded serpent Anantha, viewed through three consecutive doors.',
            'Widely regarded as the world’s wealthiest temple complex following discoveries of historic royal treasure vaults.'
          ]
        },
        {
          name: 'Napier Museum & Sree Chitra Art Gallery',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 2,
          points: [
            'Stunning 1880 Indo-Saracenic red-and-cream museum designed by Robert Chisholm with natural air-cooling.',
            'Displays antique Chola bronzes, temple chariots, ivory carvings, and shadow-puppetry collections.',
            'Adjacent Sree Chitra Art Gallery safeguards prized original canvases by Raja Ravi Varma and Nicholas Roerich.'
          ]
        },
        {
          name: 'Kovalam Lighthouse Beach',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'World-famous crescent bay 16 km south anchored by the candy-striped 1972 Vizhinjam Lighthouse headland.',
            'Calm gentle surf makes it ideal for swimming, beginner surf lessons, and beachfront seafood dinners.',
            'Climb the lighthouse tower for glorious sweeping views spanning Hawa and Samudra beaches.'
          ]
        },
        {
          name: 'Attukal Bhagavathy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered goddess shrine nicknamed the "Sabarimala of Women", honored with deep devotion across southern Kerala.',
            'Sets Guinness World Records annually during Attukal Pongala when millions of women cook sweet offerings on open streets.',
            'Features vividly sculpted mythological stucco panels across its towering colorful facade.'
          ]
        },
        {
          name: 'Poovar Island Backwaters',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Rare estuary south of Kovalam where emerald river canals, golden sandbar beach, and sea meet seamlessly.',
            'Shaded mangrove boat rides glide past kingfishers, floating restaurants, and tranquil coconut lagoons.',
            'Unspoiled sunset escape far calmer than mainland city beaches.'
          ]
        },
        {
          name: 'Kuthira Malika Palace Museum',
          type: 'Heritage & Fort',
          entryFeeInr: 60,
          avgDurationHrs: 1,
          points: [
            'Graceful 1840s Travancore royal mansion named for 122 carved wooden horses supporting its sloping tiled eaves.',
            'Home of composer-king Swathi Thirunal, showcasing rosewood ceilings, Belgian mirrors, and royal armor.',
            'Guided tours stroll gently through airy courtyards radiating old-world Malabar sophistication.'
          ]
        },
        {
          name: 'LuLu Mall Thiruvananthapuram',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Flagship 2-million-sq-ft shopping destination near Akkulam hosting 300+ global and Indian retail brands.',
            'Includes Kerala’s largest indoor family entertainment arena, 12-screen multiplex, and sweeping food court.',
            'Easy highway stop on the way to or from the international airport and Kovalam.'
          ]
        },
        {
          name: 'Chalai Market',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic 2-km linear heritage bazaar founded in the late 18th century right outside the East Fort gate.',
            'Sells gleaming brassware, gold jewelry, Kasavu sarees, banana chips, fresh spices, and ripe plantains.',
            'One of Kerala’s most atmospheric living markets for authentic local color and street snacks.'
          ]
        }
      ]
    },
    {
      city: 'Varkala',
      category: 'Beach',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 8.7379,
      lng: 76.7163,
      overview: 'Varkala stands apart along India’s coast with soaring rust-red laterite cliffs dropping straight into the sparkling Arabian Sea. Combining a 2,000-year-old hilltop pilgrimage temple with laid-back cliffside cafés, yoga shalas, and golden beaches, it is southern Kerala’s chicest coastal escape.',
      thoughts: 'Spend mornings surfing or walking empty Black Beach before heat rises, then claim a cliff-edge café seat by 5:30 PM for blazing crimson sunsets. Check out quiet Kappil backwaters just 7 km north.',
      spots: [
        {
          name: 'Varkala Cliff & Papanasam Beach',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Dramatic 15-metre Cenozoic sedimentary cliff promenade—designated a National Geological Monument of India.',
            'Car-free footpath atop the ridge hosts artisanal boutiques, breezy seafood grills, Ayurvedic spas, and yoga decks.',
            'Below lies sacred Papanasam Beach where natural mineral springs trickle gently beside golden rolling surf.'
          ]
        },
        {
          name: 'Janardanaswamy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient 2,000-year-old Lord Vishnu shrine perched peacefully on a shady hill overlooking Papanasam shore.',
            'Revered as a major southern pilgrimage site nicknamed Dakshina Kashi with an enormous antique bell gifted by Dutch sailors.',
            'Traditional sloping red-tiled Kerala architecture blends gracefully into surrounding sacred banyan trees.'
          ]
        },
        {
          name: 'Sivagiri Mutt',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Serene hilltop ashram and pilgrimage center established by revered social reformer and philosopher Sree Narayana Guru.',
            'Includes the striking white tiered octagonal samadhi shrine surrounded by peaceful landscaped hillsides.',
            'Draws lakhs of yellow-clad devotees every December during the annual Sivagiri Pilgrimage.'
          ]
        },
        {
          name: 'Kappil Beach & Backwaters',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Picturesque coastal strip 7 km north where a slim asphalt road separates calm Edava-Nadayara lake from ocean surf.',
            'Offers peaceful kayaking, unspoiled sunset sandbars, and sweeping views from the nearby Pozhikkara ridge.',
            'Much quieter than the main cliff, ideal for relaxed cycling or scooter rides.'
          ]
        },
        {
          name: 'Anjengo Fort (Anchuthengu)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic 1695 British East India Company laterite trading fort set on a slim palm-lined peninsula 12 km south.',
            'Backed by a dramatic black-and-white striped lighthouse climbing to sweeping views of sea and backwater.',
            'Atmospheric mossy walls echo with early colonial Malabar maritime history.'
          ]
        },
        {
          name: 'Jatayu Earth’s Center (Day Excursion)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 550,
          avgDurationHrs: 2.5,
          points: [
            'World’s largest bird sculpture—200 feet long—perched dramatically atop Chadayamangalam rocky hill 28 km inland.',
            'Accessed via thrilling aerial cable car unfolding sweeping panoramic vistas of Kollam’s forested plains.',
            'Honors the noble Ramayana eagle Jatayu with eco-trails, viewpoint decks, and zip-lining.'
          ]
        },
        {
          name: 'Black Beach & Thiruvambadi Cove',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Smaller secluded bay tucked north of the main cliff characterized by striking dark mineral sand patches.',
            'Popular with beginner surfers, morning runners, and travelers seeking peaceful hammocks away from busier terraces.',
            'Framed cleanly by jutting laterite rock ledges ideal for sunrise photography.'
          ]
        },
        {
          name: 'North Cliff Boutique Lane & Temple Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Colorful open-air pedestrian lane replacing traditional malls with bohemian fashion, silver jewelry, and craft stores.',
            'Sells Tibetan singing bowls, hand-printed linen shirts, Ayurvedic herbal oils, spices, and brass temple lamps.',
            'Pairs effortlessly with fresh catch-of-the-day charcoal-grilled seafood right along the edge.'
          ]
        }
      ]
    },
    {
      city: 'Kumarakom',
      category: 'Nature',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 9.6175,
      lng: 76.4301,
      overview: 'Kumarakom is an idyllic cluster of emerald mangrove islands tucked on the eastern rim of Vembanad Lake, Kerala’s largest freshwater lagoon. Renowned for luxury heritage lakeside resorts, slow houseboat horizons, and a celebrated bird sanctuary, it embodies timeless backwater calm.',
      thoughts: 'Enter the Kumarakom Bird Sanctuary right at 6:30 AM opening when egrets, darters, and winter Siberian ducks fill the canopy with morning song. Pair an unhurried Ayurvedic massage with a sunset canoe glide.',
      spots: [
        {
          name: 'Vembanad Lake Backwater Cruise',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Sprawling palm-fringed inland lagoon stretching over 96 km, forming the majestic centerpiece of Kerala backwaters.',
            'Wide glassy water expanses deliver breathtaking unobstructed sunsets from kettuvallams and wooden shikaras.',
            'Quiet fishing villages along the banks offer genuine glimpses of traditional lime-shell and pearl-spot livelihoods.'
          ]
        },
        {
          name: 'Kumarakom Bird Sanctuary',
          type: 'Wildlife & Safari',
          entryFeeInr: 100,
          avgDurationHrs: 2,
          points: [
            'Lush 14-acre mangrove and swamp sanctuary welcoming thousands of resident and migratory avian species.',
            'Spot herons, kingfishers, owls, brahminy kites, water ducks, and winter Siberian storks along raised dirt trails.',
            'Includes wooden lakeside watchtowers offering serene panoramic views across Vembanad reeds.'
          ]
        },
        {
          name: 'Thirunakkara Mahadeva Temple, Kottayam',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Celebrated 16th-century Shiva temple 16 km east famed for striking traditional Kerala fresco murals.',
            'Features a graceful copper-sheet roof, vibrant temple festival stage (Koothambalam), and serene courtyard tank.',
            'A treasured architectural landmark of central Travancore craftsmanship.'
          ]
        },
        {
          name: 'Vaikom Mahadeva Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'One of Kerala’s oldest and grandest Shiva shrines, historically famous for the landmark 1924 Vaikom Satyagraha.',
            'Its monumental oval-shaped sanctum and expansive eight-acre compound radiate deep spiritual gravity.',
            'Known locally as the Kashi of the South with sacred lamp-lit evening rituals.'
          ]
        },
        {
          name: 'Bay Island Driftwood Museum',
          type: 'Museum & Culture',
          entryFeeInr: 50,
          avgDurationHrs: 1,
          points: [
            'One-of-a-kind whimsical museum showcasing intricate sculptures shaped naturally by ocean currents and weathered roots.',
            'Curated over decades by a passionate local collector celebrating organic coastal beauty and creativity.',
            'Compact, quirky indoor break during warm midday tropical showers.'
          ]
        },
        {
          name: 'Aruvikkuzhi Waterfalls (Nearby Excursion)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Cascading series of gentle rock pools dropping 100 feet through shady rubber plantations east of Kottayam.',
            'Quiet scenic retreat ideal for post-monsoon forest strolls and relaxed photography.',
            'Surrounded by misty hillside bends showcasing classic central Kerala village life.'
          ]
        },
        {
          name: 'St. Mary’s Forane Church, Kudamaloor / Valiapally',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Historic 1550 Knanaya Christian church in nearby Kottayam celebrated for exquisite Persian stone crosses.',
            'Interior boasts vivid traditional murals harmoniously blending Syrian liturgy with Kerala architectural motifs.',
            'Underscores the region’s centuries-old multi-faith coastal heritage.'
          ]
        },
        {
          name: 'Kumarakom Market & Kottayam High Street',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Village market strip alongside nearby Kottayam’s vibrant retail street serving authentic Kerala goods.',
            'Shop for handloom Kasavu sarees, rubber-wood kitchenware, fresh cardamom, coconut oil, and banana chips.',
            'Stop at local toddy-free family kitchens for steaming appam, fish molee, and rich Malabar coffee.'
          ]
        }
      ]
    },
    {
      city: 'Kozhikode',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 11.2588,
      lng: 75.7804,
      overview: 'Kozhikode (Calicut) is the legendary historic spice port where Vasco da Gama landed in 1498 and UNESCO’s first Indian City of Literature. Warm Malabar hospitality, wooden dhow boatyards, golden sunset beaches, and unrivaled biryani and halwa make it Kerala’s culinary capital.',
      thoughts: 'Queue willingly at Paragon for Malabar biryani and fish mango curry, then stroll Sweet Meat Street for glossy Kozhikodan halwa in every imaginable flavor. Visit Beypore boatyards early morning to see artisans hand-build massive wooden urus.',
      spots: [
        {
          name: 'Kozhikode Beach & Old Piers',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Wide soulful Arabian Sea shoreline anchored by weathered iron piers jutting nostalgically into golden surf.',
            'Celebrated for fiery sunset walks, lively evening snack stalls serving kallummakkaya (mussels), and warm breezes.',
            'Backed by heritage colonial lighthouses, Marine Aquarium, and broad pedestrian promenades.'
          ]
        },
        {
          name: 'Beypore Port & Uru Boatyard',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Ancient 1,500-year-old shipbuilding yard famous for gigantic handcrafted wooden Arabian dhows ("urus").',
            'Master Khalasi craftsmen construct vessels purely from teak without blueprints or modern metallic nails.',
            'Pair boatyard viewing with a crisp 2-km sunset walk along the stone breakwater extending into the sea.'
          ]
        },
        {
          name: 'Tali Maha Shiva Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Distinguished 14th-century Zamorin royal temple crafted seamlessly from laterite, granite, and carved teak.',
            'Home to the historic annual Revathi Pattathanam scholarly assembly honoring literature and philosophy.',
            'Lies tucked peacefully beside a broad lotus pond moments from busy downtown avenues.'
          ]
        },
        {
          name: 'Mishkal Mosque, Kuttichira',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Extraordinary four-storey 14th-century timber mosque echoing classic Kerala temple roof carpentry without minarets.',
            'Commissioned by wealthy Arab merchant Nakhuda Mishkal and painstakingly restored after 16th-century Portuguese raids.',
            'Stands proudly in historic Kuttichira quarter beside an expansive brick community tank.'
          ]
        },
        {
          name: 'Kappad Beach',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Tranquil Blue Flag-certified coastal stretch 16 km north where Vasco da Gama stepped ashore in May 1498.',
            'A weathered stone plaque marks the historic turning point in world spice trade and maritime history.',
            'Clean rocky headlands and swaying coconut groves invite unhurried barefoot strolls.'
          ]
        },
        {
          name: 'HiLITE Mall Kozhikode',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'North Kerala’s premier shopping and lifestyle destination along the Thondayad bypass corridor.',
            'Houses leading global apparel brands, multiplex cinema, gaming zone, and spacious contemporary dining.',
            'Sleek air-conditioned hub balancing old-town heritage streets and coastal excursions.'
          ]
        },
        {
          name: 'Pazhassi Raja Museum & Art Gallery',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 1,
          points: [
            'Hilltop colonial bungalow honoring Malabar’s freedom hero Kerala Varma Pazhassi Raja.',
            'Displays antique mural reproductions, megalithic burial urns, bronze idols, and historic coins.',
            'Adjacent Krishna Menon gallery showcases iconic Raja Ravi Varma works in quiet breezy rooms.'
          ]
        },
        {
          name: 'SM Street (Mitai Theruvu)',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Pedestrianized centuries-old "Sweet Meat Street" brimming with colorful Kozhikodan halwa shops and bakeries.',
            'Stock up on banana chips, black halwa, spices, handloom textiles, and warm Sulaimani spiced tea.',
            'Beating pulse of Malabar hospitality that stays sparkling and lively long past sunset.'
          ]
        }
      ]
    },
    {
      city: 'Thekkady',
      category: 'Wildlife',
      bestSeason: 'Sep–Mar',
      recommendedDays: 2,
      lat: 9.6031,
      lng: 77.1615,
      overview: 'Thekkady wraps around the shimmering forested reservoir of Periyar Tiger Reserve high in Kerala’s Cardamom Hills. Celebrated for boat safaris gliding past wild elephant herds, fragrant spice gardens, and vibrant martial-art Kalaripayattu stages, it is South India’s richest highland wilderness town.',
      thoughts: 'Book the first morning 7:30 AM Periyar lake boat slot online to beat crowds and catch crisp mist rising off flooded tree stumps. Stay on the Kumily fringe to walk directly to evening Kathakali and Kalari shows.',
      spots: [
        {
          name: 'Periyar Lake Boat Safari',
          type: 'Face of the City',
          entryFeeInr: 300,
          avgDurationHrs: 2,
          points: [
            'Signature scenic double-decker boat cruise inside Periyar Tiger Reserve across a dramatic submerged forest lake.',
            'Offers safe close-up sightings of wild Asian elephants, sambar deer, wild boar, otters, and basking birds along banks.',
            'Skeletal dead tree trunks rising through glassy dawn mist create eerie, iconic wildlife photography.'
          ]
        },
        {
          name: 'Periyar Guided Jungle Nature Walk',
          type: 'Wildlife & Safari',
          entryFeeInr: 400,
          avgDurationHrs: 3,
          points: [
            'Small-group forest trek led by trained indigenous tribal guides along tranquil buffer-zone trails.',
            'Highlights Malabar giant squirrels, hornbills, medicinal orchids, pugmarks, and rich rainforest acoustics.',
            'Supports award-winning community-based eco-tourism protecting the reserve’s fragile boundaries.'
          ]
        },
        {
          name: 'Abraham’s Spice Garden & Kumily Estates',
          type: 'Nature & Viewpoint',
          entryFeeInr: 200,
          avgDurationHrs: 1.5,
          points: [
            'Lush organic family plantation cultivating green cardamom, black pepper, vanilla, clove, nutmeg, and cinnamon.',
            'Passionate guided tours explain traditional Ayurvedic uses, pollination, and sun-drying craft.',
            'Gives authentic sensory insight into why Kerala earned its ancient title as the Spice Coast.'
          ]
        },
        {
          name: 'Mangala Devi Kannagi Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Ancient 1,000-year-old Pandya-style granite forest shrine sitting at 1,337 metres on the Tamil Nadu border.',
            'Opens broadly during annual Chitra Pournami festival; off-season entry requires special forest department jeep permit.',
            'Rewards visitors with extraordinary 360-degree views tumbling across both Kerala hills and Tamil plains.'
          ]
        },
        {
          name: 'Kadathanadan Kalari & Kathakali Centre',
          type: 'Museum & Culture',
          entryFeeInr: 300,
          avgDurationHrs: 2,
          points: [
            'Acclaimed cultural arena staging evening demonstrations of Kalaripayattu—one of the world’s oldest martial arts.',
            'Watch sword-and-shield agility from an elevated viewing gallery around a traditional sunken earthen pit.',
            'Followed seamlessly by vivid Kathakali dance-drama preceded by open green-room facial makeup sessions.'
          ]
        },
        {
          name: 'Murikkady & Chellarkovil Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Breathtaking cliff-edge ridge overlooking cascading seasonal waterfalls and sprawling Tamil Nadu coconut plains.',
            'Surrounded by manicured tea, coffee, and pepper farms drenched in crisp mountain breeze.',
            'A quiet scenic contrast right off the main Kumily town loop.'
          ]
        },
        {
          name: 'St. George Orthodox Church / Subramanya Shrine, Kumily',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Welcoming hilltop shrines serving Kumily’s close-knit Tamil and Malayalam spice-farming communities.',
            'Reflects the distinctive cultural blend that thrives effortlessly along Kerala’s eastern hill border.',
            'Quiet morning bell chime atmosphere moments from town cafés.'
          ]
        },
        {
          name: 'Kumily Spice Bazaar & Eco-Shop',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Fragrant main town shopping strip lined with cooperative spice merchants, tea stalls, and craft emporiums.',
            'Pick up fresh bold green cardamom, Tellicherry peppercorns, wild forest honey, cloves, and homemade chocolates.',
            'Ask vendors for vacuum-sealed bags to preserve aroma effortlessly during travel.'
          ]
        }
      ]
    },
    {
      city: 'Thrissur',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 10.5276,
      lng: 76.2144,
      overview: 'Thrissur is Kerala’s exuberant cultural capital, famous worldwide for its thunderous Pooram festival of golden-caparisoned elephants and sweeping percussion orchestras. Framed by the majestic Vadakkunnathan Temple and thunderous Athirappilly Falls nearby, it radiates timeless artistry and warmth.',
      thoughts: 'Walk clockwise around Thekkinkadu Maidan beneath massive banyans to soak in daily town rhythm. Reserve a full scenic half-day to drive up to Athirappilly and Vazhachal waterfalls right after monsoon rains.',
      spots: [
        {
          name: 'Vadakkunnathan Temple (UNESCO Recognition)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Monumental 9-acre classical Kerala temple standing atop a green hillock anchoring the circular center of Thrissur.',
            'Awarded UNESCO Asia-Pacific Heritage conservation honors for exquisite timber-and-copper architecture and murals.',
            'Serves as the awe-inspiring backdrop for the iconic annual Thrissur Pooram elephant spectacle.'
          ]
        },
        {
          name: 'Athirappilly Waterfalls (Day Excursion)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 50,
          avgDurationHrs: 2.5,
          points: [
            'Kerala’s largest and most cinematic waterfall plunging 80 feet wide across sheer Sholayar rainforest cliffs.',
            'Frequently nicknamed the Niagara of India and famed filming backdrop for classic Indian cinema.',
            'Surrounded by rich hornbill habitat and paired smoothly with upstream Vazhachal rapids.'
          ]
        },
        {
          name: 'Guruvayur Sri Krishna Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'One of South India’s holiest pilgrimage shrines, 29 km northwest, drawing millions for morning Nirmalyam darshan.',
            'Renowned as Dwarka of the South, illuminated after dusk by thousands of brass oil lamps across outer walls.',
            'Adjacent Punnathur Kotta sanctuary shelters dozens of temple elephants donated by devotees.'
          ]
        },
        {
          name: 'Our Lady of Dolours Basilica (Puthanpally)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Soaring white Indo-Gothic basilica boasting the tallest church tower in Asia at 260 feet.',
            'Completed in 1940 with luminous stained-glass nave windows, fifteen marble altars, and airy acoustic vaults.',
            'Showcases Thrissur’s deep historic harmony among Hindu, Christian, and Muslim communities.'
          ]
        },
        {
          name: 'Sakthan Thampuran Palace Museum',
          type: 'Museum & Culture',
          entryFeeInr: 30,
          avgDurationHrs: 1.5,
          points: [
            'Graceful 1795 Dutch-Kerala palace home of the visionary ruler who founded modern Thrissur and its Pooram festival.',
            'Exhibits bronze weapons, granite hero stones, royal coins, household vessels, and lush heritage gardens.',
            'Quiet shaded retreat just north of the central Swaraj Round.'
          ]
        },
        {
          name: 'Punnathur Kotta Elephant Sanctuary',
          type: 'Wildlife & Safari',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Historic 10-acre walled estate outside Guruvayur serving as care ground for the temple’s ceremonial elephants.',
            'Visitors observe feeding, grooming, and veterinary care routines from respectful perimeter barriers.',
            'Provides a rare window into deep cultural traditions linking temples and elephants across Kerala.'
          ]
        },
        {
          name: 'Sobha City Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Contemporary upscale shopping destination at Puzhakkal offering global apparel, multiplex screens, and eateries.',
            'Modern air-conditioned break alongside Thrissur’s famed traditional gold-jewelry boulevards.',
            'Clean family-friendly complex right along the Guruvayur highway approach.'
          ]
        },
        {
          name: 'Swaraj Round & Gold/Silk Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Famous circular high street encircling Thekkinkadu Maidan, celebrated as South India’s gold-and-jewellery capital.',
            'Also bustling with traditional Kasavu saree emporiums, crisp Kerala banana chips, and warm Malabar sweets.',
            'Stops for rich filter coffee and flaky puffs make evening rounds unforgettable.'
          ]
        }
      ]
    }
  ],
  'Puducherry': [
    {
      city: 'White Town',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 11.9338,
      lng: 79.8356,
      overview: 'White Town (Ville Blanche) is Puducherry’s iconic former French Quarter, laid out in neat tree-lined boulevards bathed in mustard-yellow colonial villas, bougainvillea walls, and chic bakeries. Quiet coastal lanes weave between historic churches, artisan boutiques, and the calm Bay of Bengal promenade.',
      thoughts: 'Rent a bicycle at 7:00 AM to photograph Rue Romain Rolland and Rue de la Marine before parked cars crowd the pastel facades. Grab flaky almond croissants at Baker Street and end evenings walking seaside.',
      spots: [
        {
          name: 'Rue Romain Rolland & French Colonial Quarter',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Picturesque grid of sunlit ochre and white mansions sporting arched shuttered windows and wrought-iron balconies.',
            'Lush magenta bougainvillea cascades down historic compound walls housing boutique hotels and indie studios.',
            'Showcases India’s best-preserved Franco-Tamil urban architectural heritage.'
          ]
        },
        {
          name: 'Sri Aurobindo Ashram',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Serene spiritual community founded in 1926 by philosopher-yogi Sri Aurobindo and Mirra Alfassa ("The Mother").',
            'Centered around the flower-bedecked white marble Samadhi shaded beneath a fragrant frangipani tree.',
            'Strict silence is observed inside the courtyard, inviting deep contemplation and calm.'
          ]
        },
        {
          name: 'Manakula Vinayagar Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered 500-year-old Lord Ganesha shrine standing gracefully in the heart of White Town just behind the Ashram.',
            'Dazzles with a gleaming gold-plated chariot, vivid ceiling frescoes of 40 Ganesha forms, and brass oil lamps.',
            'Provides vibrant living Tamil spiritual contrast amid quiet French-named streets.'
          ]
        },
        {
          name: 'Our Lady of Angels Church (Eglise de Notre Dame des Anges)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Coral-pink Greco-Roman colonial church completed in 1855 directly facing the Bay of Bengal on Rue Dumas.',
            'Noted for its limestone mortar blended with egg whites, marble altar, and serene twin belfries.',
            'Houses a rare oil painting of Our Lady of the Assumption gifted by Emperor Napoleon III.'
          ]
        },
        {
          name: 'Pondicherry Museum',
          type: 'Museum & Culture',
          entryFeeInr: 10,
          avgDurationHrs: 1.5,
          points: [
            'Compact heritage museum inside Bharathi Park safeguarding priceless Pallava and Chola bronze sculptures.',
            'Displays excavated Roman amphorae from Arikamedu alongside antique French colonial furniture and palanquins.',
            'Essential stop to understand Puducherry’s remarkable global trade history.'
          ]
        },
        {
          name: 'Bharathi Park (Government Park)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Shady manicured green square centered around the gleaming white neoclassical Aayi Mandapam monument.',
            'Ringed by Raj Nivas governor’s residence, historic legislative buildings, and old colonial cannons.',
            'A breezy leafy pause between walking tours and café stops.'
          ]
        },
        {
          name: 'Cluny Embroidery Centre & Mission Street Boutiques',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Heritage French villa workshops and Mission Street boutiques serving as White Town’s signature shopping hub.',
            'Famed for fine hand-embroidered linens, leather goods, scented soy candles, ceramics, and organic perfumes.',
            'Pair browsing with specialty chocolate bars and handmade paper stationery from Ashram studios.'
          ]
        },
        {
          name: 'Rue Suffren Café & Bakery Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'White Town’s gourmet heart lined with courtyard cafés serving wood-fired pizzas, crepes, and artisan coffee.',
            'Iconic spots like Coromandel Cafe, Baker Street, and Cafe des Arts celebrate Franco-Tamil fusion plates.',
            'Lush walled gardens make afternoon lingering irresistible.'
          ]
        }
      ]
    },
    {
      city: 'Auroville',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 12.0069,
      lng: 79.8107,
      overview: 'Auroville is an internationally recognized experimental township founded in 1968 by Mirra Alfassa as a universal city of human unity, peace, and sustainable living. Set amid restored dry-evergreen forests just north of Puducherry, it revolves harmoniously around the shimmering golden Matrimandir sphere.',
      thoughts: 'Book free Matrimandir inner-chamber viewing well in advance through Auroville’s official website; walk-ins only receive access to the distant viewpoint garden. Rent a bicycle or scooter to explore organic cafés, pottery studios, and shaded dirt trails.',
      spots: [
        {
          name: 'Matrimandir & Viewing Point',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Extraordinary golden-disc geodesic sphere soaring at the exact spiritual heart of Auroville township.',
            'Clad in 1,415 gleaming convex gold-leaf discs reflecting intense South Indian sunlight across manicured peace lawns.',
            'Inside waits a hushed pure-white marble inner chamber lit solely by a single sunbeam hitting a crystal globe.'
          ]
        },
        {
          name: 'Savitri Bhavan',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Tranquil study and exhibition center dedicated to Sri Aurobindo’s epic spiritual poem "Savitri".',
            'Hosts large painted murals, architectural models of Auroville’s original Galaxy plan, and calm reading halls.',
            'Regular talks and art displays provide clear grounding in the township’s founding philosophy.'
          ]
        },
        {
          name: 'Sadhana Forest',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Inspiring volunteer-run reforestation project transforming severely eroded wasteland back into lush tropical dry forest.',
            'Demonstrates rainwater harvesting, zero-waste eco-huts, solar kitchens, and vegan community meals.',
            'Friday evening eco-tours and outdoor film nights welcome curious global visitors.'
          ]
        },
        {
          name: 'Auroville Botanical Gardens',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '50-acre living conservation garden preserving rare native Tropical Dry Evergreen Forest plant species.',
            'Features quiet themed walking paths, a butterfly conservatory, nursery, and educational arboretum.',
            'Peaceful green immersion ideal for morning birding and slow photography.'
          ]
        },
        {
          name: 'Irumbai Shiva Temple (Nearby Heritage)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Ancient Chola-era granite temple located right on the western fringe of the Auroville greenbelt.',
            'Rich in historic Tamil inscriptions and celebrated locally for its serene evening pradakshina walk.',
            'Connects modern experimental township life gracefully with centuries-old regional spirituality.'
          ]
        },
        {
          name: 'Auroville Visitors Centre Boutiques',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Shaded architectural complex serving as Auroville’s iconic open-air retail and craft plaza.',
            'Showcases renowned community brands offering handmade incense (Maroma), natural skincare, linen clothes, and pottery.',
            'Every purchase directly supports sustainable township workshops and local artisan employment.'
          ]
        },
        {
          name: 'Solar Kitchen & Auroville Bakery',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Landmark community cafeteria powered partially by a massive rooftop solar bowl concentrating steam for cooking.',
            'Nearby Bread & Chocolate and Marc’s Café draw food lovers for sourdough, bean-to-bar chocolate, and roasted coffee.',
            'Exemplifies Auroville’s famed farm-to-table organic culinary culture.'
          ]
        },
        {
          name: 'Youth Center & Sound Garden (Svaram)',
          type: 'Museum & Culture',
          entryFeeInr: 150,
          avgDurationHrs: 1.5,
          points: [
            'Innovative outdoor acoustic research park filled with interactive handmade chimes, stone lithophones, and drums.',
            'Visitors play harmonic instruments designed for music therapy, meditation, and joyful sonic discovery.',
            'Unique hands-on creative experience treasured by solo travelers and families alike.'
          ]
        }
      ]
    },
    {
      city: 'Promenade & Goubert Market',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 11.9341,
      lng: 79.8322,
      overview: 'Stretching between White Town’s seaside boulevard and bustling Tamil Quarter commerce, the Promenade and Goubert Market reveal both faces of Puducherry. Morning sea breezes, French war memorials, and fragrant flower stalls converge effortlessly across a walkable urban square.',
      thoughts: 'Hit Promenade Beach strictly after 6:00 PM when vehicles are banned and the entire shoreline turns into a joyful pedestrian plaza. Walk west past the canal at 8:00 AM to watch Goubert Market buzz at peak color.',
      spots: [
        {
          name: 'Promenade Beach (Rock Beach)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Iconic 1.2-km car-free seaside boulevard running along basalt breakwaters facing the Bay of Bengal.',
            'Anchored by the towering 13-foot Mahatma Gandhi statue, Old Lighthouse, and classic seaside cafés.',
            'Comes vibrantly alive at sunrise with joggers and every evening with strolling families.'
          ]
        },
        {
          name: 'Goubert Market (Grand Bazaar)',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Puducherry’s bustling covered central market built in 1898 brimming with vibrant everyday commerce.',
            'Packed lanes sell fresh jasmine garlands, tropical fruits, spices, textiles, stainless steel, and coastal catch.',
            'The beating commercial heart of the Tamil Quarter offering authentic prices and lively photography.'
          ]
        },
        {
          name: 'French War Memorial',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Solemn marble archway monument facing the sea built in 1971 honoring French Indian soldiers of World War I.',
            'Elegantly illuminated each evening along the pedestrian promenade right beside the Gandhi statue.',
            'Hosts annual Bastille Day commemorations celebrating Puducherry’s shared Franco-Indian history.'
          ]
        },
        {
          name: 'Varadaraja Perumal Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'One of Puducherry’s oldest living temples dating back to the 12th-century Chola era in Heritage Town.',
            'Crowned by a vibrant 110-foot five-tiered gopuram sculpted with richly detailed Vaishnava iconography.',
            'Renowned for serene morning chants and traditional pillared stone mandapams.'
          ]
        },
        {
          name: 'Immaculate Conception Cathedral',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Grand 1791 Portuguese-French Baroque cathedral painted crisp royal blue and sparkling white on Mission Street.',
            'Serves as the 300-year-old seat of the Archdiocese of Pondicherry and Cuddalore.',
            'Spacious pillared courtyard glows magically with string lights during Christmas season.'
          ]
        },
        {
          name: 'Old Lighthouse & Maritime Heritage Tower',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Historic 1836 whitewashed masonry lighthouse rising 29 metres right on the northern edge of Rock Beach.',
            'Guided maritime sailors across the Coromandel coast for over 140 years before modern automation.',
            'Classic skyline landmark framing golden sunrise shots over the rolling waves.'
          ]
        },
        {
          name: 'Providence Mall (Nearby Retail Hub)',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Puducherry’s largest contemporary air-conditioned shopping mall along Cuddalore Road minutes from the market.',
            'Features national fashion chains, hypermarket, PVR multiplex, gaming zone, and spacious food court.',
            'Convenient family stop offering respite from midday coastal sun.'
          ]
        },
        {
          name: 'Nehru Street & Sunday Market Food Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Bustling Tamil Quarter artery famed for silk sarees, gold shops, filter coffee, and street snacks.',
            'Transforms every Sunday into a lively flea market drawing locals hunting bargains, books, and vintage wares.',
            'Enjoy crisp ghee podi dosa and fiery Chettinad bites after browsing.'
          ]
        }
      ]
    },
    {
      city: 'Paradise Beach / Chunnambar',
      category: 'Beach',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 11.8749,
      lng: 79.8211,
      overview: 'Chunnambar Boat House unlocks Puducherry’s famed Paradise Beach—a silky golden sandbar island wedged cleanly between tranquil backwaters and bright azure Bay of Bengal waves. Accessible solely by scenic ferry, it offers the territory’s clearest swimming sands and relaxed tropical vibe.',
      thoughts: 'Take the first 9:00 AM ferry from Chunnambar Boat House before weekend lines stretch out past the parking lot. Wear flip-flops and bring towels—there are basic changing rooms and snack shacks right on the island.',
      spots: [
        {
          name: 'Paradise Beach Sandbar (Plage Paradiso)',
          type: 'Face of the City',
          entryFeeInr: 150,
          avgDurationHrs: 3,
          points: [
            'Sun-bleached golden sandbar island reachable via a breezy 20-minute boat ride across emerald backwaters.',
            'Boasts softer sand, cleaner surf, and far less urban congestion than central rocky town beaches.',
            'Equipped with thatched umbrellas, lifeguards, beach volleyball, and laid-back tropical refreshments.'
          ]
        },
        {
          name: 'Chunnambar Backwater Cruise',
          type: 'Beach & Lake',
          entryFeeInr: 300,
          avgDurationHrs: 1.5,
          points: [
            'Calm mangrove-fringed estuary where the Chunnambar River meets the open Bay of Bengal.',
            'Offers paddle boats, motor cruises, and serene elevated wooden decks nestled in swaying palms.',
            'Gentle evening light illuminates flocks of egrets returning across glassy water mirrors.'
          ]
        },
        {
          name: 'Eden Beach (Blue Flag Certified)',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Pristine beach located just south of Chunnambar awarded international Blue Flag eco-cleanliness certification.',
            'Features bamboo loungers, spotless restrooms, drinking fountains, and safe roped swimming zones.',
            'Arguably Puducherry’s best family-friendly shoreline reachable directly by road.'
          ]
        },
        {
          name: 'Veerampattinam Sri Sengazhuneer Amman Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered coastal village goddess shrine standing near one of South India’s oldest fishing communities.',
            'Celebrated for the massive annual Car Festival drawing thousands of pilgrims to haul the ornate wooden chariot.',
            'Warm coastal community energy just minutes north of Chunnambar jetty.'
          ]
        },
        {
          name: 'Singarikudi Lakshmi Narasimha Temple (Nearby)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Historic 16-armed Narasimha shrine set quietly off the Cuddalore highway corridor near Chunnambar.',
            'Respected by regional devotees for powerful morning rituals and distinct Dravidian stonework.',
            'Convenient spiritual detour paired effortlessly with southern beach days.'
          ]
        },
        {
          name: 'Backwater Mangrove Boardwalk & Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Quiet shaded walking stretch framing lush estuarine palms and gentle tidal creeks.',
            'Spotting kingfishers, cranes, and bright fiddler crabs offers serene coastal nature photography.',
            'Peaceful contrast to the lively boat boarding platforms nearby.'
          ]
        },
        {
          name: 'Chunnambar Boat House Craft & Refreshment Arcade',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Waterfront tourist complex offering beachwear, sunhats, seashell souvenirs, sunglasses, and local crafts.',
            'Convenient spot to grab cold coconut water, snacks, and sunscreen before ferry boarding.',
            'Pairs well with Cuddalore road boutiques on the drive back to town.'
          ]
        },
        {
          name: 'Veerampattinam Coastal Seafood Stalls',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Authentic seaside fishing hamlet known for blazingly fresh morning catches straight off wooden catamarans.',
            'Roadside family kitchens grill crisp masala fish fry, prawn thokku, and steaming coastal rice meals.',
            'Honest, unpretentious taste of everyday Coromandel coast dining.'
          ]
        }
      ]
    },
    {
      city: 'Serenity Beach',
      category: 'Beach',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 11.9708,
      lng: 79.8453,
      overview: 'Serenity Beach lies along Kottakuppam just 10 minutes north of White Town and anchors Puducherry’s lively sunrise surf culture. Flanked by rocky basalt groynes and colorful fishing boats, it pairs golden waves with chill boutique cafés, surf schools, and breezy flea markets.',
      thoughts: 'Wake up at 5:30 AM for beginner surf lessons when winds stay glassy and morning fishermen haul shining silver nets ashore. Grab smoothie bowls and filter coffee right on the sandy bazaar lane afterward.',
      spots: [
        {
          name: 'Serenity Beach & Surf Break',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Golden sandy crescent famous as Puducherry’s premier spot for beginner-to-intermediate longboard surfing.',
            'A curved stone pier cuts boldly into turquoise waves, delivering unbeatable sunrise silhouettes.',
            'Home to certified local surf schools offering boards, instructors, and dawn ocean clinics.'
          ]
        },
        {
          name: 'Serenity Beach Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Cheerful weekend open-air craft bazaar tucked directly behind the palm-lined coastal stretch.',
            'Sells beachwear, boho jewelry, handmade dreamcatchers, leather sandals, organic soaps, and local art.',
            'Relaxed island-style shopping hub supporting indie coastal makers and Auroville designers.'
          ]
        },
        {
          name: 'Kallialay Surf School & Pier Walk',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'One of India’s pioneering surf communities promoting ocean safety, reef respect, and coastal cleanups.',
            'Walk gently out along the rock jetty for dramatic spray photos and sweeping views back toward White Town.',
            'Vibrant youth energy radiates across mornings and mellow golden hours.'
          ]
        },
        {
          name: 'Auro Beach (Neighboring Cove)',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Expansive quiet shoreline just north of Serenity popular with locals, swimmers, and morning runners.',
            'Lined with unhurried fishermen’s catamarans and wide unobstructed horizon skies.',
            'Great escape when Serenity’s surf break turns crowded on long weekends.'
          ]
        },
        {
          name: 'Sree Muthumariamman Temple, Kottakuppam',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Colorfully sculpted neighborhood goddess shrine treasured by local coastal fishing families.',
            'Hosts energetic Tamil drum festivals and lamp-lit evening prayers throughout the year.',
            'Authentic spiritual glimpse moments behind the breezy surf-café strip.'
          ]
        },
        {
          name: 'Kottakuppam Beach Road Mosque',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Graceful coastal mosque serving Kottakuppam’s warm historic trading community along ECR.',
            'Clean white domes and minarets stand brightly against coastal blue skies.',
            'Reflects the easy cultural coexistence characterizing Puducherry’s northern shoreline.'
          ]
        },
        {
          name: 'Theevu Plage & Surf Café Strip',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Laid-back lane of sunlit cafés offering tropical smoothie bowls, grilled fish tacos, and cold brews.',
            'Open-air wooden decks catch steady ocean breezes after salty morning surf sessions.',
            'A social hub for backpackers, remote workers, and weekend travelers.'
          ]
        },
        {
          name: 'Bommayarpalayam Cliff & Coastal Sculpture Walk',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Quiet fishing village north along East Coast Road sprinkled with local workshops and clay potteries.',
            'Dramatic coastal dunes contrast with historic brick kiln remnants along quiet lanes.',
            'Ideal scenic bicycle loop connecting Serenity toward Auroville’s beach road.'
          ]
        }
      ]
    },
    {
      city: 'Ousteri Lake',
      category: 'Nature',
      bestSeason: 'Nov–Feb',
      recommendedDays: 1,
      lat: 11.9469,
      lng: 79.7445,
      overview: 'Ousteri Lake (Ossudu Lake) is a vast freshwater wetland spanning the Puducherry–Tamil Nadu border recognized as one of Asia’s most important bird sanctuaries. Mirror-still reed marshes, mudflats, and lotus beds shelter thousands of migratory waterfowl beneath blazing Deccan sunsets.',
      thoughts: 'Visit strictly around 6:30 AM or 4:30 PM with binoculars and a zoom lens—midday gets quite warm and quiet. Stop at the Puducherry Tourism boat house for tranquil paddle glides across calm open water.',
      spots: [
        {
          name: 'Ousteri Wetland & Bird Sanctuary',
          type: 'Face of the City',
          entryFeeInr: 20,
          avgDurationHrs: 2,
          points: [
            'Largest freshwater lake in Puducherry covering nearly 800 hectares of marshes, reeds, and calm open water.',
            'Recognized by the International Union for Conservation of Nature (IUCN) as a vital Asian wetland ecosystem.',
            'Winter brings over 20,000 migratory birds including painted storks, pelicans, openbills, and Eurasian coots.'
          ]
        },
        {
          name: 'Ousteri Boat House & Sunset Deck',
          type: 'Beach & Lake',
          entryFeeInr: 150,
          avgDurationHrs: 1.5,
          points: [
            'Eco-friendly boat jetty operated quietly away from peak town noise on the lake’s eastern shore.',
            'Offers gentle motor and rowboat rides tracing reed corridors teeming with darting kingfishers.',
            'Delivers arguably Puducherry’s finest unobstructed crimson sunset reflections.'
          ]
        },
        {
          name: 'Pathukannu Watchtower & Embankment Walk',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Quiet shaded bund road and elevated observation points ideal for bird photographers and cyclists.',
            'Provides crisp panoramic sightlines spanning aquatic lotus blooms and distant emerald palms.',
            'Notice zero commercial clutter—pure peaceful rural Puducherry horizon.'
          ]
        },
        {
          name: 'Thirubhuvanai Varadaraja Perumal Temple (Nearby)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Celebrated 1,000-year-old Chola stone temple west of Ousteri bearing valuable educational inscriptions.',
            'Records prove an ancient Sanskrit college once flourished right inside its serene granite complex.',
            'A hidden heritage gem rarely crowded by typical coastal tourist buses.'
          ]
        },
        {
          name: 'Villianur Thirukameswarar Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered medieval Shiva temple 4 km south anchored by a massive square stone tank and grand gopuram.',
            'Famous for the historic 10-day Brahmotsavam festival pulling a colossal wooden temple car.',
            'Authentic spiritual landmark representing Puducherry’s inland agricultural heartland.'
          ]
        },
        {
          name: 'Villianur Shrine of Our Lady of Lourdes',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Distinctive 1877 colonial church built with sparkling white facades echoing France’s Lourdes sanctuary.',
            'Surrounded by a tranquil stone pond and shaded prayer grotto cherished by regional pilgrims.',
            'Highlights deep interfaith traditions thriving around Ousteri’s rural belt.'
          ]
        },
        {
          name: 'Pathukannu Rural Crafts & Villianur Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Down-to-earth inland town market supplying agricultural goods, cotton textiles, and terracotta crafts.',
            'Villianur nearby is famous across southern India for traditional handmade pottery and clay dolls.',
            'Pick up sturdy terracotta water jugs and painted lamps straight from family kilns.'
          ]
        },
        {
          name: 'Lakeview Eco-Trail & Village Tea Stalls',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Simple roadside stalls serving piping hot South Indian filter coffee, medu vada, and banana bajjis.',
            'Pair early morning birding walks with authentic rural Tamil breakfast before heading back to town.',
            'Quiet countryside hospitality far removed from boutique café prices.'
          ]
        }
      ]
    },
    {
      city: 'Arikamedu',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 11.9022,
      lng: 79.8219,
      overview: 'Arikamedu is a globally significant archaeological mound tucked quietly among coconut groves beside the Ariyankuppam River, just 7 km south of White Town. Excavated famously by Sir Mortimer Wheeler in 1945, it was a thriving Greco-Roman port trading beads, glass, and wine with Tamil Sangam kingdoms 2,000 years ago.',
      thoughts: 'Hire a local history enthusiast or read up briefly beforehand—today only evocative weathered brick walls remain, so imagination brings the ancient Roman port vividly to life. Combine with Paradise Beach right down the road.',
      spots: [
        {
          name: 'Arikamedu Roman Trade Ruins',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Ancient Indo-Roman emporium known as "Poduke" in the 1st-century Greek Periplus of the Erythraean Sea.',
            'Brick warehouse foundations, dyeing vats, and riverfront wharves once buzzed with Mediterranean amphora cargo.',
            'Protected ASI site resting serenely beneath rustling coconut palms right on the Ariyankuppam riverbank.'
          ]
        },
        {
          name: 'Jesuit Mission Ruins (18th-Century Arches)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Haunting red-brick vaulted arches of an unfinished 1770s French Jesuit seminary standing amid mango orchards.',
            'Frequently mistaken for Roman ruins, they weave a second captivating colonial layer onto the same site.',
            'Golden afternoon sunlight filtering through mossy masonry makes it a dreamy quiet photo spot.'
          ]
        },
        {
          name: 'Ariyankuppam Riverfront Bank',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Tranquil tidal river curving silently past the historic trading mound straight toward the Bay of Bengal.',
            'Country boats and coastal fishermen trace the exact watery corridor Roman merchant galleys once entered.',
            'Serene breezy shade invites quiet reflection far off the tourist bus circuit.'
          ]
        },
        {
          name: 'Arikamedu Museum Gallery (via Pondicherry Museum Ref.)',
          type: 'Museum & Culture',
          entryFeeInr: 10,
          avgDurationHrs: 1,
          points: [
            'Excavated Roman Arretine pottery, stamped glass beads, and wine amphorae are preserved just minutes away.',
            'Highlights extraordinary industrial bead-making skill exported from South India across the ancient world.',
            'Directly pairs with the open riverbank ruins to complete the archaeological story.'
          ]
        },
        {
          name: 'Ariyankuppam Sengazhuneer Amman Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Historic neighborhood goddess shrine serving the riverside village framing Arikamedu’s northern approach.',
            'Bright gopuram sculptures and evening lamps anchor daily spiritual life for local artisans.',
            'Welcoming traditional stop along the quiet Cuddalore road detour.'
          ]
        },
        {
          name: 'St. Francis Xavier Church, Ariyankuppam',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Old 1714 colonial church standing along the leafy approach road bridging town and river ruins.',
            'Reflects early Franco-Tamil Catholic heritage thriving alongside neighboring fishing hamlets.',
            'Simple serene courtyard framed by tall tamarind shade.'
          ]
        },
        {
          name: 'Ariyankuppam Town Market & Pottery Lanes',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Lively local bazaar junction linking Ariyankuppam village toward Cuddalore highway and Paradise Beach.',
            'Shop for handwoven mats, brass lamps, fresh local mangoes, cashews, and everyday coastal produce.',
            'Authentic unpolished alternative to White Town’s upscale designer boutiques.'
          ]
        },
        {
          name: 'Kakkayanthope Village Tea & Snack Stalls',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Unassuming riverside tea stalls serving fresh Tamil filter coffee, crispy vadai, and steaming idlis.',
            'Warm conversations with locals often reveal fascinating folk tales about finding old glass beads after heavy rains.',
            'Honest slice of living coastal heritage right outside the excavations.'
          ]
        }
      ]
    },
    {
      city: 'Karaikal',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 10.9254,
      lng: 79.8380,
      overview: 'Karaikal is a tranquil coastal enclave of Puducherry wedged within Tamil Nadu’s Cauvery delta 130 km south of White Town. Steeped in sacred Saivite heritage, French colonial history, and bustling fishing harbors, it is famed as the birthplace of poet-saint Karaikal Ammaiyar.',
      thoughts: 'Time your drive to hit both Karaikal and neighboring Velankanni or Tranquebar (Tharangambadi) in one sweeping heritage arc. Evening breezes along the Arasalar river estuary and Karaikal Beach feel delightfully uncrowded.',
      spots: [
        {
          name: 'Karaikal Beach & Arasalar Estuary',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Expansive sandy Coromandel shoreline split gracefully where the Arasalar River flows into the Bay of Bengal.',
            'Features a crisp paved waterfront boulevard, pier viewpoints, children’s parks, and relaxed boating.',
            'Wide peaceful horizon makes sunrise photography and evening walks a cherished town ritual.'
          ]
        },
        {
          name: 'Karaikal Ammaiyar Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered shrine dedicated to the 6th-century woman saint and one of the 63 iconic Tamil Nayanars.',
            'Celebrates the famous legend of mango miracle devotion during the joyful annual Mangani Festival.',
            'Draws devoted pilgrims and scholars of classical Tamil bhakti poetry from across South India.'
          ]
        },
        {
          name: 'Thirunallar Dharbaranyeswarar Temple (Saturn Shrine)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'World-famous Navagraha temple 5 km inland revered as India’s foremost sanctuary of Lord Saneeswara (Saturn).',
            'Devotees bathe solemnly in the sacred Nala Theertham tank before seeking relief from astrological trials.',
            'Ancient Chola stone walls and shimmering brass oil lamps radiate intense devotional gravity.'
          ]
        },
        {
          name: 'Our Lady of Angels Church, Karaikal',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Graceful 1891 French-era Gothic church anchoring the town’s leafy colonial boulevard.',
            'Towering belfry and stained-glass windows recall Karaikal’s long French administrative history.',
            'Stands harmoniously close to bustling mosques and centuries-old Hindu shrines.'
          ]
        },
        {
          name: 'Karaikal Ammaiyar Kulam & Heritage Street',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Traditional old-town quarter dotted with weathered Franco-Tamil tile-roofed houses and stone temple tanks.',
            'Quiet shaded lanes showcase everyday delta life far slower than major Tamil cities.',
            'Ideal strolling corridor right beside Bharathiar Road.'
          ]
        },
        {
          name: 'Tharangambadi (Tranquebar) Danish Fort Excursion',
          type: 'Museum & Culture',
          entryFeeInr: 25,
          avgDurationHrs: 2,
          points: [
            'Historic 1620 Danish coastal fort perched just 15 km north beside crashing waves and yellow bungalows.',
            'Compact museum safeguards antique colonial maps, porcelain, coins, and maritime records.',
            'One of southern India’s most charming off-beat heritage detours.'
          ]
        },
        {
          name: 'Karaikal Commercial Plaza & Bharathiar Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Main town high street and compact shopping plazas serving Karaikal’s delta and coastal communities.',
            'Offers fine Kanchipuram silks, bronze puja lamps, fresh Cauvery delta rice, and temple souvenirs.',
            'Convenient air-conditioned retail options right off the central bus corridor.'
          ]
        },
        {
          name: 'Bharathiar Road Halwa & Coastal Tiffin Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Famous locally for classic Karaikal biryani, flaky parottas, crisp seafood fry, and sweet rose-milk.',
            'Pick up traditional palm-jaggery sweets and spicy pickle jars from family-run storefronts.',
            'Delightfully honest flavors shaped by Tamil Muslim and delta traditions.'
          ]
        }
      ]
    },
    {
      city: 'Mahe',
      category: 'Nature',
      bestSeason: 'Sep–Mar',
      recommendedDays: 1,
      lat: 11.7010,
      lng: 75.5364,
      overview: 'Mahe (Mayyazhi) is a tiny 9-sq-km verdant enclave of Puducherry tucked serenely between Kannur and Kozhikode on Kerala’s Malabar coast. Named after French admiral Mahé de La Bourdonnais, it combines sweeping river walkways, charming hill churches, and timeless literary soul.',
      thoughts: 'Spend a relaxed golden hour walking the beautifully restored Mahe Walkway right where the river kisses the Arabian Sea. Take a quick photo of historic French-era plaques tucked beside bustling Kerala tea stalls.',
      spots: [
        {
          name: 'Mahe River Walkway & Sea Bridge',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Picturesque manicured waterfront promenade running gracefully along the shimmering Mahe River mouth.',
            'Backed by breezy gazebo benches, historic colonial lampposts, and sweeping Arabian Sea horizon views.',
            'Unmistakable emblem of Mahe, vibrant with local walkers and anglers every evening.'
          ]
        },
        {
          name: 'St. Theresa’s Shrine, Mahe',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Historic 1736 Roman Catholic shrine established by Carmelite missionaries overlooking the main town road.',
            'Draws devoted pilgrims of all faiths every October during its luminous annual festival.',
            'Its crisp white facade and peaceful wooden pews reflect Mahe’s deep French Malabar roots.'
          ]
        },
        {
          name: 'Sri Puthalam Bhagavathy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered traditional Malabar temple famed for dramatic annual Theyyam ritual dance-performances.',
            'Surrounded by graceful banyan shade and historic sloped red-tiled courtyard roofs.',
            'Preserves centuries-old North Kerala folk devotion right in the heart of the enclave.'
          ]
        },
        {
          name: 'Sree Krishna Temple, Mahe',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Peaceful neighborhood temple revered by Mahe’s coastal communities for serene morning rituals.',
            'Glowing oil-lamp sanctum creates a restful contrast to nearby lively highway commerce.',
            'Convenient cultural stop moments from the riverfront promenade.'
          ]
        },
        {
          name: 'Tagore Park & Government House Hill',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Elevated breezy public park tucked atop a lush green mound beside historic colonial administrative buildings.',
            'Frames scenic panoramic angles over the curving river estuary and dense coconut canopy.',
            'Honors Rabindranath Tagore alongside Mahe’s proud anti-colonial literary heritage.'
          ]
        },
        {
          name: 'Azhiyoor Beach & Mooppenkunnu Cliff',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Quiet uncommercialized coastal stretch flanking the river mouth where golden sands meet laterite rocks.',
            'Climb nearby Mooppenkunnu hilltop for breathtaking bird’s-eye sunset vistas across Malabar palms.',
            'Ideal tranquil retreat far from major Kerala tourist crowds.'
          ]
        },
        {
          name: 'Mahe Main Bazaar & NH-66 Shopping Arcade',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Compact bustling enclave high street stocked with duty-advantage textiles, electronics, and Malabar goods.',
            'Shop for authentic Kerala Kasavu sarees, spices, banana chips, and handcrafted coconut goods.',
            'Convenient one-stop commercial hub connecting neighboring Thalassery and Vadakara.'
          ]
        },
        {
          name: 'Mayyazhi Heritage Literary & Tea Trail',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Walk lanes immortalized in celebrated Malayalam writer M. Mukundan’s iconic novels set in "Mayyazhi".',
            'Stop at vintage family bakeries for crisp puff pastries, Malabar snacks, and steaming Sulaimani tea.',
            'Honors Mahe’s uniquely poetic Franco-Malabar identity.'
          ]
        }
      ]
    },
    {
      city: 'Yanam',
      category: 'Nature',
      bestSeason: 'Oct–Feb',
      recommendedDays: 1,
      lat: 16.7333,
      lng: 82.2167,
      overview: 'Yanam is a serene 30-sq-km enclave of Puducherry resting peacefully on the lush northern bank of the Godavari River in Andhra Pradesh. Blending Telugu delta warmth with understated French colonial planning, it charms visitors with towering river bridges, coconut groves, and quiet riverfront shrines.',
      thoughts: 'Drive over the sleek Godavari cable-stayed-style approach right before sunset when golden light paints the massive river channel. Sample spicy coastal Godavari prawn curry paired with crisp rice meals in town.',
      spots: [
        {
          name: 'Yanam View Tower & Godavari Riverfront',
          type: 'Face of the City',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Sleek 105-foot circular observation tower overlooking the vast shimmering confluence of the Gautami Godavari.',
            'Surrounded by a manicured riverside promenade lined with swaying palms, sculptures, and sunset benches.',
            'Delivers sweeping delta horizons across Andhra Pradesh’s lush emerald paddy flats.'
          ]
        },
        {
          name: 'Sri Raja Rajeshwari Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered brightly painted goddess shrine anchoring Yanam’s peaceful inland temple quarter.',
            'Hosts joyous ten-day Navaratri festivities uniting families from across neighboring East Godavari.',
            'Features crisp South Indian sculptural tiers and quiet shaded courtyards.'
          ]
        },
        {
          name: 'Yanam Venkateswara Swamy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Well-maintained Vaishnava shrine treasured by local Telugu residents for calm daily darshan.',
            'Distinctive Dravidian gopuram and courtyard lamps gleam softly through warm delta evenings.',
            'Convenient stop near the historic French administrative plaza.'
          ]
        },
        {
          name: 'St. Anne’s Catholic Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Historic 1846 colonial church constructed during French administration with serene neoclassical arches.',
            'Stands gracefully in the neat grid-planned core evoking Yanam’s distinctive dual Telugu-French legacy.',
            'Peaceful shaded yard welcomes travelers exploring heritage architecture.'
          ]
        },
        {
          name: 'Yanam Rajiv Gandhi Beach & Mangrove Point',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Tranquil sandy river-island shoreline bordered by tidal mangroves along the Godavari estuary.',
            'Reached easily from the promenade for quiet birdwatching, breeze walks, and local fishing views.',
            'Unspoiled delta atmosphere far quieter than coastal Andhra’s busy urban beaches.'
          ]
        },
        {
          name: 'Obulamma Cheruvu & Boating Park',
          type: 'Nature & Viewpoint',
          entryFeeInr: 20,
          avgDurationHrs: 1,
          points: [
            'Peaceful town lake ringed by walking paths, flowering trees, and family picnic lawns.',
            'Offers gentle pedal boating and cool evening shade right inside the town limits.',
            'A pleasant midday break between riverfront bridge walks and local eateries.'
          ]
        },
        {
          name: 'Yanam Main Bazaar & French Town Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Compact central shopping avenue serving local families and weekend visitors from Kakinada.',
            'Sells Andhra cotton handlooms, fresh cashew nuts, delta pickles, spices, and sweet delicacies.',
            'Offers authentic everyday shopping with zero tourist markups.'
          ]
        },
        {
          name: 'Puducherry-Yanam Heritage & Godavari Food Lane',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Celebrated regionally for fiery East Godavari crab fry, pulasa fish curry in season, and classic thalis.',
            'Evening stalls near the riverfront dish out crispy mirchi bajji, punugulu, and filter coffee.',
            'Delicious culinary crossroads bridging coastal Andhra spice and relaxed town hospitality.'
          ]
        }
      ]
    }
  ],
  'Tamil Nadu': [
    {
      city: 'Chennai',
      category: 'City',
      bestSeason: 'Nov–Feb',
      recommendedDays: 3,
      lat: 13.0827,
      lng: 80.2707,
      overview: 'Chennai, Tamil Nadu’s vibrant coastal capital, anchors the Coromandel Coast with deep Carnatic music traditions, soaring Dravidian temples, colonial heritage buildings, and India’s longest urban beach. Formerly Madras, it is a warm gateway blending timeless Bharatanatyam culture with thriving cinema and filter-coffee cafés.',
      thoughts: 'Visit Mylapore around 5:30 PM when Kapaleeshwarar Temple lights up, jasmine stalls overflow, and filter coffee aroma fills every corner. Summers are fiercely humid—stick to November–February and use Chennai Metro to glide across town.',
      spots: [
        {
          name: 'Marina Beach',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'India’s longest natural urban shoreline stretching nearly 13 km along the bustling Bay of Bengal.',
            'Lined with historic memorials, the 1894 Lighthouse, heritage statues, and vibrant evening kite flyers.',
            'Strong ocean undercurrents make it best for sunrise walks, street sundal snacks, and people-watching.'
          ]
        },
        {
          name: 'Kapaleeshwarar Temple, Mylapore',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Masterpiece Dravidian Shiva temple crowned by a soaring 120-foot multicolored sculptural gopuram.',
            'Originally Pallava-era and rebuilt in the 16th century around a broad sacred stepped tank.',
            'Anchors the annual Panguni Peruvizha procession honoring 63 classical Tamil Nayanar saints.'
          ]
        },
        {
          name: 'San Thome Cathedral Basilica',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Sparkling white Neo-Gothic basilica erected over the historic tomb of St. Thomas the Apostle.',
            'One of only three churches worldwide built directly over the resting place of an apostle of Jesus.',
            'Features luminous stained-glass panels, a soaring 155-foot spire, and a compact subterranean museum.'
          ]
        },
        {
          name: 'Government Museum, Egmore',
          type: 'Museum & Culture',
          entryFeeInr: 15,
          avgDurationHrs: 2,
          points: [
            'Founded in 1851, India’s second-oldest museum housed inside majestic Indo-Saracenic red-brick galleries.',
            'Its legendary Bronze Gallery safeguards the finest collection of Chola Nataraja sculptures on earth.',
            'Also displays Amaravati limestone marbles, Roman coins, and rich South Indian anthropological collections.'
          ]
        },
        {
          name: 'Fort St. George',
          type: 'Heritage & Fort',
          entryFeeInr: 25,
          avgDurationHrs: 1.5,
          points: [
            'First English fortress in India built in 1644, marking the historic birthplace of modern Chennai.',
            'Houses St. Mary’s Church (1680)—India’s oldest surviving Anglican church—and a compact colonial museum.',
            'Today anchors Tamil Nadu’s State Legislature Secretariat within imposing coastal ramparts.'
          ]
        },
        {
          name: 'Express Avenue Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Chennai’s premier centrally located shopping mall in Royapettah spanning over 900,000 sq ft.',
            'Features 200+ global and Indian fashion flagships, an 8-screen multiplex cinema, and vibrant dining court.',
            'Sleek air-conditioned oasis minutes away from Marina Beach and Anna Salai.'
          ]
        },
        {
          name: 'Dakshinachitra Living Museum, ECR',
          type: 'Museum & Culture',
          entryFeeInr: 175,
          avgDurationHrs: 2.5,
          points: [
            'Acclaimed open-air heritage village 25 km south preserving 18 authentic historic homes across South India.',
            'Watch live silk weavers, potters, glassblowers, and folk performers inside restored timber courtyards.',
            'One of India’s most thoughtfully curated cultural destinations for families and design lovers.'
          ]
        },
        {
          name: 'T. Nagar & Pondy Bazaar',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'South India’s legendary silk-saree and gold-jewelry shopping district centered around Usman Road.',
            'Flagship heritage showrooms display genuine Kanchipuram bridal weaves alongside bustling street stalls.',
            'Recharge with iconic Saravana Bhavan or Murugan Idli ghee podi idlis and frothy degree filter coffee.'
          ]
        }
      ]
    },
    {
      city: 'Madurai',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 9.9252,
      lng: 78.1198,
      overview: 'Madurai, the ancient "Athens of the East" on the Vaigai River, has thrived continuously for over 2,500 years as the beating heart of Tamil literature and temple architecture. Its colossal multicolored Meenakshi Amman gopurams and sizzling late-night street food define unforgettable southern vitality.',
      thoughts: 'Stay until 9:00 PM at Meenakshi Temple to witness the evocative Night Ceremony (Palli Yarai) carrying Shiva’s image in brass procession to Meenakshi’s chamber. Don’t leave without trying chilled Jigarthanda near Vilakuthoon.',
      spots: [
        {
          name: 'Meenakshi Amman Temple',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Colossal 14-acre historic temple complex boasting 14 towering brightly painted gopurams covered in thousands of deities.',
            'Dedicated to Goddess Meenakshi and Lord Sundareswarar, anchoring Madurai’s concentric lotus-shaped street plan.',
            'Celebrated for the stunning 1,000-Pillar Hall museum, golden lotus tank, and resonant evening rituals.'
          ]
        },
        {
          name: 'Thirumalai Nayakkar Palace',
          type: 'Heritage & Fort',
          entryFeeInr: 50,
          avgDurationHrs: 1.5,
          points: [
            'Grand 1636 royal palace blending Dravidian proportions with dramatic Indo-Islamic arches and stucco domes.',
            'Its vast central courtyard stands framed by 248 towering cylindrical pillars rising 82 feet tall.',
            'Hosts an atmospheric evening sound-and-light show narrating the Tamil epic Silappathikaram.'
          ]
        },
        {
          name: 'Thiruparankundram Murugan Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Ancient 6th-century rock-cut cave shrine representing the first of Lord Murugan’s six sacred abodes (Arupadaiveedu).',
            'Revered as the celestial wedding site of Murugan and Deivanai carved deeply into a towering granite hill.',
            'Blends Pandya rock-cut sanctuaries with soaring later Nayaka pillared mandapams.'
          ]
        },
        {
          name: 'Alagar Kovil (Kallazhagar Temple)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered forested Vaishnava temple nestled peacefully 21 km northeast at the base of the Alagar Hills.',
            'Central focus of Madurai’s colossal Chithirai Festival when Lord Azhagar journeys grandly to the Vaigai River.',
            'Set beside lush medicinal hill streams and soaring granite fortifications.'
          ]
        },
        {
          name: 'Gandhi Memorial Museum',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Housed inside the 17th-century Rani Mangammal Palace, one of India’s five premier Gandhi Sangrahalayas.',
            'Safeguards poignant personal memorabilia including the blood-stained dhoti worn by Gandhi at his assassination.',
            'Chronicled cleanly with rich archival photographs tracing India’s independence movement.'
          ]
        },
        {
          name: 'Vandiyur Mariamman Teppakulam',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Massive 16-acre stepped square masonry tank built in 1645 centered around an emerald island shrine.',
            'During the luminous annual Float Festival (Thai Poosam), lit rafts glide joyfully across filled water.',
            'Breezy peaceful evening spot just east of the bustling old-town core.'
          ]
        },
        {
          name: 'Vishal De Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Madurai’s largest modern air-conditioned shopping mall along Gokhale Road featuring apparel and eateries.',
            'Includes multi-screen cinema, gaming arcades, and spacious dining areas providing welcome heat relief.',
            'Convenient counterpoint to Madurai’s vibrant open-air heritage markets.'
          ]
        },
        {
          name: 'Pudhu Mandapam & Famous Jigarthanda Bazaar',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            '17th-century pillared pavilion street outside Meenakshi East Gate buzzing with tailors, bangles, and brass wares.',
            'Nearby lanes serve Madurai’s legendary chilled Jigarthanda drink, mutton kari dosa, and fluffy bun parotta.',
            'Famous for authentic Sungudi cotton sarees and fragrant Madurai Malli jasmine garlands.'
          ]
        }
      ]
    },
    {
      city: 'Mahabalipuram',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 12.6208,
      lng: 80.1945,
      overview: 'Mahabalipuram (Mamallapuram) along the Coromandel Coast is a celebrated UNESCO World Heritage open-air gallery of 7th–8th century Pallava rock-cut temples and granite reliefs. Breezy seafront monoliths, stone-carvers’ workshops, and laid-back surf beaches make it Tamil Nadu’s most artistic coastal town.',
      thoughts: 'Enter the Shore Temple right at 6:00 AM sunrise when warm golden waves crash directly behind silhouettes of ancient granite towers. Wander down sculptor lanes later to watch artisans chisel statues by hand.',
      spots: [
        {
          name: 'Shore Temple (UNESCO)',
          type: 'Face of the City',
          entryFeeInr: 40,
          avgDurationHrs: 1.5,
          points: [
            'Iconic 8th-century twin-towered granite structural temple perched boldly right above the Bay of Bengal surf.',
            'Oldest surviving stone-built temple complex in South India, surviving centuries of salt winds and the 2004 tsunami.',
            'Illuminated softly at dusk inside manicured sea-facing coastal lawns.'
          ]
        },
        {
          name: 'Pancha Rathas (Five Rathas)',
          type: 'Heritage & Fort',
          entryFeeInr: 40,
          avgDurationHrs: 1.5,
          points: [
            'Five extraordinary monolithic chariot shrines carved top-down from single giant pink granite outcrops.',
            'Named after the Pandava brothers and Draupadi, showcasing diverse prototypes of early Dravidian temple roofs.',
            'Flanked by dramatic life-size monolithic sculptures of an elephant, bull, and proud Pallava lion.'
          ]
        },
        {
          name: 'Arjuna’s Penance (Descent of the Ganges)',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'One of the world’s largest open-air bas-relief murals carved across two colossal twin granite boulders.',
            'Measuring 27 metres wide and 9 metres tall, depicting over 150 detailed gods, sages, elephants, and playful monkeys.',
            'A natural vertical cleft once carried rainwater simulating the sacred Ganges cascading from heaven.'
          ]
        },
        {
          name: 'Krishna’s Butterball',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Gravity-defying 250-ton granite boulder perched effortlessly on a slim curved hillside slope for over 1,200 years.',
            'Even seven royal elephants ordered by British Governor Arthur Lawley in 1908 failed to budge it.',
            'Surrounded by breezy shaded park lawns ideal for playful forced-perspective photographs.'
          ]
        },
        {
          name: 'Sthalasayana Perumal Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Living 14th-century Vijayanagara-era Divya Desam shrine tucked right in the active town heart.',
            'Enshrines Lord Vishnu reclining directly on the bare ground floor symbolizing humble devotion.',
            'Vibrant active prayer schedules contrast richly with quieter surrounding ASI ruins.'
          ]
        },
        {
          name: 'Tiger Cave & Saluvankuppam Shore',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Dramatic 8th-century open-air rock-cut shrine ringed by eleven ferocious carved mythical tiger-like yali heads.',
            'Hidden 5 km north along a tranquil casuarina-shaded sandy cove right beside surging surf.',
            'Virtually free of big crowds, ideal for quiet coastal picnics and historic ruins exploration.'
          ]
        },
        {
          name: 'Mahabalipuram Beach & Lighthouse',
          type: 'Beach & Lake',
          entryFeeInr: 10,
          avgDurationHrs: 1.5,
          points: [
            'Wide golden sandy coast hosting popular beginner surf schools, fishermen’s boats, and fresh seafood grills.',
            'Climbing the 1904 hilltop Lighthouse unlocks sweeping 360-degree views of granite hills, spires, and surf.',
            'Lined with breezy backpacker guest houses and mellow terrace cafés.'
          ]
        },
        {
          name: 'East Raja Street Stone Sculpture Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Authentic open-air craft bazaar where generations of hereditary sculptors chip granite, soapstone, and marble.',
            'Sells miniature temple sculptures, brass lamps, seashell jewelry, linen resort wear, and leather sandals.',
            'Pick up ethically handcrafted stone art directly from living family workshops.'
          ]
        }
      ]
    },
    {
      city: 'Thanjavur',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 10.7870,
      lng: 79.1378,
      overview: 'Thanjavur (Tanjore), the illustrious royal capital of the Chola Empire, sits amid the lush emerald paddy flats of the Cauvery River delta. World-famous for the awe-inspiring Brihadeeswarar Temple, bronze casting, classical Carnatic music, and gold-leaf Tanjore paintings, it represents Tamil civilization’s golden zenith.',
      thoughts: 'Spend at least three unhurried hours inside Brihadeeswarar’s sunlit granite courtyard as shadows sweep across its soaring 216-foot vimana. Visit Swamimalai workshops nearby to watch traditional lost-wax bronze casting live.',
      spots: [
        {
          name: 'Brihadeeswarar Temple (Big Temple — UNESCO)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Colossal 1010 CE architectural wonder commissioned by Emperor Rajaraja Chola I entirely from interlocking granite.',
            'Its soaring 66-metre vimana rises without mortar binding, crowned by an 80-ton monolithic cupola.',
            'Hailed globally as the pinnacle of Dravidian temple engineering, adorned with rare Chola murals and towering Nandi.'
          ]
        },
        {
          name: 'Thanjavur Maratha Palace & Saraswathi Mahal Library',
          type: 'Heritage & Fort',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Sprawling 16th-century Nayak and Maratha royal residence showcasing vivid painted Darbar halls and courtyards.',
            'Saraswathi Mahal Library ranks among Asia’s oldest, safeguarding over 49,000 ancient palm-leaf manuscripts.',
            'Adjacent Royal Art Gallery displays jaw-dropping 9th–12th century Chola bronze masterpieces.'
          ]
        },
        {
          name: 'Airavatesvara Temple, Darasuram (UNESCO)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Exquisite 12th-century Chola "Great Living Temple" 35 km east celebrated as a jewel of delicate stone carving.',
            'Features a horse-drawn stone chariot mandapam and musical front steps that resonate softly when tapped.',
            'Far quieter than Thanjavur’s Big Temple, rewarding slow art-history photography.'
          ]
        },
        {
          name: 'Gangaikonda Cholapuram (Day Excursion)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Grand 1035 CE sister temple built by Rajendra Chola I boasting graceful concave curves along its towering spire.',
            'Hailed for monumental sculptures of Nataraja, Saraswati, and lions framing tranquil manicured lawns.',
            'Completes the celebrated trio of UNESCO Great Living Chola Temples.'
          ]
        },
        {
          name: 'Schwartz Church (1779)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Intimate whitewashed colonial church inside the palace fort erected by Raja Serfoji II honoring mentor C.F. Schwartz.',
            'Houses a poignant white marble relief plaque carved by famous London sculptor John Flaxman.',
            'Reflects Thanjavur’s deep tradition of royal intellectual openness and warmth.'
          ]
        },
        {
          name: 'Thanjavur Art Gallery & Bronze Foundry (Swamimalai)',
          type: 'Museum & Culture',
          entryFeeInr: 50,
          avgDurationHrs: 1.5,
          points: [
            'Showcases how timeless Chola deities are still sculpted via the ancient sacred Panchaloha lost-wax technique.',
            'Buyers and visitors observe molten bronze pouring directly into hand-carved river-silt clay molds.',
            'Offers genuine GI-tagged artistry rarely found in typical souvenir shops.'
          ]
        },
        {
          name: 'Langarkhana Shopping Plaza & South Rampart Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Compact modern retail centers along Thanjavur’s central Gandhiji and South Rampart arteries.',
            'Nearby traditional workshops sell authentic GI-tagged Tanjore paintings, dancing bobble-head dolls, and silk sarees.',
            'Comfortable midday break featuring clean cafés and regional apparel brands.'
          ]
        },
        {
          name: 'Gandhiji Road & Thanjavur Sweet/Coffee Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Lively heritage commercial strip famed for gleaming brassware, veena musical instruments, and fresh filter coffee.',
            'Taste authentic Kumbakonam degree coffee, ashoka halwa, and crisp delta banana-leaf meals.',
            'Showcases the gentle unhurried pride of Tamil Nadu’s classic rice-bowl heartland.'
          ]
        }
      ]
    },
    {
      city: 'Rameswaram',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 9.2876,
      lng: 79.3129,
      overview: 'Rameswaram sits on serene Pamban Island linked to mainland India across shimmering turquoise seas, revered as one of Hinduism’s four sacred Char Dham pilgrimage sites. Its endless sculpted granite temple corridors and haunted ghost-town sandbar at Dhanushkodi cast an unforgettable maritime spell.',
      thoughts: 'Drive across the dramatic Pamban bridge at golden hour and hit Dhanushkodi at sunrise before winds whip sand across the tip. Wear modest attire inside Ramanathaswamy Temple and carry dry clothes if taking the sacred 22-well bath.',
      spots: [
        {
          name: 'Ramanathaswamy Jyotirlinga Temple',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Famed island Jyotirlinga temple celebrated for possessing the world’s longest sculpted pillared corridor at 1,212 metres.',
            'Contains 22 sacred freshwater wells (theerthams) inside its sanctum belt where pilgrims bathe for spiritual purification.',
            'Soaring 54-metre eastern gopuram anchors a breathtaking blend of Pandya and Sethupathi Dravidian artistry.'
          ]
        },
        {
          name: 'Dhanushkodi Ghost Town & Arichal Munai',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Eerie windswept sandbar ruined during the devastating 1964 cyclone, extending razor-thin toward Sri Lanka.',
            'Dramatic crumbling ruins of a railway station and church stand starkly beside turquoise Bay of Bengal and Indian Ocean waves.',
            'Arichal Munai tip marks the legendary eastern meeting point revered as the start of Rama Setu.'
          ]
        },
        {
          name: 'Pamban Sea Bridge',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Iconic 2.3-km engineering marvel linking mainland Tamil Nadu to Rameswaram Island across coral-blue Palk Strait waters.',
            'Offers sweeping elevated road viewpoints beside the historic Scherzer rolling lift railway bridge and new vertical span.',
            'Stop safely at designated viewing bays for panoramic sunrise photography.'
          ]
        },
        {
          name: 'Kothandaramaswamy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Remarkable lone white-walled temple standing miraculously undamaged right on the Dhanushkodi lagoon spit after the 1964 cyclone.',
            'Surrounded on three sides by shimmering calm shallow seas dotted with wading herons and flamingos.',
            'Honors the Ramayana scene where Vibhishana sought Lord Rama’s refuge.'
          ]
        },
        {
          name: 'Dr. A.P.J. Abdul Kalam Memorial',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Dignified domed memorial honoring Rameswaram’s beloved son, missile scientist, and former President of India.',
            'Showcases scale rocket replicas, handwritten notes, awards, books, and humble personal belongings.',
            'Inspiring, spotless cultural landmark deeply loved by families and students.'
          ]
        },
        {
          name: 'Agni Theertham Seafront',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Calm wave-sheltered sacred shoreline stretching directly east outside Ramanathaswamy Temple’s main gate.',
            'Pilgrims take peaceful dawn ritual dips before entering the sculpted temple corridors.',
            'Colorful rows of anchored wooden boats frame luminous pastel sunrises over the strait.'
          ]
        },
        {
          name: 'Gandhamadhana Parvatham (Rama’s Footprint)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Highest point on Rameswaram Island capped by a breezy two-storey pillared pavilion.',
            'Preserves sacred stone footprints revered as Lord Rama’s lookout toward Lanka.',
            'Unlocks sweeping 360-degree panoramas spanning coconut groves, temple towers, and twin seas.'
          ]
        },
        {
          name: 'East Car Street & Island Shell Craft Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Bustling pilgrimage bazaar encircling the temple offering authentic island crafts and traditional supplies.',
            'Sells conch shells, rudraksha malas, palm-leaf baskets, pearls, brass lamps, and pure cotton veshtis.',
            'Simple pure-vegetarian tiffin houses serve crispy vadas and classic Tamil meals throughout the day.'
          ]
        }
      ]
    },
    {
      city: 'Kanyakumari',
      category: 'Beach',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 8.0883,
      lng: 77.5385,
      overview: 'Kanyakumari (Cape Comorin) marks the dramatic southernmost tip of mainland India where the Arabian Sea, Bay of Bengal, and Indian Ocean converge visibly in shifting tones of blue. Iconic offshore rock memorials, fiery horizon sunrises and sunsets, and ancient seaside temples lend it magnetic end-of-the-earth wonder.',
      thoughts: 'Time a full-moon evening (Chitra Pournami especially) to watch the crimson sun drop beneath the Arabian Sea at the exact moment a golden moon rises over the Bay of Bengal. Board early ferry tickets to Vivekananda Rock to avoid long queues.',
      spots: [
        {
          name: 'Vivekananda Rock Memorial',
          type: 'Face of the City',
          entryFeeInr: 100,
          avgDurationHrs: 2,
          points: [
            'Graceful red-and-blue granite monument built in 1970 atop a sea-lashed islet 500 metres offshore.',
            'Marks where Swami Vivekananda attained transformative spiritual clarity meditating in December 1892.',
            'Includes a tranquil subterranean Dhyana Mandapam meditation hall paired with a glass skywalk bridge to Thiruvalluvar Statue.'
          ]
        },
        {
          name: 'Thiruvalluvar Statue',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Colossal 133-foot monolithic granite sculpture honoring celebrated classical Tamil philosopher-poet Thiruvalluvar.',
            'Its 133 feet symbolize the 133 chapters of his timeless ethical masterpiece "Tirukkural".',
            'Stands boldly alongside Vivekananda Rock framed dramatically against crashing waves.'
          ]
        },
        {
          name: 'Bhagavathy Amman Temple (Kumari Amman)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient 3,000-year-old Shakti Peetha perched straight above the tri-sea Triveni Sangam shoreline.',
            'Famed for the dazzling diamond nose-ring of Goddess Kanya Devi shining brilliantly inside the dark sanctum.',
            'Traditional dress code applies; eastern portal opens solely five special festival days a year.'
          ]
        },
        {
          name: 'Suchindram Thanumalayan Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Remarkable temple 13 km inland uniquely honoring the Hindu trinity—Shiva, Vishnu, and Brahma—as one lingam.',
            'Features a soaring 134-foot white gopuram, musical granite pillars, and an imposing 22-foot monolithic Hanuman.',
            'Showcases rich fusion of Chera, Chola, Pandya, and Nayaka artistic craftsmanship.'
          ]
        },
        {
          name: 'Padmanabhapuram Palace (Day Excursion)',
          type: 'Heritage & Fort',
          entryFeeInr: 40,
          avgDurationHrs: 2,
          points: [
            'Asia’s largest surviving traditional wooden palace complex built in the 16th century for Travancore kings.',
            'Dazzles with glossy black-polished floors crafted from burnt coconut shells, egg whites, and lime.',
            'Carved rosewood ceilings, mica windows, and hanging brass lamps make it a museum-grade masterpiece.'
          ]
        },
        {
          name: 'Sunset View Point & Triveni Sangam',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Wide rocky promontory watching three distinct seas mingle visibly along shifting foam lines.',
            'Iconic spot for watching dazzling sunrises in the east and equally theatrical sunsets dropping into the west.',
            'Vibrant evening boardwalk buzzes with fresh snacks, photographers, and cool salt spray.'
          ]
        },
        {
          name: 'Our Lady of Ransom Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Soaring pure-white Gothic church rising 153 feet right beside the fishing coast, crowned with a pure gold cross.',
            'Built in honor of Mother Mary as a protective beacon for local coastal fishermen.',
            'Glows luminously like a silver castle beside evening waves.'
          ]
        },
        {
          name: 'Main Road Bazaar & Seashell Handicraft Plaza',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Lively waterfront market street lined with bright stalls replacing malls at the peninsula tip.',
            'Sells polished seashells, palm-leaf boxes, wooden crafts, Kanyakumari banana chips, and pure cotton clothing.',
            'Pick up famed aromatic Marthandam forest honey and coastal spices before heading onward.'
          ]
        }
      ]
    },
    {
      city: 'Ooty',
      category: 'Hill Station',
      bestSeason: 'Oct–Jun',
      recommendedDays: 3,
      lat: 11.4102,
      lng: 76.6950,
      overview: 'Ooty (Udhagamandalam), the timeless "Queen of Hill Stations", sprawls across undulating Nilgiri peaks at 2,240 metres draped in aromatic eucalyptus, shola forests, and manicured tea estates. Linked via the UNESCO Nilgiri Mountain Railway toy train, it retains unmistakable colonial charm and brisk crisp air.',
      thoughts: 'Book the morning blue toy train seat between Mettupalayam and Coonoor/Ooty weeks ahead—it climbs through dramatic viaducts and forests at unhurried speed. Stay around quieter Coonoor or Lovedale to dodge weekend town jams.',
      spots: [
        {
          name: 'Nilgiri Mountain Railway (UNESCO Toy Train)',
          type: 'Face of the City',
          entryFeeInr: 205,
          avgDurationHrs: 2,
          points: [
            'Iconic century-old metre-gauge rack-and-pinion mountain railway celebrated as a UNESCO World Heritage treasure.',
            'Chugs charmingly through 16 tunnels, 250 stone bridges, cascading waterfalls, and endless tea gardens.',
            'Blue-and-cream wooden coaches linking Mettupalayam, Coonoor, and Ooty define the classic Nilgiri experience.'
          ]
        },
        {
          name: 'Government Botanical Gardens',
          type: 'Nature & Viewpoint',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Historic 55-acre terraced garden established in 1848 sprawling gracefully along Doddabetta’s lower slopes.',
            'Houses over 650 exotic botanical species including a remarkable 20-million-year-old fossilized tree trunk.',
            'Hosts the famous annual May Flower Show drawing visitors from across southern India.'
          ]
        },
        {
          name: 'Doddabetta Peak',
          type: 'Nature & Viewpoint',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Highest summit in the Nilgiri Mountains rising proudly to 2,637 metres just 9 km outside Ooty.',
            'Features a hilltop telescope house delivering sweeping views across Coimbatore plains and Chamundi horizons.',
            'Arrive right at 8:00 AM before afternoon valley fog curtains the forested panorama.'
          ]
        },
        {
          name: 'Ooty Lake & Boat House',
          type: 'Beach & Lake',
          entryFeeInr: 25,
          avgDurationHrs: 1.5,
          points: [
            'Scenic 65-acre artificial lake created in 1824 by British collector John Sullivan framed by swaying eucalyptus.',
            'Offers relaxing rowboats, pedal boats, cycling loops, and lively waterfront snack kiosks.',
            'Classic nostalgic family outing glowing warmly in misty late-afternoon light.'
          ]
        },
        {
          name: 'Murugan Temple, Elk Hill',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Prominent hilltop Lord Murugan shrine overlooking Ooty town beside a towering 40-foot golden statue.',
            'Surrounded by serene cypress slopes and sweeping valley views far calmer than the busy town center.',
            'Celebrates vibrant Thai Poosam devotion cherished by local Nilgiri communities.'
          ]
        },
        {
          name: 'St. Stephen’s Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Oldest surviving church in the Nilgiris consecrated in 1830 using massive timber beams hauled from Tipu Sultan’s palace.',
            'Features delicate stained-glass panels, carved walnut pews, and a peaceful mossy graveyard.',
            'Quiet architectural jewel anchored gracefully along Ooty’s wooded upper ridge.'
          ]
        },
        {
          name: 'Tea Factory & Chocolate Museum',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Interactive hilltop factory demonstrating the complete leaf-to-cup journey of orthodox Nilgiri tea.',
            'Paired right beside a fragrant artisanal chocolate workshop crafting fresh dark, almond, and truffle bars.',
            'Includes warm complimentary cups of freshly brewed cardamom hill tea.'
          ]
        },
        {
          name: 'Charring Cross & Commercial Road Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Ooty’s historic main shopping crossroads brimming with colonial bakeries, woolens, and tea emporiums.',
            'Stock up on authentic Nilgiri white and masala teas, pure eucalyptus oil, varkey biscuits, and homemade chocolates.',
            'Also features warm wool shawls and hand-embroidered Toda tribal shawls bearing striking red-black motifs.'
          ]
        }
      ]
    },
    {
      city: 'Kodaikanal',
      category: 'Hill Station',
      bestSeason: 'Sep–May',
      recommendedDays: 3,
      lat: 10.2381,
      lng: 77.4892,
      overview: 'Kodaikanal, the "Princess of Hill Stations", clings gracefully to a misty Palani Hills ridge at 2,133 metres above Madurai’s plains. Centered around a sparkling star-shaped lake ringed by pine woods and sheer granite cliffs, it charms travelers with quiet walks, homemade cheeses, and drifting mountain fog.',
      thoughts: 'Cycle the 5-km lakeside road at 7:00 AM when crisp mist drifts across silver water and barely a horn honks. Escape town crowds completely by spending a day in peaceful Poombarai and Mannavanur villages.',
      spots: [
        {
          name: 'Kodaikanal Lake (Kodai Lake)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Iconic 60-acre star-shaped man-made lake created in 1863 forming the radiant heart of Kodaikanal.',
            'Framed by a flat 5-km pedestrian-and-cycling loop shadowed by weeping willows and colonial bungalows.',
            'Offers peaceful rowboats, pedal boats, and misty horse rides along calm wooded banks.'
          ]
        },
        {
          name: 'Coaker’s Walk',
          type: 'Nature & Viewpoint',
          entryFeeInr: 20,
          avgDurationHrs: 1,
          points: [
            'Dramatic 1-km paved cliffside footpath sculpted along the steep southern edge of Kodai ridge in 1872.',
            'Clear mornings unveil jaw-dropping views cascading straight down toward Dolphin’s Nose, Pambar River, and Madurai plains.',
            'Watch carefully for the rare Brocken Spectre optical halo phenomenon cast on swirling afternoon mist.'
          ]
        },
        {
          name: 'Pillar Rocks & Pine Forest',
          type: 'Nature & Viewpoint',
          entryFeeInr: 10,
          avgDurationHrs: 1.5,
          points: [
            'Three colossal vertical granite monoliths soaring 400 feet straight out of steep emerald valley clouds.',
            'Paired nearby with dreamy silent towering pine groves carpeted cleanly in fragrant golden needles.',
            'Iconic scenic corridor along the quiet misty upper ridge loop.'
          ]
        },
        {
          name: 'Kurinji Andavar Murugan Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Revered hilltop temple dedicated to Lord Murugan, named after the rare Neelakurinji flower blooming every 12 years.',
            'Front courtyard frames sweeping panoramic views across northern Palani terraced farms and Vaigai plains.',
            'Celebrated for crisp peaceful dawn chants far above town traffic.'
          ]
        },
        {
          name: 'Kuzhandai Velappar Temple, Poombarai',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic 3,000-year-old Murugan shrine nestled amidst breathtaking stepped garlic terraces 18 km west.',
            'Approach road itself rivals alpine passes with dramatic emerald amphitheaters of farmland.',
            'Offers unspoilt rural hill serenity away from weekend day-trip crowds.'
          ]
        },
        {
          name: 'La Salette Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Charming 1866 cobalt-blue and crisp-white hill chapel perched peacefully overlooking the misty valley.',
            'Reflects Kodaikanal’s unique Indo-French and American missionary founding history.',
            'Soft bell chimes echo romantically across pine-covered ridges.'
          ]
        },
        {
          name: 'Bryant Park & Flora Showcase',
          type: 'Museum & Culture',
          entryFeeInr: 30,
          avgDurationHrs: 1.5,
          points: [
            '20-acre manicured botanical park directly adjoining the lake displaying rare hybrids, roses, and glasshouse cacti.',
            'Features a celebrated 160-year-old eucalyptus tree alongside sweeping grassy lawns perfect for families.',
            'Hosts the vibrant annual May Horticultural Show drawing flower lovers statewide.'
          ]
        },
        {
          name: 'Anna Salai & Bazaar Road Chocolate Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Bustling high-street market replacing modern malls with charming artisanal bakeries and farm shops.',
            'Pick up handmade Belgian-style Kodai chocolates, artisanal farm cheeses, wild honey, organic carrots, and eucalyptus balm.',
            'Warm up with freshly toasted sourdough and rich hill-grown filter coffee.'
          ]
        }
      ]
    },
    {
      city: 'Coimbatore',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 11.0168,
      lng: 76.9558,
      overview: 'Coimbatore, the enterprising "Manchester of South India", sits serenely beneath the dramatic Nilgiri foothills bathed in year-round breezy mountain drafts. Celebrated for thriving textile engineering, warm Kongu hospitality, iconic Dhyanalinga spiritual retreats, and crisp savory street food, it anchors western Tamil Nadu.',
      thoughts: 'Dedicate a tranquil afternoon to the Isha Yoga Center facing the Velliangiri hills—arrive before 5:00 PM for the serene sunset glow behind the colossal Adiyogi statue. Sample authentic Kongu arisi paruppu sadam and crisp Annapoorna filter coffee.',
      spots: [
        {
          name: 'Adiyogi Shiva Statue & Isha Yoga Center',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Colossal 112-foot blackened steel bust of Shiva as Adiyogi set dramatically against the misty Velliangiri Mountains.',
            'Recognized by Guinness World Records as the world’s largest bust sculpture, glowing nightly in light-and-sound shows.',
            'Adjacent Dhyanalinga meditation dome welcomes silent reflection inside an acoustically profound pillarless hall.'
          ]
        },
        {
          name: 'Marudhamalai Murugan Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered 12th-century hilltop temple rising amid lush Western Ghats ridges 15 km northwest of town.',
            'Counted affectionately as the seventh abode of Lord Murugan, framed by medicinal herb forests and stone steps.',
            'Unlocks sweeping golden-hour panoramas across Coimbatore’s breezy skyline.'
          ]
        },
        {
          name: 'Perur Pateeswarar Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient 2nd-century Chola-era Shiva temple along the sacred Noyyal River famed for sublime granite sculpture.',
            'Its Kanagasabha dance hall showcases dazzling life-size carved pillars of Nataraja, Ganesha, and musicians.',
            'Preserves rare quiet antiquity within busy modern suburban limits.'
          ]
        },
        {
          name: 'Brookefields Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Coimbatore’s premier contemporary shopping mall on Krishnasamy Road housing top fashion flagships.',
            'Includes multi-screen SPI Cinemas, family bowling, vibrant food court, and breezy atrium cafés.',
            'Favorite air-conditioned weekend rendezvous connecting Race Course and RS Puram.'
          ]
        },
        {
          name: 'Gass Forest Museum',
          type: 'Museum & Culture',
          entryFeeInr: 15,
          avgDurationHrs: 1,
          points: [
            'Fascinating 1902 colonial forestry museum housed inside the historic Forest College Campus.',
            'Exhibits massive timber cross-sections, antique wildlife specimens, indigenous tribal tools, and rare butterflies.',
            'Quiet shaded oasis steeped in over a century of natural history.'
          ]
        },
        {
          name: 'Gedee Car Museum',
          type: 'Museum & Culture',
          entryFeeInr: 100,
          avgDurationHrs: 1.5,
          points: [
            'Immaculate private automotive museum honoring Coimbatore’s celebrated engineering heritage and inventor G.D. Naidu.',
            'Showcases over 100 rare vintage classics including Benz Patent-Motorwagen replicas, Rolls-Royces, and microcars.',
            'Delightfully curated indoor stop for families and gearheads alike.'
          ]
        },
        {
          name: 'Kovai Kutralam Waterfalls',
          type: 'Nature & Viewpoint',
          entryFeeInr: 50,
          avgDurationHrs: 2.5,
          points: [
            'Refreshing forested mountain cascade tucked inside Siruvani Hills 37 km west, famed for India’s sweetest drinking water.',
            'Reached by short scenic eco-shuttle ride followed by a cool shaded woodland walk.',
            'Closes strictly late afternoon to preserve pristine elephant corridor habitats.'
          ]
        },
        {
          name: 'RS Puram & Oppanakara Street Bazaar',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'RS Puram sparkles with chic boutiques, bakeries, and heritage restaurants while Oppanakara buzzes with textiles.',
            'Best district to sample legendary Kongu ghee roast, Sree Annapoorna sambar-idli, and frothy filter coffee.',
            'Authentic cotton apparel straight from neighboring Tiruppur and local mills makes great bargains.'
          ]
        }
      ]
    },
    {
      city: 'Chettinad (Karaikudi)',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 10.0731,
      lng: 78.7805,
      overview: 'Chettinad, anchored by historic Karaikudi, unfolds across 70+ dusty-gold villages studded with colossal 19th-century palatial mansions built by globe-trotting Nagarathar merchants. Famed worldwide for fiery pepper-spiced cuisine, Burma-teak interiors, handmade Athangudi floor tiles, and labyrinthine antique bazaars, it is Tamil Nadu’s most evocative hidden gem.',
      thoughts: 'Stay inside a lovingly restored heritage Chettinad bungalow for authentic slow-cooked pepper chicken, kuzhi paniyaram, and evening courtyard silence. Walk slowly through Kanadukathan streets peering past towering carved Burma-teak doorways.',
      spots: [
        {
          name: 'Chettinad Mansions of Kanadukathan',
          type: 'Face of the City',
          entryFeeInr: 50,
          avgDurationHrs: 2.5,
          points: [
            'Extraordinary architectural cluster of sprawling palatial homes fusing Tamil courtyards with Belgian glass and Italian marble.',
            'Highlights the iconic Chettinad Palace showcasing Burma-teak pillars, vast marriage halls, and ornate stucco parapets.',
            'Evokes the staggering maritime wealth of 19th–20th century Nattukottai Chettiar merchant families.'
          ]
        },
        {
          name: 'Athangudi Handmade Tile Workshops',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Traditional village workshops preserving centuries-old craft of sun-dried geometric Athangudi cement floor tiles.',
            'Artisans pour bright natural mineral oxides over glass frames creating glossy stain-free designs by hand.',
            'Visitors watch every rhythmic step live and can even carry boxed sample tiles home.'
          ]
        },
        {
          name: 'Karpaga Vinayagar Temple, Pillayarpatti',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Celebrated 4th-century rock-cut cave temple 12 km west housing a massive 6-foot monolithic Lord Ganesha.',
            'Uniquely sculpted with just two arms facing north inside a deep granite hillside cavern.',
            'Draws devoted pilgrims statewide throughout Vinayaka Chaturthi and quiet weekday mornings.'
          ]
        },
        {
          name: 'Kundrakudi Shanmughanathar Murugan Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Scenic hilltop Pandya-era Murugan shrine rising gracefully from granite outcrops overlooking green ponds.',
            'Famed for ancient rock-cut caves beneath the hill and vibrant temple peacock imagery.',
            'Quiet breezy elevation offering wide vistas across classic Sivaganga countryside.'
          ]
        },
        {
          name: 'Thirumayam Fort',
          type: 'Heritage & Fort',
          entryFeeInr: 25,
          avgDurationHrs: 1.5,
          points: [
            'Imposing 1687 ring-fort perched dramatically atop a jagged rock hill enclosing ancient rock-cut Shiva and Vishnu shrines.',
            'Historic stronghold tied closely to brave resistance against British colonial rule in South India.',
            'Panoramic top bastions sweep across thorny tanks, palm groves, and rural red-tile villages.'
          ]
        },
        {
          name: 'Vairavanpatti & Kottaiyur Village Trails',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Atmospheric lesser-visited heritage hamlets framed by quiet temple tanks (ooranis) and weathered mansions.',
            'Reflects Chettinad’s ingenious ancient rainwater harvesting network sustaining dry plains across centuries.',
            'Golden afternoon strolls deliver cinematic architectural framing without tour crowds.'
          ]
        },
        {
          name: 'Karaikudi Muneeswaran Market & Antique Street',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Legendary treasure-hunter’s bazaar lined with warehouses brimming with vintage brass vessels, Burma-teak chests, and porcelain.',
            'Also hosts vibrant shops selling GI-tagged Kandaangi cotton sarees famed for bold checked hues.',
            'Authentic Chettinad retail experience unmatched anywhere else in southern India.'
          ]
        },
        {
          name: 'Chettinad Culinary & Handloom Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Sample iconic freshly ground spice blends across kara kozhi, mutton chukka, appam, and crisp vellai paniyaram.',
            'Visit local women’s weaving cooperatives keeping heritage Kandaangi handloom traditions alive.',
            'Pick up tin packs of authentic Chettinad pepper masala and kavuni arisi (black rice) dessert mix.'
          ]
        }
      ]
    }
  ],
  'Telangana': [
    {
      city: 'Hyderabad',
      category: 'City',
      bestSeason: 'Oct–Mar',
      recommendedDays: 3,
      lat: 17.3850,
      lng: 78.4867,
      overview: 'Hyderabad, Telangana’s dazzling "City of Pearls", fuses royal Qutb Shahi and Nizam grandeur in the Old City with soaring glass IT skyscrapers in HITEC City. Celebrated worldwide for aromatic dum biryani, glistening pearl bazaars, historic forts, and warm Deccan hospitality, it is one of India’s most unforgettable metropolises.',
      thoughts: 'Hit Charminar and Laad Bazaar early morning before traffic packs every inch, then climb Golconda Fort at 4:00 PM for blazing sunset views and the acoustic light show. Finish with Irani chai and Osmania biscuits at Nimrah Cafe.',
      spots: [
        {
          name: 'Charminar',
          type: 'Face of the City',
          entryFeeInr: 25,
          avgDurationHrs: 1.5,
          points: [
            'Iconic 1591 Indo-Islamic monument built by Muhammad Quli Qutb Shah crowning the vibrant heart of Old Hyderabad.',
            'Four soaring 56-metre minarets adorned with graceful stucco arches frame views over busy heritage bazaars.',
            'Illuminated luminously after dusk, anchoring nearby Mecca Masjid and iconic pearl lanes.'
          ]
        },
        {
          name: 'Golconda Fort',
          type: 'Heritage & Fort',
          entryFeeInr: 25,
          avgDurationHrs: 2.5,
          points: [
            'Colossal 16th-century granite fortress that once guarded the legendary diamond vaults yielding Koh-i-Noor and Hope gems.',
            'Renowned for astonishing acoustic engineering where a handclap at Fateh Darwaza echoes clearly 1 km uphill.',
            'Sweeping top-citadel sunsets and evening sound-and-light narratives bring Qutb Shahi history vibrantly alive.'
          ]
        },
        {
          name: 'Birla Mandir',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Radiant pure-white Rajasthani marble temple perched 280 feet atop Kala Pahad overlooking Hussain Sagar Lake.',
            'Blends Dravidian, Rajasthani, and Utkala architectural lines seamlessly with crisp sculpted Ramayana friezes.',
            'Unmatched serene glowing evening vantage point framing the glittering city skyline.'
          ]
        },
        {
          name: 'Salar Jung Museum',
          type: 'Museum & Culture',
          entryFeeInr: 50,
          avgDurationHrs: 2.5,
          points: [
            'One of the world’s largest one-man art collections gathered passionately by former Nizam prime minister Salar Jung III.',
            'Showcases the exquisite marble "Veiled Rebecca", Tipu Sultan’s ivory chairs, Mughal jades, and rare manuscripts.',
            'Draws crowds hourly to watch the antique musical clock strike with miniature mechanical figures.'
          ]
        },
        {
          name: 'Hussain Sagar Lake & Necklace Road',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Historic 1563 heart-shaped urban lake spanned by an iconic 18-metre monolithic Buddha statue on Gibraltar Rock.',
            'Board evening ferry cruises or stroll along breezy Necklace Road lined with glowing parks and lakeside cafés.',
            'Creates an unmistakable mirror backdrop bridging old Hyderabad and Secunderabad.'
          ]
        },
        {
          name: 'Sarath City Capital Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'One of India’s largest contemporary shopping malls in Kondapur spanning eight massive stylish levels.',
            'Features 430+ global and Indian brands, AMB luxury multiplex, trampoline arena, and vast dining courts.',
            'Premier air-conditioned hangout anchoring modern west Hyderabad’s bustling Cyberabad belt.'
          ]
        },
        {
          name: 'Chowmahalla Palace & Mecca Masjid',
          type: 'Spiritual & Shrine',
          entryFeeInr: 100,
          avgDurationHrs: 2,
          points: [
            'Opulent seat of the Asaf Jahi Nizams dazzling with Belgian crystal chandeliers, vintage Rolls-Royces, and fountains.',
            'Steps away stands monumental 17th-century Mecca Masjid crafted using massive monolithic granite arches.',
            'Together they preserve royal Deccan elegance amid historic alleyways.'
          ]
        },
        {
          name: 'Laad Bazaar & Paradise/Shadab Biryani Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Centuries-old pedestrian market radiating straight from Charminar famed for sparkling lac bangles and Hyderabadi pearls.',
            'Surrounding historic kitchens serve legendary slow-cooked Kachche Gosht dum biryani, haleem, and double ka meetha.',
            'Complete the classic Deccan loop with steaming Irani chai and flaky Osmania biscuits.'
          ]
        }
      ]
    },
    {
      city: 'Warangal',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 17.9689,
      lng: 79.5941,
      overview: 'Warangal, historic 12th–14th century capital of the illustrious Kakatiya dynasty, gleams with iconic carved stone gateways, intricate black-basalt temples, and serene man-made lakes. Adjacent Ramappa Temple holds proud UNESCO World Heritage status for floating-brick engineering and sublime classical sculpture.',
      thoughts: 'Dedicate a crisp half-day exclusively to Ramappa Temple (70 km northeast)—its dancing bracket sculptures carved in polished black dolerite are breathtaking. Stop by Laknavaram Lake’s dramatic red suspension bridge before returning to town.',
      spots: [
        {
          name: 'Warangal Fort & Kakatiya Kala Thoranam',
          type: 'Face of the City',
          entryFeeInr: 25,
          avgDurationHrs: 2,
          points: [
            'Monumental four towering sculpted stone gateways ("Thoranas") proudly adapted as the official emblem of Telangana.',
            'Encircles massive concentric earthen ramparts, ruined Shiva plinths, and finely carved 12th-century monoliths.',
            'Illuminated softly at dusk across manicured grassy lawns brimming with timeless Deccan history.'
          ]
        },
        {
          name: 'Thousand Pillar Temple (Rudreswara Temple)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Star-shaped 1163 CE Kakatiya architectural jewel dedicated to Shiva, Vishnu, and Surya inside Hanamkonda.',
            'Celebrated for mirror-polished basalt pillars, intricate perforated stone screens, and a luminous black Nandi.',
            'Restored beautifully atop a raised granite platform ringed by tranquil garden walkways.'
          ]
        },
        {
          name: 'Ramappa Temple (UNESCO World Heritage)',
          type: 'Famous Temple',
          entryFeeInr: 25,
          avgDurationHrs: 2,
          points: [
            'Exquisite 1213 CE masterpiece named uniquely after its chief sculptor Ramappa rather than the ruling monarch.',
            'Engineered ingeniously on sandbox foundations crowned by ultra-lightweight porous bricks that actually float in water.',
            'Famous for impossibly delicate life-size Madanika dancer brackets glistening smoothly in dark dolerite stone.'
          ]
        },
        {
          name: 'Bhadrakali Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient 625 CE Chalukyan goddess shrine perched dramatically on a rocky hillock beside serene Bhadrakali Lake.',
            'Revered deeply across Telangana as home to the royal patron deity of the historic Kakatiya dynasty.',
            'Peaceful rock-strewn shoreline transforms magically into crimson hues during sunset.'
          ]
        },
        {
          name: 'Laknavaram Lake & Hanging Bridge',
          type: 'Beach & Lake',
          entryFeeInr: 20,
          avgDurationHrs: 2,
          points: [
            'Stunning 10,000-acre Kakatiya-era irrigation lake dotted cleanly with 13 lush green hilly islands.',
            'A cheerful red cable suspension bridge links misty shoreline islets for panoramic water views.',
            'Offers relaxing speedboating, kayaks, and calm picnic spots amid forested Mulugu hills.'
          ]
        },
        {
          name: 'Warangal City Centre & Asian Sridevi Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Modern compact shopping malls in Hanamkonda hosting branded fashion, multiplex screens, and dining spots.',
            'Convenient air-conditioned break between hot afternoon granite ruins and evening lakeside breezes.',
            'Easy highway links straight across the twin-city transit corridor.'
          ]
        },
        {
          name: 'Kush Mahal & Fort Heritage Garden',
          type: 'Museum & Culture',
          entryFeeInr: 10,
          avgDurationHrs: 1,
          points: [
            'Dramatic towering 16th-century rectangular audience hall standing gracefully inside Warangal Fort’s inner ring.',
            'Nearby open-air ASI sculpture garden showcases finely chiseled lintels, guardians, and inscriptions.',
            'Reveals the architectural transition from Kakatiya granite to Qutb Shahi vaulted lime mortar.'
          ]
        },
        {
          name: 'Hanamkonda Chowrastha & Pembarthi Brass Bazaar',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Vibrant regional shopping lane offering famous GI-tagged Warangal cotton dhurries (rugs) and brass crafts.',
            'Sample authentic Telangana sarva pindi, sakinalu rice snacks, and fiery gongura biryani at local kitchens.',
            'Celebrates deep living artisan traditions across the entire district.'
          ]
        }
      ]
    },
    {
      city: 'Nagarjuna Sagar',
      category: 'Nature',
      bestSeason: 'Oct–Feb',
      recommendedDays: 2,
      lat: 16.5768,
      lng: 79.3125,
      overview: 'Nagarjuna Sagar cradles one of the world’s largest masonry dams spanning the mighty Krishna River between rolling Telangana and Andhra hills. Rising serenely inside its sapphire reservoir lies Nagarjunakonda Island—a remarkable open-air museum rescuing 2,000-year-old Buddhist monasteries relocated safely before flooding.',
      thoughts: 'Board the morning launch boat to Nagarjunakonda Island early—the museum closes Fridays and last ferry departs by early afternoon. Pair dam viewpoints with roaring Ethipothala Falls just 11 km downstream.',
      spots: [
        {
          name: 'Nagarjuna Sagar Dam',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Colossal 124-metre-tall masonry gravity dam completed in 1967 cradling India’s third-largest artificial reservoir.',
            'Twenty-six sweeping spillway gates roar dramatically across emerald gorges during peak monsoon release.',
            'Scenic hilltop viewpoints unlock massive river panoramas stretching across twin states.'
          ]
        },
        {
          name: 'Nagarjunakonda Island & Museum',
          type: 'Museum & Culture',
          entryFeeInr: 100,
          avgDurationHrs: 3,
          points: [
            'Unique island museum reached by 1-hour scenic boat ride preserving ancient Buddhist ruins salvaged before dam flooding.',
            'Showcases reconstructed 3rd-century Ikshvaku stupas, monasteries, bathing ghats, and exquisite limestone panels.',
            'Named after revered Mahayana Buddhist scholar Acharya Nagarjuna who taught philosophy here.'
          ]
        },
        {
          name: 'Ethipothala Waterfalls',
          type: 'Nature & Viewpoint',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Dramatic 70-foot cascade formed where three hill streams plunge into a rocky blue-green lagoon.',
            'Illuminated atmospherically at dusk and framed by scenic cliff viewing galleries and a crocodile breeding center.',
            'Surrounded by misty shrub cliffs only 11 km downstream of the main dam.'
          ]
        },
        {
          name: 'Anupu Buddhist Amphitheatre Ruins',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Reconstructed Greco-Roman-style open-air stepped amphitheatre nestled quietly along the eastern reservoir shore.',
            'Originally excavated beside ancient university lecture halls dating back to the 3rd–4th centuries CE.',
            'Unmistakably serene viewpoint free of tour buses and hawkers.'
          ]
        },
        {
          name: 'Nandikonda Lord Shiva & Ranganatha Shrines',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Historic lakeside shrines relocated safely from the submerged valley floor to higher rocky ground.',
            'Reflect continuous sacred heritage linking ancient Ikshvaku dynasties with living rural devotion.',
            'Calm morning temple bells drift effortlessly over wide blue waters.'
          ]
        },
        {
          name: 'Buddhavanam Heritage Park',
          type: 'Spiritual & Shrine',
          entryFeeInr: 40,
          avgDurationHrs: 1.5,
          points: [
            'Expansive 274-acre themed Buddhist heritage park in Nandikonda showcasing replica stupas and meditation gardens.',
            'Features a towering 108-foot Maha Stupa museum illustrating Buddha’s life through tranquil relief carvings.',
            'Peaceful well-landscaped attraction highlighting Telangana’s global Buddhist tourism corridor.'
          ]
        },
        {
          name: 'Vijayapuri South Reservoir Sunset Point',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Wide rocky promontory offering calm lakeside sunsets and cool evening breezes off the vast dam basin.',
            'Local fishing boats and migratory waterbirds trace tranquil golden ripples across the horizon.',
            'Perfect unhurried finale before dinner at lakeside Haritha resort.'
          ]
        },
        {
          name: 'Hill Colony Market & Dam Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Neat township shopping lane serving local dam staff, villagers, and weekend travelers.',
            'Sells regional cotton textiles, Buddhist keepsakes, crisp groundnut snacks, and hot Telugu meals.',
            'Simple honest town atmosphere centered beside the boat launch road.'
          ]
        }
      ]
    },
    {
      city: 'Bhadrachalam',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 2,
      lat: 17.6688,
      lng: 80.8936,
      overview: 'Bhadrachalam rests peacefully along the sweeping Godavari River amid forested hills in eastern Telangana, revered as South India’s premier pilgrimage town dedicated to Lord Rama. Its hilltop temple and the serene nearby forest hamlet of Parnasala are steeped deeply in Ramayana lore.',
      thoughts: 'Take an early morning dip along the clean Godavari ghats before entering Sita Ramachandraswamy Temple to miss long afternoon heat queues. Reserve half a day to drive up to quiet Parnasala forest cottage and Papi Hills boat gateways.',
      spots: [
        {
          name: 'Sri Sita Ramachandraswamy Temple',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Celebrated 17th-century hilltop temple built by devoted saint-treasurer Kancharla Gopanna ("Bhakta Ramadasu").',
            'Enshrines a rare four-armed Lord Rama holding conch and discus alongside Sita and Lakshmana.',
            'Hosts the colossal Sri Rama Navami celestial wedding festival drawing lakhs of devotees annually.'
          ]
        },
        {
          name: 'Parnasala Forest Shrine (35 km)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Idyllic woodland river village revered as the forest dwelling site of Rama, Sita, and Lakshmana during exile.',
            'Exhibits dramatic scenes of the Ramayana alongside rocky riverside imprints and tranquil bathing ghats.',
            'Framed cleanly by dense emerald Eastern Ghats forest slopes.'
          ]
        },
        {
          name: 'Godavari River Ghats & Boating Point',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Broad sweeping stone steps descending gracefully to Telangana’s widest sacred stretch of the Godavari River.',
            'Scenic bridge viewpoints and boat departures launch unforgettable excursions deeper toward Papikondalu gorges.',
            'Evening oil lamps shimmering softly across calm water evoke timeless riverside spirituality.'
          ]
        },
        {
          name: 'Papikondalu Gorge River Cruise (Gateway)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 1200,
          avgDurationHrs: 4,
          points: [
            'Day-long scenic boat journey cruising gracefully through towering forested hills narrowing dramatically around the Godavari.',
            'Nicknamed the Kashmir of the South for mist-draped emerald banks and serene tribal hamlets.',
            'Includes fresh riverside Andhra-Telangana vegetarian meals served right on deck.'
          ]
        },
        {
          name: 'Jatayu Pakka (Yatiraja Hill)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Quiet scenic hillock near Parnasala tied traditionally to the noble eagle Jatayu’s valiant stand.',
            'Offers peaceful breezes and wide rural views across palm-studded river plains.',
            'Pleasant photographic detour away from busier temple avenues.'
          ]
        },
        {
          name: 'Abhaya Anjaneya Swamy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Revered Hanuman shrine standing faithfully beside the sacred main Rama precinct overlooking town.',
            'Devotees traditionally conclude Bhadrachalam darshan with quiet prayers here.',
            'Glowing evening lamps add crisp devotional serenity.'
          ]
        },
        {
          name: 'Bhakta Ramadasu Dhyana Mandiram',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Peaceful cultural hall honoring saint-composer Ramadasu whose moving Carnatic keertanas shaped Telugu devotion.',
            'Displays murals recounting his imprisonment in Golconda Fort and unwavering musical faith.',
            'Calm spiritual pause just minutes from the temple staircase.'
          ]
        },
        {
          name: 'Temple Street Market & Tribal Handloom Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Bustling pedestrian bazaar lining the temple approach selling brass lamps, wooden toys, and cotton sarees.',
            'Adjacent stalls offer wild Koya tribal forest honey, bamboo crafts, and spicy Telangana pickles.',
            'Stop for piping hot pure-veg meals and sweet laddu prasadam before departing.'
          ]
        }
      ]
    },
    {
      city: 'Yadagirigutta',
      category: 'Spiritual',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 17.5886,
      lng: 78.9437,
      overview: 'Yadagirigutta (Yadadri) rises dramatically atop a sculpted granite hill just 60 km northeast of Hyderabad, showcasing one of contemporary India’s most breathtaking black-stone temple reconstructions. Dedicated to Lord Lakshmi Narasimha Swamy, it seamlessly fuses timeless Kakatiya masonry with modern pilgrimage amenities.',
      thoughts: 'Plan an evening visit around 6:00 PM when subtle warm architectural lighting illuminates every carved Krishna Shila granite pillar against twilight skies. Combine easily as a half-day road trip from Hyderabad alongside Surendrapuri.',
      spots: [
        {
          name: 'Sri Lakshmi Narasimha Swamy Temple, Yadadri',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Magnificent cave-sanctum hilltop temple rebuilt entirely in sculpted black Krishna Shila granite without steel or cement.',
            'Boasts seven soaring intricately carved Dravidian gopurams and an expansive gleaming marble plaza.',
            'Houses five revered manifestations of Narasimha worshipped continuously since antiquity.'
          ]
        },
        {
          name: 'Surendrapuri Mythological Theme Park',
          type: 'Museum & Culture',
          entryFeeInr: 350,
          avgDurationHrs: 2.5,
          points: [
            'Unique 18-acre cultural museum 4 km away displaying intricate life-size replicas of India’s most revered temples.',
            'Walk through dramatic tableaux illustrating episodes from the Ramayana, Mahabharata, and Puranas.',
            'Widely appreciated by families introducing children playfully to Indian sacred architecture.'
          ]
        },
        {
          name: 'Bhongir Fort (Day Excursion)',
          type: 'Heritage & Fort',
          entryFeeInr: 20,
          avgDurationHrs: 2.5,
          points: [
            'Dramatic 10th-century Chalukyan fort perched atop a solitary 500-foot egg-shaped monolithic granite boulder 15 km away.',
            'Reached by exhilarating carved stone steps rewarding climbers with sweeping panoramic Deccan views.',
            'Popular sunrise trekking destination visible for miles along the Hyderabad–Warangal highway.'
          ]
        },
        {
          name: 'Pathagutta Old Narasimha Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Original tranquil hilltop cave shrine just 1 km down the ridge revered long before the main hill expansion.',
            'Far quieter and deeply atmospheric, ideal for serene reflection under natural rocky boulders.',
            'Offers picturesque vantage angles gazing back toward the glittering main Yadadri complex.'
          ]
        },
        {
          name: 'Someswara Swamy Shrine, Kolanupaka (Nearby)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered 2,000-year-old historic village temple nearby housing a rare magnificent emerald Mahavira Jain shrine too.',
            'Celebrated for extraordinary red-sandstone carvings and ancient Chalukyan inscriptions.',
            'Rich multi-faith heritage jewel tucked just off the highway.'
          ]
        },
        {
          name: 'Yadadri Hilltop Sunset Plaza & Pushkarini',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Clean breezy stone terraces encircling the hill temple revealing boundless Telangana farmland horizons.',
            'Below lies the spotless stepped ceremonial tank reflecting illuminated granite towers every evening.',
            'Designed with electric buggies and wide shady walkways for effortless senior-friendly access.'
          ]
        },
        {
          name: 'Sri Ramalingeswara Shrine (Hilltop)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Peaceful companion Shiva sanctuary gracefully integrated beside the main Narasimha prakaram.',
            'Pilgrims traditionally include this calm stop while completing the circumambulation loop.',
            'Exemplifies South India’s harmonious Shaiva–Vaishnava temple heritage.'
          ]
        },
        {
          name: 'Pochampally Handloom Village & Temple Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Town market sells temple brassware, laddu prasadam, and traditional souvenirs along the hill base.',
            'Nearby UNWTO-recognized Best Tourism Village of Bhoodan Pochampally dazzles with GI-tagged Ikat silk sarees.',
            'Direct loom visits reveal mesmerizing tie-dye weaving mastery straight from artisan homes.'
          ]
        }
      ]
    },
    {
      city: 'Medak',
      category: 'Heritage',
      bestSeason: 'Oct–Mar',
      recommendedDays: 1,
      lat: 18.0485,
      lng: 78.2608,
      overview: 'Medak is a peaceful historic town north of Hyderabad renowned for one of India’s grandest Gothic cathedrals and an imposing 12th-century Kakatiya hill fortress. Surrounded by rolling rocky hills, forested wildlife reserves, and serene reservoirs, it makes an effortlessly rewarding heritage day trip.',
      thoughts: 'Enter Medak Cathedral mid-morning when sunlight streams through its towering stained-glass windows turning floor tiles radiant jewel colors. Climb the breezy upper fort ramparts late afternoon for sweeping sunset vistas.',
      spots: [
        {
          name: 'Medak Cathedral (CSI Cathedral)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Monumental white-granite Gothic Revival cathedral consecrated in 1924, seating up to 5,000 worshippers.',
            'Its soaring 175-foot bell tower anchors the town skyline, making it one of Asia’s largest diocesan churches.',
            'Dazzles with three breathtaking British stained-glass windows portraying Christ’s birth, crucifixion, and ascension.'
          ]
        },
        {
          name: 'Medak Fort',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Formidable 12th-century hill fortress originally constructed by Kakatiya ruler Prataparudra overlooking town.',
            'Three massive defensive gateways feature engraved double-headed mythical Gandaberunda emblems and 17th-century cannons.',
            'Steep stone steps wind past granaries and ruined barracks to crisp panoramic views across patchwork lakes.'
          ]
        },
        {
          name: 'Edupayala Vana Durga Bhavani Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Revered riverside goddess shrine tucked 16 km away where seven Manjeera river streams converge amid rocky boulders.',
            'Hosts massive heartfelt Jatara celebrations drawing pilgrims across Telangana during Maha Shivaratri.',
            'Lush green riparian forest scenery frames quiet morning visits.'
          ]
        },
        {
          name: 'Pocharam Wildlife Sanctuary & Dam',
          type: 'Wildlife & Safari',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Historic 130-sq-km sanctuary bordering a serene Nizam-era lake once used as royal hunting grounds.',
            'Shelters chital spotted deer, sambar, nilgai, wild boar, leopards, and vibrant winter migratory waterbirds.',
            'Tranquil dam embankments offer crisp breezes and sweeping woodland vistas.'
          ]
        },
        {
          name: 'Kondapochamma / Singur Lake Excursion',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Expansive calm Manjeera river reservoir framing glorious unobstructed countryside sunsets.',
            'Clean grassy banks invite peaceful picnics, birdwatching, and golden reflections.',
            'Easy scenic stop linking Hyderabad’s northern highway toward Medak.'
          ]
        },
        {
          name: 'Sri Ekachakreswara Swamy Temple, Pocharam',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Quiet historic stone shrine serving surrounding agrarian villages beside the wooded sanctuary rim.',
            'Reflects ancient rural Saivite traditions anchored in serene banyan shade.',
            'Welcoming cultural pause far away from bustling urban queues.'
          ]
        },
        {
          name: 'Medak Town Main Road & Heritage Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Traditional high street serving Medak’s diverse farming and town communities.',
            'Offers authentic Telangana cotton handlooms, fresh pulses, pottery, and simple regional sweets.',
            'Unpretentious everyday shopping experience steps below the fortress hill.'
          ]
        },
        {
          name: 'Local Telangana Meals & Bakery Trail',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Simple historic town eateries serve fiery Telangana spice meals, jonna roti, and crisp mirchi bajji.',
            'Classic tea houses near Cathedral Road dish out warm puff pastries and sweet milk tea.',
            'Warm hospitable slice of rural Telangana rhythm.'
          ]
        }
      ]
    },
    {
      city: 'Adilabad',
      category: 'Nature',
      bestSeason: 'Aug–Feb',
      recommendedDays: 2,
      lat: 19.6641,
      lng: 78.5320,
      overview: 'Adilabad is Telangana’s wild northernmost highland gateway cloaked in teak forests, roaring monsoon waterfalls, and proud Gond tribal traditions. Celebrated for thunderous Kuntala and Pochera cascades, rich wildlife corridors, and famed wooden Nirmal toy craft nearby, it rewards adventurous nature travelers.',
      thoughts: 'Time your road trip strictly between late August and December when Kuntala and Pochera waterfalls thunder at full dramatic power. Carry sturdy non-slip sandals for mossy rock steps and pick up authentic painted toys in Nirmal en route.',
      spots: [
        {
          name: 'Kuntala Waterfalls',
          type: 'Face of the City',
          entryFeeInr: 20,
          avgDurationHrs: 2,
          points: [
            'Highest waterfall in Telangana plunging 147 feet straight down rugged Sahyadri basalt cliffs into a swirling pool.',
            'Carved cleanly by the Kadam River surrounded by dense deciduous woods alive with Gond folklore.',
            'Reached by roughly 400 scenic descending stone steps offering mist-soaked panoramic photo ledges.'
          ]
        },
        {
          name: 'Pochera Waterfalls',
          type: 'Nature & Viewpoint',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Broad multi-tier cascade tumbling forcefully into an unusually deep emerald rocky basin.',
            'Much quieter than Kuntala, surrounded by unspoiled forest serenity and smooth stepped rocks.',
            'Pairs effortlessly along the same scenic morning drive off NH-44.'
          ]
        },
        {
          name: 'Kawal Tiger Reserve',
          type: 'Wildlife & Safari',
          entryFeeInr: 300,
          avgDurationHrs: 3,
          points: [
            'Vast northern Telangana forest reserve spanning 893 sq km of prized teak, bamboo, and mixed deciduous hills.',
            'Natural wildlife corridor sheltering spotted deer, sambar, nilgai, Indian gaur, wild dogs, and elusive tigers.',
            'Guided forest drives unfold peaceful birding landscapes rarely visited by mass tourism.'
          ]
        },
        {
          name: 'Gnana Saraswati Temple, Basar (Nearby)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'One of India’s rare ancient temples dedicated exclusively to Goddess Saraswati on the peaceful banks of the Godavari.',
            'Families travel statewide for the beloved Akshara Abhyasam ceremony initiating young children into learning.',
            'Deep spiritual tranquility framed by wide serene river views.'
          ]
        },
        {
          name: 'Jainath Sri Lakshmi Narayana Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Remarkable 4th–9th century stone temple bearing rare Prakrit inscriptions demonstrating early Jain-Hindu harmony.',
            'Celebrated for an astronomical architectural quirk allowing dawn sunlight to illuminate its inner sanctum during select months.',
            'Hidden historical treasure just 21 km northeast of town.'
          ]
        },
        {
          name: 'Nirmal Toy & Craft Village (En Route)',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'World-famous craft town celebrating 400 years of GI-tagged lightweight wooden Nirmal toys and gold-tinted paintings.',
            'Artisans carve soft local poniki wood into vivid birds, fruits, and classic Indian epics by hand.',
            'Buying directly from cooperative workshops preserves a priceless living art form.'
          ]
        },
        {
          name: 'Nirmal Fort & Shyamgarh Heritage Ruins',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Atmospheric hilltop ruins dating to the 17th-century Gond and Qutb Shahi frontier defense lines.',
            'Quiet battlements frame sweeping northern Telangana plateau scenery at golden hour.',
            'Appealing off-beat stop for history lovers exploring northern routes.'
          ]
        },
        {
          name: 'Adilabad Town Bazaar & Tribal Craft Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Lively regional hub serving northern forest communities with cotton goods, brassware, and daily produce.',
            'Look out for authentic Dhokra bell-metal figurines crafted by local tribal artisans and organic honey.',
            'Warm unpolished gateway to northern Telangana hospitality.'
          ]
        }
      ]
    },
    {
      city: 'Karimnagar',
      category: 'Heritage',
      bestSeason: 'Oct–Feb',
      recommendedDays: 2,
      lat: 18.4386,
      lng: 79.1288,
      overview: 'Karimnagar sits amid striking granite boulder hills and shimmering reservoirs in northern Telangana, internationally celebrated for delicate silver filigree metalwork crafted over 400 years. Ancient riverside shrines, sweeping forts, and scenic cable bridges shape its proud cultural identity.',
      thoughts: 'Spend time inside Karimnagar’s silver filigree artisan workshops—their lace-like hand-twisted jewelry rivals world heritage goldsmithing. Catch golden sunset reflections from the cable-stayed bridge crossing the Manair River.',
      spots: [
        {
          name: 'Elgandal Fort',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Dramatic ancient hilltop granite fortress ringed by palm-fringed Manair river bends 10 km west.',
            'Preserves centuries of layered Kakatiya, Bahmani, Qutb Shahi, and Asaf Jahi bastions, mosques, and minarets.',
            'Sweeping top views reveal patchwork green fields and shimmering rural tanks stretching to the horizon.'
          ]
        },
        {
          name: 'Vemulawada Sri Raja Rajeshwara Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Celebrated 1,000-year-old Chalukyan Shiva temple affectionately nicknamed "Dakshina Kashi" across Telangana.',
            'Features a sacred Dharma Gundam tank and uniquely houses a revered 400-year-old Sufi dargah inside its outer court.',
            'Living symbol of centuries-old regional interfaith devotion and warmth.'
          ]
        },
        {
          name: 'Kondagattu Anjaneya Swamy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Powerful hilltop Lord Hanuman shrine nestled amid serene rocky hills and thick forest shade 35 km away.',
            'Draws immense crowds during Hanuman Jayanti and tranquil weekday morning prayers.',
            'Surrounding breezy ridges unveil dramatic granite scenery.'
          ]
        },
        {
          name: 'Lower Manair Dam & Cable Bridge',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Expansive scenic reservoir right beside town spanned elegantly by an illuminated cable-stayed road bridge.',
            'Adjoining landscaped Deer Park and lakeside promenades anchor vibrant family evenings.',
            'Crisp sunset breeze reflects dazzlingly across calm glassy waters.'
          ]
        },
        {
          name: 'Karimnagar Silver Filigree Workshops',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Home to GI-tagged 400-year-old "SIFCA" delicate silver-wire weaving craftsmanship known worldwide.',
            'Master artisans shape paper-thin twisted pure silver threads into intricate bowls, trays, and heirloom jewelry.',
            'Direct cooperative showrooms ensure genuine purity and fair artisan pricing.'
          ]
        },
        {
          name: 'Dhulikatta Ancient Buddhist Stupa',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Quiet archaeological site preserving a 2nd-century BCE Satavahana brick stupa adorned with carved limestone slabs.',
            'Excavations revealed walled citadel remains along the tranquil Hussainivagu stream.',
            'Hidden historical delight far away from crowded tourist itineraries.'
          ]
        },
        {
          name: 'Ujjwala Park & Manair Riverfront Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 20,
          avgDurationHrs: 1,
          points: [
            'Clean green waterfront garden situated cleanly below the dam spillway overlooking flowing channels.',
            'Popular peaceful zone for morning walks, children’s play lawns, and evening relaxation.',
            'Pairs effortlessly with the dazzling cable bridge dusk drive.'
          ]
        },
        {
          name: 'Tower Circle & Karimnagar Filigree Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Bustling circular commercial center hosting modern retail showrooms alongside historic silver craft shops.',
            'Stock up on authentic filigree souvenirs, regional silk sarees, roasted peanuts, and spicy karappusa snacks.',
            'Vibrant local pulse at the heart of Karimnagar.'
          ]
        }
      ]
    },
    {
      city: 'Vikarabad',
      category: 'Hill Station',
      bestSeason: 'Aug–Feb',
      recommendedDays: 1,
      lat: 17.3364,
      lng: 77.9048,
      overview: 'Vikarabad anchors Telangana’s beloved Ananthagiri Hills—a lush 3,700-acre forest retreat rising 700 metres just 75 km west of Hyderabad. Home to the headwaters of the Musi River, historic hillside shrines, and breezy coffee-scented viewpoints, it is the capital’s favorite crisp weekend escape.',
      thoughts: 'Leave Hyderabad by 5:30 AM to reach Ananthagiri Viewpoint wrapped in soft valley fog and birdsong. Pair easy wooded trekking paths with relaxing sunset kayaking at serene Kotepally Reservoir.',
      spots: [
        {
          name: 'Ananthagiri Hills Viewpoint',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Lush Eastern Ghats forest ridge offering sweeping emerald panoramas over mist-filled Telangana valleys.',
            'Cherished as the verdant birthplace of the Musi River flowing east toward Hyderabad.',
            'Criss-crossed by gentle pine-and-teak walking trails ideal for beginner hikers and birders.'
          ]
        },
        {
          name: 'Anantha Padmanabha Swamy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Serene 400-year-old hilltop temple nestled deeply amid dense shady forest canopy overlooking the hills.',
            'Built by the historic Nawab rulers reflecting deep regional harmony alongside classic Vaishnava rituals.',
            'Start point for popular scenic woodland hiking loops descending toward peaceful valleys.'
          ]
        },
        {
          name: 'Kotepally Reservoir',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Crystal-calm scenic reservoir 20 km west framed by gentle grassy meadows and wooded ridges.',
            'Beloved weekend hub for beginner kayaking, paddleboarding, lakeside camping, and golden sunsets.',
            'Far cleaner and quieter than crowded urban lakes inside Hyderabad.'
          ]
        },
        {
          name: 'Bugga Ramalingeswara Swamy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Quiet ancient forest-edge Shiva shrine celebrated for natural perennial spring water trickling beside its lingam.',
            'Surrounded by shady banyan trees and soothing rural birdsong.',
            'Meaningful spiritual stop tucked peacefully off Vikarabad’s agricultural lanes.'
          ]
        },
        {
          name: 'Godamguda & Bhavanasi Nature Trails',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Unspoiled forested walking tracks threading gently through monsoon wildflowers, butterflies, and bamboo thickets.',
            'Zero commercial clutter provides authentic forest bathing minutes from the state capital.',
            'Carry refillable water bottles and leave no trace along sensitive wildlife paths.'
          ]
        },
        {
          name: 'Sarpanpally Lake',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Peaceful reflective reservoir set amid rocky outcrops just outside town offering calm sunset picnics.',
            'Attracts kingfishers, herons, and solo cyclists exploring scenic backroads.',
            'Simple effortless pause on the drive back toward Hyderabad.'
          ]
        },
        {
          name: 'Vikarabad Heritage Stepwells & Old Sanatorium',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Atmospheric early-20th-century colonial tuberculosis sanatorium grounds highlighting Ananthagiri’s famed crisp healing air.',
            'Surrounding villages preserve intricate geometric Deccan stepwells once anchoring dryland life.',
            'Quiet architectural storytelling for curious slow travelers.'
          ]
        },
        {
          name: 'Vikarabad Main Road Bazaar & Farm Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Small-town high street stocked with fresh seasonal mangoes, tamarind, millet snacks, and daily essentials.',
            'Roadside stalls along the hill climb sell steaming hot masala chai, crispy corn, and Telangana snacks.',
            'Simple honest supply stop before heading into the quiet forest.'
          ]
        }
      ]
    },
    {
      city: 'Khammam',
      category: 'Heritage',
      bestSeason: 'Oct–Feb',
      recommendedDays: 2,
      lat: 17.2473,
      lng: 80.1514,
      overview: 'Khammam sits gracefully in eastern Telangana crowned by an imposing 1,000-year-old hilltop granite fortress blending Kakatiya, Qutb Shahi, and Asaf Jahi defenses. Surrounded by emerald paddy canals, tranquil lakes, and scenic forest gateways toward Bhadrachalam, it anchors a proud historic district.',
      thoughts: 'Climb Khammam Fort around 4:30 PM when cool granite breeze picks up and amber sunlight spreads smoothly over the city below. Pair it effortlessly with serene Wyra Lake and nearby Kusumanchi’s grand monolithic Shiva temple.',
      spots: [
        {
          name: 'Khammam Fort (Stambhadri Fort)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Monumental 950 CE granite hill fortress soaring 4 km in perimeter straight above modern Khammam town.',
            'Features 60 sturdy defensive bastions, ancient cannons, arched gateways, Jafaruddaula Mosque, and rainwater tanks.',
            'A rewarding sunlit climb delivering commanding 360-degree views across emerald Telangana plains.'
          ]
        },
        {
          name: 'Sri Lakshmi Narasimha Swamy Temple, Stambhadri',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Ancient self-manifested cave temple perched on the adjacent sacred granite ridge lending Khammam its old name "Stambhadri".',
            'Revered deeply by local devotees for serene hilltop morning aratis and sweeping town views.',
            'Harmonious spiritual landmark overlooking neighboring historic battlements.'
          ]
        },
        {
          name: 'Kusumanchi Ganapeswara Swamy Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Extraordinary 13th-century Kakatiya temple 22 km west housing Telangana’s largest monolithic black-granite Shiva lingam.',
            'Rising majestically nearly 20 feet high inside a soaring stone sanctum flanked by carved pillar halls.',
            'Quiet architectural masterpiece rarely crowded by mainstream tourist trails.'
          ]
        },
        {
          name: 'Lakaram Lake & Tank Bund Park',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Clean shimmering urban lakefront ringed by breezy suspension bridge walkways, musical fountains, and family lawns.',
            'Beating recreational heart of Khammam glowing cheerfully with reflection lights each evening.',
            'Ideal relaxed unwind spot with paddle boating and snack kiosks.'
          ]
        },
        {
          name: 'Wyra Lake & Reservoir',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Expansive tranquil irrigation lake 24 km east framed cleanly by green agricultural flats and soft hills.',
            'Offers peaceful golden-hour breezes, serene fishing boats, and wide unobstructed sunsets.',
            'Classic roadside detour along the scenic drive connecting Khammam toward Bhadrachalam.'
          ]
        },
        {
          name: 'Nelakondapalli Buddhist Stupa',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Excavated 3rd–4th century brick stupa recognized as one of South India’s largest early Buddhist mounds.',
            'Nearby village preserves historic birthplace memory of saint-composer Bhakta Ramadasu.',
            'Thoughtful off-beat heritage gem for curious travelers exploring eastern Telangana.'
          ]
        },
        {
          name: 'Khammam City Centre / Asian Mall',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Contemporary local shopping complex offering branded fashion, multiplex cinema, and eateries.',
            'Provides comfortable air-conditioned respite from eastern Telangana’s warm midday plains.',
            'Convenient parking and central location near Lakaram Tank Bund.'
          ]
        },
        {
          name: 'Wyra Road Bazaar & Famous Khammam Spice Stalls',
          type: 'Food & Bazaar',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Vibrant town high street brimming with renowned red chillies, turmeric, handloom cottons, and sweets.',
            'Sample fiery Andhra-Telangana border delicacies including gongura mutton, pachi pulusu, and hot bajji.',
            'Honest energetic window into everyday district commerce.'
          ]
        }
      ]
    }
  ],
  'Lakshadweep': [
    {
      city: 'Kavaratti',
      category: 'Beach',
      bestSeason: 'Oct–May',
      recommendedDays: 3,
      lat: 10.5669,
      lng: 72.6420,
      overview: 'Kavaratti is the administrative capital of the Lakshadweep archipelago, celebrated for its dazzling emerald lagoon, sugar-white coral sands, and 52 ornate historic mosques. Protected by a vivid outer reef teeming with tropical fish, it blends tranquil island culture with crisp diving and glass-bottom boat adventures.',
      thoughts: 'Every Indian and foreign traveler needs an official Lakshadweep entry permit arranged in advance via SPORTS or a registered homestay. Respect modest village dress away from resort beaches and avoid stepping on living corals.',
      spots: [
        {
          name: 'Kavaratti Lagoon & Main Beach',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Luminous turquoise saltwater lagoon shielded calmly by an unbroken ring of living coral reef.',
            'Calm wave-free shallows make it ideal for beginner snorkeling, kayaking, swimming, and glass-bottom boat rides.',
            'Sugar-white sands fringed tightly with swaying coconut palms glow intensely beneath golden sunrises.'
          ]
        },
        {
          name: 'Ujra Mosque',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Architectural crown jewel of Lakshadweep built in the 17th century from coral stone and intricately carved driftwood.',
            'Its famed driftwood ceiling pillar is said by islanders to carry remarkable geometric mastery and medicinal lore.',
            'Adjacent quiet coral well holds sacred freshwater cherished by local devotees.'
          ]
        },
        {
          name: 'Juma Masjid, Kavaratti',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Largest historic mosque on the island anchored around a serene shaded coral-stone courtyard.',
            'Reflects Lakshadweep’s proud centuries-old maritime Islamic heritage linked closely to Malabar traders.',
            'Peaceful call to prayer drifts gently across palm-lined coral lanes at dusk.'
          ]
        },
        {
          name: 'Kavaratti Marine Aquarium & Museum',
          type: 'Museum & Culture',
          entryFeeInr: 50,
          avgDurationHrs: 1,
          points: [
            'Compact well-kept aquarium exhibiting vibrant clownfish, butterflyfish, lionfish, sea anemones, and baby sharks.',
            'Offers an insightful preview of coral species inhabiting surrounding atolls before heading underwater.',
            'Adjacent maritime museum showcases traditional wooden dhonis, fishing gear, and island shell crafts.'
          ]
        },
        {
          name: 'Dolphin Dive Centre & Coral Reefs',
          type: 'Nature & Viewpoint',
          entryFeeInr: 3500,
          avgDurationHrs: 3,
          points: [
            'Certified scuba diving center unlocking crystal visibility across untouched outer reef drop-offs.',
            'Divers encounter sea turtles, eagle rays, parrotfish, reef sharks, and dazzling hard-coral gardens.',
            'Beginner discovery dives welcome first-timers safely alongside experienced island instructors.'
          ]
        },
        {
          name: 'Chicken Neck Reef & Glass-Bottom Point',
          type: 'Beach & Lake',
          entryFeeInr: 500,
          avgDurationHrs: 2,
          points: [
            'Narrow curved coral-reef tip renowned for crystal shallow snorkeling and shimmering aquamarine sandbars.',
            'Glass-bottom cruises float effortlessly over staghorn corals teeming with vivid damselfish.',
            'Delivers unforgettable aerial-like water clarity without even getting wet.'
          ]
        },
        {
          name: 'Kavaratti Desalination Plant & Solar Promenade',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Pioneering Low-Temperature Thermal Desalination facility turning deep cold seawater into pure drinking water.',
            'Coastal edge walkway catches steady Arabian Sea breezes and sweeping views of anchored inter-island ferries.',
            'Inspiring glimpse of sustainable engineering sustaining remote Indian island life.'
          ]
        },
        {
          name: 'Kavaratti Island Craft Co-op & Main Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Authentic island shopping lane and cooperative emporium replacing mainland concrete malls.',
            'Sells handcrafted coir mats, coconut-shell lamps, dried tuna (masmeen), virgin coconut oil, and island vinegar.',
            'Pick up traditional hand-painted seashell keepsakes ethically sourced outside protected coral zones.'
          ]
        }
      ]
    },
    {
      city: 'Agatti',
      category: 'Beach',
      bestSeason: 'Oct–May',
      recommendedDays: 3,
      lat: 10.8586,
      lng: 72.1947,
      overview: 'Agatti hosts Lakshadweep’s sole commercial airport strip—a breathtaking razor-thin ribbon of coral sand landing directly between twin iridescent turquoise lagoons. Just 7.6 km long, this welcoming island unlocks crystal snorkeling, tuna-fishing culture, and gateway boat transfers to uninhabited Bangaram and Thinnakara.',
      thoughts: 'Book window seats landing into Agatti Airport—sweeping low directly over neon-blue coral reefs ranks among India’s greatest flights. Rent a bicycle to pedal the entire palm-lined island north to south in an unhurried afternoon.',
      spots: [
        {
          name: 'Agatti Lagoon & Eastern Coral Beach',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Breathtaking glass-clear turquoise lagoon spanning 17 sq km across Agatti’s calm western shore.',
            'Shallow sandy slopes let swimmers wade effortlessly beside harmless sea turtles and reef fish.',
            'Unmatched pastel sunset skies reflect vibrantly over motionless shallow coral water.'
          ]
        },
        {
          name: 'Thinnakara & Parali Sandbar Excursion',
          type: 'Beach & Lake',
          entryFeeInr: 1500,
          avgDurationHrs: 4,
          points: [
            'Uninhabited jewel-like coral islands 45 minutes east by boat featuring blindingly pure powdery white sandbars.',
            'Nighttime shoreline visits occasionally reveal shimmering blue bioluminescent plankton along receding tide lines.',
            'Zero permanent buildings preserve authentic castaway Robinson Crusoe tranquility.'
          ]
        },
        {
          name: 'Mohiyudheen Mosque, Agatti',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Revered whitewashed coral-block mosque serving Agatti’s close-knit warm fishing community.',
            'Calm shaded grounds reflect centuries-old island devotion and graceful Malabar coastal architecture.',
            'Dress modestly when walking past during serene morning and evening prayer calls.'
          ]
        },
        {
          name: 'Andhakaaran & Old Juma Masjid',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Historic neighborhood mosque showcasing crisp hand-carved timber doors and traditional coral masonry.',
            'Peaceful reminder of ancient Arab–Malabar sea lanes crossing these remote coral atolls.',
            'Lies quietly tucked along palm-shaded village paths.'
          ]
        },
        {
          name: 'Golden Jubilee Museum, Agatti',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 1,
          points: [
            'Compact cultural museum displaying antique wooden fishing canoes, clay jars, coins, and archival island photos.',
            'Highlights historic shipwrecks, traditional tuna curing, and island folk music instruments like the Kolkali sticks.',
            'Thoughtful indoor break right in Agatti’s northern village center.'
          ]
        },
        {
          name: 'Agatti Southern Tip & Runway Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Dramatic narrow coral sand spit right beside the sea-framed airport runway tip.',
            'Watch small propeller aircraft sweep gracefully over neon-blue breakers before touching down.',
            'One of India’s most unforgettable aviation-meets-ocean photography spots.'
          ]
        },
        {
          name: 'Agatti Scuba Diving & Kayak Reefs',
          type: 'Nature & Viewpoint',
          entryFeeInr: 3500,
          avgDurationHrs: 2.5,
          points: [
            'Clear outer reef dive sites featuring vibrant brain corals, giant clams, moray eels, and cruising manta rays.',
            'Calm inner waters suit stand-up paddleboarding, transparent kayaking, and beginner snorkel tours.',
            'Average underwater visibility exceeds 20 metres during dry winter months.'
          ]
        },
        {
          name: 'Agatti Village Market & Coir Craft Co-op',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Small friendly village lane and cooperative store stocking everyday goods and local handicrafts.',
            'Buy pure organic island coconut oil, jaggery-tuna snacks (dweep halwa), coir ropes, and woven mats.',
            'Pair browsing with fresh fried tuna cutlets and spiced black tea at family cafés.'
          ]
        }
      ]
    },
    {
      city: 'Bangaram',
      category: 'Beach',
      bestSeason: 'Oct–May',
      recommendedDays: 2,
      lat: 10.9394,
      lng: 72.2877,
      overview: 'Bangaram Atoll is Lakshadweep’s legendary teardrop-shaped desert island sanctuary encircled by an enormous crystal-blue coral lagoon shared with tiny islets Thinnakara, Parali I, and Parali II. Free of roads, cars, and crowds, it ranks among the Indian Ocean’s most exclusive barefoot eco-escapes.',
      thoughts: 'Carry biodegradable reef-safe sunscreen, spare power banks, and zero single-use plastics—this fragile island ecosystem has minimal retail services. Wake early to spot nesting green sea turtles gliding through waist-deep water.',
      spots: [
        {
          name: 'Bangaram Teardrop Lagoon & Sandbar',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 4,
          points: [
            'Unspoiled 120-acre uninhabited coral island completely framed by soft ivory sands and electric turquoise water.',
            'Zero motorized road traffic creates pure ocean silence interrupted solely by palms and gentle reef surf.',
            'Renowned worldwide for dazzling nighttime bioluminescent shoreline plankton glowing electric blue.'
          ]
        },
        {
          name: 'Princess Royal Shipwreck Dive Site',
          type: 'Nature & Viewpoint',
          entryFeeInr: 4000,
          avgDurationHrs: 2.5,
          points: [
            'Historic 200-year-old submerged shipwreck resting gently on Bangaram’s reef edge draped in coral growth.',
            'Thrives as an artificial underwater reef teeming with barracudas, snappers, lionfish, and reef sharks.',
            'Signature bucket-list dive for certified scuba enthusiasts visiting the archipelago.'
          ]
        },
        {
          name: 'Parali I & II Islet Hopping',
          type: 'Beach & Lake',
          entryFeeInr: 1200,
          avgDurationHrs: 3,
          points: [
            'Tiny sun-bleached sandbank islets visible across shallow neon waters during low tide.',
            'Boat excursions combine deserted picnic sandbars with vibrant reef snorkeling stops.',
            'Pure surreal desert-island horizons with zero structures in sight.'
          ]
        },
        {
          name: 'Bangaram Eco-Resort Lagoon Beach',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Unique stretch of Lakshadweep offering rare serene palm hammocks, kayaking, and stargazing decks.',
            'Completely dark island night skies unfold breathtaking Milky Way views above the ocean.',
            'Strict eco-guidelines guard coral reefs and sea-turtle habitats year-round.'
          ]
        },
        {
          name: 'Island Prayer Pavilion (Spiritual Space)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Quiet palm-shaded prayer space maintained respectfully for island staff and visiting Muslim travelers.',
            'Reflects Lakshadweep’s gentle coastal faith woven seamlessly into remote atoll hospitality.',
            'Peaceful contemplative spot listening solely to lagoon waves.'
          ]
        },
        {
          name: 'Agatti Juma Masjid (Gateway Visit)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Visited gracefully while transiting the boat jetty from Agatti Island en route to Bangaram.',
            'Clean white coral masonry represents traditional island community devotion.',
            'Connects Bangaram’s resort quiet with living local island heritage.'
          ]
        },
        {
          name: 'Lagoon Coral Biology Briefing Deck',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Informative evening naturalist talks by local dive masters detailing fragile coral bleaching and turtle conservation.',
            'Hands-on species charts prepare guests to identify parrotfish, butterflyfish, and eagle rays responsibly.',
            'Encourages respectful no-touch snorkeling ethics.'
          ]
        },
        {
          name: 'Bangaram Island Souvenir & Craft Kiosk',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Modest eco-resort craft counter replacing malls on this uninhabited coral sanctuary.',
            'Stocks essential reef-safe toiletries, island-woven coir gifts, pure coconut oil, and postcards.',
            'Stock up on specialty groceries or textiles back on Agatti before boarding.'
          ]
        }
      ]
    },
    {
      city: 'Minicoy',
      category: 'Beach',
      bestSeason: 'Oct–May',
      recommendedDays: 3,
      lat: 8.2833,
      lng: 73.0333,
      overview: 'Minicoy (Maliku), the southernmost crescent-shaped jewel of Lakshadweep, lies closer to the Maldives than Kochi and shares the distinct Mahl language, colorful Jahadhoni racing boats, and matrilineal village traditions. Crowned by a majestic 1885 British lighthouse, it showcases India’s richest island maritime culture.',
      thoughts: 'Climb the 160-foot Minicoy Lighthouse around 4:30 PM for dizzying turquoise horizons curving endlessly across the Indian Ocean. Watch locals perform energetic Lava folk dance accompanied by booming drums if a cultural evening is staged.',
      spots: [
        {
          name: 'Minicoy Lighthouse (1885)',
          type: 'Face of the City',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Towering 160-foot-tall landmark white brick lighthouse built by the British in 1885 standing boldly above lush palms.',
            'Climbing its winding spiral staircase rewards visitors with jaw-dropping 360-degree views of the crescent lagoon.',
            'Guides ships safely along the critical international Nine Degree Channel trade route.'
          ]
        },
        {
          name: 'Viringili Island & Southern Lagoon Beach',
          type: 'Beach & Lake',
          entryFeeInr: 500,
          avgDurationHrs: 3,
          points: [
            'Tiny emerald coral islet sitting calmly inside Minicoy’s massive 10-km-long turquoise lagoon.',
            'Calm wave-sheltered coves deliver pristine beginner snorkeling, glass-clear swimming, and beach picnics.',
            'Classic tropical vista blending coral sandbanks with gently leaning palms.'
          ]
        },
        {
          name: 'Juma Masjid, Minicoy (Old Town)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Historic community mosque crafted gracefully in coral limestone anchoring Minicoy’s ten neatly ordered villages ("Avahs").',
            'Showcases distinctive Maliku timber craftsmanship and peaceful breezy prayer halls.',
            'Reflects proud matrilineal community life celebrated uniquely across the island.'
          ]
        },
        {
          name: 'Bodu Athiri Mosque',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Respected traditional village mosque framed cleanly by spotless coral-sand courtyards and shade trees.',
            'Walk nearby village lanes lined with brightly painted coral homes celebrating immaculate civic cleanliness.',
            'Observe respectful attire and hushed voices during prayer times.'
          ]
        },
        {
          name: 'Tuna Canning Factory & Boatyard',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Unique island industrial landmark showcasing Minicoy’s centuries-old pole-and-line sustainable tuna fishery.',
            'Adjacent sheds shelter ornate brightly painted wooden Jahadhoni racing boats used in festive lagoon races.',
            'Fascinating peek into how remote islands balance self-reliant maritime livelihoods.'
          ]
        },
        {
          name: 'Funhilol & Kuda Bodu Coral Point',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Breezy lagoon viewpoints displaying shimmering gradient layers of pale mint, electric teal, and deep indigo.',
            'Ideal for golden-hour cycling along flat spotless coastal paths beneath whispering coconut groves.',
            'Rich birding corner catching coastal terns and gliding reef herons.'
          ]
        },
        {
          name: 'Minicoy Cultural Village (Lava Dance Stage)',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Celebrates vibrant Minicoy heritage through traditional Lava drum-and-ribbon folk dances unique to Maliku.',
            'Learn about the island’s rare matrilineal village council system led actively by women and elders.',
            'Delivers rich cultural depth unmatched by typical resort islands.'
          ]
        },
        {
          name: 'Minicoy Co-operative Society & Village Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Friendly island cooperative emporium and main village lane serving as Minicoy’s shopping center.',
            'Pick up famed Minicoy canned tuna, dried masmeen flakes, painted toy Jahadhoni boats, and woven palm crafts.',
            'Stop for sweet island coconut desserts and hot spiced black tea.'
          ]
        }
      ]
    },
    {
      city: 'Kalpeni',
      category: 'Beach',
      bestSeason: 'Oct–May',
      recommendedDays: 2,
      lat: 10.0801,
      lng: 73.6438,
      overview: 'Kalpeni is famed across Lakshadweep for possessing the archipelago’s largest breathtaking emerald lagoon ringed tightly by dramatic towering storm-bank coral boulders deposited by an 1847 cyclone. Joined along its shallow sandbar by tiny uninhabited islets Cheriyam, Pitti, and Tillakkam, it radiates unspoilt castaway allure.',
      thoughts: 'Walk at low tide across the glistening white reef flat connecting northern Kalpeni directly toward tiny Cheriyam islet—you’ll walk through crystal ankle-deep coral pools. Keep sturdy water shoes handy for jagged coral pebbles.',
      spots: [
        {
          name: 'Kalpeni Lagoon & Tip Beach',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Vast shallow mirror-calm coral lagoon celebrated as the widest turquoise swimming expanse in Lakshadweep.',
            'Features unique towering 3-metre banks of fossilized coral rubble hurled ashore by the historic 1847 storm.',
            'Unmatched gentle conditions for beginner kayaking, reef walking, sailing, and serene sunset swims.'
          ]
        },
        {
          name: 'Cheriyam Islet Sandbar',
          type: 'Beach & Lake',
          entryFeeInr: 500,
          avgDurationHrs: 3,
          points: [
            'Idyllic uninhabited palm-crowned coral island just north of Kalpeni across a dazzling narrow shallow channel.',
            'Famous for powdery bleached coral sands, calm turquoise snorkel drops, and pure desert-island serenity.',
            'Popular excursion stop for peaceful afternoon picnics and beach photography.'
          ]
        },
        {
          name: 'Pitti & Tillakkam Bird Islets',
          type: 'Wildlife & Safari',
          entryFeeInr: 800,
          avgDurationHrs: 2,
          points: [
            'Tiny coral reef islets fringing Kalpeni’s southern rim prized as vibrant coastal seabird nesting sanctuaries.',
            'Boat cruises glide calmly outside protected zones watching terns and herons soar over teal breakers.',
            'Raw untouched Indian Ocean ecology far off mainland itineraries.'
          ]
        },
        {
          name: 'Moidheen Mosque, Kalpeni',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Graceful traditional coral-stone mosque tucked cleanly among Kalpeni’s spotless whitewashed village lanes.',
            'Reflects progressive island heritage—Kalpeni pioneered girls’ education across the entire archipelago.',
            'Serene prayer atmosphere framed by dense swaying coconut fronds.'
          ]
        },
        {
          name: 'Ujar Mosque, Kalpeni',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Historic neighborhood prayer hall admired for crisp carved wooden screens and calm sunlit verandas.',
            'Easy bicycle stop connecting northern coral tip trails with village settlements.',
            'Remember respectful modest attire inside village quarters.'
          ]
        },
        {
          name: 'Kalpeni Lighthouse & Reef Viewpoint',
          type: 'Nature & Viewpoint',
          entryFeeInr: 10,
          avgDurationHrs: 1,
          points: [
            'Classic striped maritime lighthouse offering crisp elevated views over white coral storm walls and turquoise waters.',
            'Golden afternoon light reveals dramatic contrasts between deep ocean cobalt and pale inner lagoon mint.',
            'Quiet scenic highlight ideal for panoramic island framing.'
          ]
        },
        {
          name: 'Kalpeni Kolkali Heritage & Coir Museum Sheds',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Informal cooperative sheds demonstrating how island women hand-spin golden coconut fibre into sturdy marine ropes.',
            'Celebrated homeland of energetic Kolkali and Parichakali folk dances performed during festive nights.',
            'Heartwarming cultural connection with warm, hospitable island families.'
          ]
        },
        {
          name: 'Kalpeni Co-op Store & Main Island Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Clean cooperative market anchoring everyday village trade across Kalpeni’s compact central street.',
            'Pick up handmade coir doormats, organic island vinegar, tuna pickle, jaggery, and pure coconut oil.',
            'Honest local pricing supporting island families directly.'
          ]
        }
      ]
    },
    {
      city: 'Kadmat',
      category: 'Adventure',
      bestSeason: 'Oct–May',
      recommendedDays: 3,
      lat: 11.2167,
      lng: 72.7667,
      overview: 'Kadmat (Cardamom Island) is a slender 9-km coral sanctuary hailed as Lakshadweep’s premier scuba-diving and water-sports paradise. Flanked by vast glassy turquoise lagoons on both sides and boasting India’s finest untouched reef walls, it promises effortless aquatic serenity and unforgettable underwater biodiversity.',
      thoughts: 'Kadmat is the single best island in India to earn your PADI Open Water diving certification—warm 28°C water, gentle currents, and tiny group ratios. Stay at the southern Beach Resort tip right beside blazing horizon sunsets.',
      spots: [
        {
          name: 'Kadmat Southern Lagoon & Beach',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Sweeping silken white coral beach tucked quietly along Kadmat’s peaceful undeveloped southern tip.',
            'Dazzling twin lagoons stretch uninterrupted along east and west shores casting dreamlike cerulean hues.',
            'Ideal haven for barefoot sunrise walks, sea kayaking, catamaran sailing, and reef swimming.'
          ]
        },
        {
          name: 'Kadmat Scuba Diving Centre & Reef Walls',
          type: 'Nature & Viewpoint',
          entryFeeInr: 3500,
          avgDurationHrs: 3,
          points: [
            'Premier island dive school featuring acclaimed sites like "The Wall" and "Jack Point" just minutes by boat.',
            'Crystalline visibility uncovers green sea turtles, Napoleon wrasse, schooling bannerfish, and vibrant gorgonian fans.',
            'Beginner try-dives make underwater magic safely accessible to non-swimmers too.'
          ]
        },
        {
          name: 'Kadmat Northern Sand Spit',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Remote curving coral tongue reaching north toward deep Arabian Sea channels with virtually zero foot traffic.',
            'Dramatic clash of shallow glowing teal shallows against deep sapphire offshore currents.',
            'Unbeatable quiet cycling endpoint 9 km north of the resort cottages.'
          ]
        },
        {
          name: 'Kadmat Juma Masjid',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Graceful serene mosque anchoring the island’s spotless fishing village midsection.',
            'Whitewashed coral facade reflects classic Lakshadweep restraint, elegance, and coastal devotion.',
            'Warm hospitable village neighborhood welcoming respectful guests.'
          ]
        },
        {
          name: 'Muhyiddin Mosque, Kadmat',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Quiet shaded village prayer hall nestled along narrow palm-flanked coral walkways.',
            'Evokes deep unhurried rhythm distinguishing outer Amindivi coral islands from mainland bustle.',
            'Pleasant cultural detour during leisurely afternoon bicycle rides.'
          ]
        },
        {
          name: 'Glass-Bottom Reef Cruise & Kayaking Cove',
          type: 'Nature & Viewpoint',
          entryFeeInr: 600,
          avgDurationHrs: 2,
          points: [
            'Calm wave-free inner basin letting families admire thriving coral gardens without putting faces underwater.',
            'Clear kayaks add playful drone-like gliding perspectives over shimmering sandy seabeds.',
            'Peak water clarity shines brightly between late morning and 3:00 PM.'
          ]
        },
        {
          name: 'Traditional Fishing Boatyards & Marine Briefing',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Watch skilled island boatbuilders mend wooden fishing craft and hand-weave casting nets beneath coconut shade.',
            'Evening marine talks at the dive base showcase coral biology and local sea-turtle protection efforts.',
            'Authentic appreciation for sustainable small-island ecology.'
          ]
        },
        {
          name: 'Kadmat Co-op Emporium & Village Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Small neat cooperative store serving residents and resort guests with everyday essentials and island crafts.',
            'Pick up pure virgin coconut oil, dried fish snacks, hand-twisted coir items, and colorful woven mats.',
            'Supports local Amindivi women’s self-help cooperatives directly.'
          ]
        }
      ]
    },
    {
      city: 'Amini',
      category: 'Heritage',
      bestSeason: 'Oct–May',
      recommendedDays: 2,
      lat: 11.1211,
      lng: 72.7278,
      overview: 'Amini sits just south of Kadmat as one of the earliest continuously inhabited islands of the Amindivi group, renowned across Lakshadweep for delicate tortoiseshell/horn craft traditions and historic coral-stone masons. Compact, oval, and lush, it rewards slow heritage travelers seeking genuine living island culture.',
      thoughts: 'Hire a bicycle from the jetty to circle the whole island in barely 40 minutes, pausing along serene mosques and traditional palm-shaded weavers’ courtyards. Respect local heritage guidelines and carry cash as ATMs are limited.',
      spots: [
        {
          name: 'Amini Lagoon & Coral Beach',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Peaceful reef-ringed oval island shore characterized by dazzling turquoise shallows and soft coral pebbles.',
            'Completely untouched by commercial resort crowds, revealing authentic daily island life beside fishing boats.',
            'Breathtaking sunset light washes softly over shimmering coral reef breakers.'
          ]
        },
        {
          name: 'Mohaideen Mosque (Old Stone Architecture)',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Historic revered mosque famed for skilled local coral-stone carving and finely dressed timber rafters.',
            'Central gathering pillar for Amini’s warm close-knit scholarly community over centuries.',
            'Quiet shaded courtyard offers serene relief from tropical midday sun.'
          ]
        },
        {
          name: 'Juma Masjid, Amini',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Spacious primary island mosque linking traditional village neighborhoods along neat sandy alleys.',
            'Reflects ancient ties linking the Amindivi islands with Kerala’s historic Malabar ports.',
            'Peaceful evening lantern glow echoes timeless island calm.'
          ]
        },
        {
          name: 'Amini Heritage Artisan Workshops',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Celebrated island craft hub famous historically for carved walking sticks, coconut-shell art, and delicate horn combs.',
            'Master masons still practice traditional coral-block shaping passed patiently down across generations.',
            'Visitors meet friendly elders eager to share centuries of folklore and island navigation.'
          ]
        },
        {
          name: 'Amini North Reef & Tide Pool Flats',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Broad glistening low-tide reef flats sparkling with miniature sea stars, hermit crabs, and coral pools.',
            'Offers peaceful golden-hour beachcombing and birdwatching far from busy mainland hubs.',
            'Wear reef sandals to protect both feet and fragile marine organisms.'
          ]
        },
        {
          name: 'Old Coral Quarry & Heritage Walk',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Traditional shaded village paths displaying historic coral-block boundary walls and antique arched doorways.',
            'Highlights how islanders built sturdy cooling cyclone-resistant homes entirely from natural local stone.',
            'Unique architectural contrast to modern concrete construction.'
          ]
        },
        {
          name: 'Kadmat–Amini Inter-Island Channel View',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Scenic northern shore gazing clearly across deep azure water toward neighboring Kadmat Island.',
            'Traditional wooden cargo boats and ferries weave serenely along the bright channel.',
            'Memorable afternoon perch with cool salt breeze.'
          ]
        },
        {
          name: 'Amini Island Craft Co-op & Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Compact cooperative plaza serving as Amini’s authentic retail center for daily essentials and souvenirs.',
            'Pick up handmade carved coconut crafts, coir mats, fresh local spices, and island jaggery sweets.',
            'Direct cooperative buying ensures every rupee supports local households.'
          ]
        }
      ]
    },
    {
      city: 'Andrott',
      category: 'Heritage',
      bestSeason: 'Oct–May',
      recommendedDays: 2,
      lat: 10.8222,
      lng: 73.6817,
      overview: 'Andrott (Androth) is the largest and closest island of Lakshadweep to mainland India, uniquely oriented east-west rather than north-south. Deeply revered as the sacred center where Islam first arrived in the islands under Saint Ubaidullah in the 7th century, it is rich in ancient archaeology, lush coconut groves, and warm hospitality.',
      thoughts: 'Andrott draws primarily heritage and spiritual travelers rather than resort crowds—dress conservatively, connect with local guides respectfully, and explore serene ancient Buddhist mounds alongside the historic Juma Masjid.',
      spots: [
        {
          name: 'Andrott Juma Masjid & Saint Ubaidullah Tomb',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Most historically revered mosque in Lakshadweep built originally in the 7th century by Arab missionary Ubaidullah.',
            'Safeguards the serene tomb of the saint who introduced Islam peacefully across the entire archipelago.',
            'Quiet shaded coral courtyard welcomes pilgrims paying respectful homage across generations.'
          ]
        },
        {
          name: 'Ancient Buddhist Archaeological Mounds',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Rare coral-stone ruins and excavated Buddha head fragments proving thriving pre-Islamic Buddhist trade settlements.',
            'Highlights centuries of layered maritime cultures linking Sri Lanka, Malabar, and Arabia.',
            'Fascinating quiet heritage discovery almost unknown outside specialized history circles.'
          ]
        },
        {
          name: 'Andrott East-West Coastal Shoreline',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Uniquely oriented shoreline stretching horizontally east-west delivering both vibrant sunrise and sunset ocean views.',
            'Dense coconut plantations kiss sandy coral coves packed gently with wooden fishing vessels.',
            'Pure unhurried island peace far removed from resort commercialization.'
          ]
        },
        {
          name: 'Muhiyuddin Mosque, Andrott',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Historic neighborhood mosque showcasing graceful whitewashed coral walls and serene inner timber colonnades.',
            'Integral center for Andrott’s renowned Islamic scholarship and calligraphy traditions.',
            'Peaceful contemplative stop tucked beside shady coconut pathways.'
          ]
        },
        {
          name: 'Andrott Tuna Fishing Harbour & Jetty',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Lively maritime jetty where inter-island passenger vessels and bright wooden fishing boats dock daily.',
            'Morning catches reveal prized skipjack tuna supporting sustainable island cuisine and livelihoods.',
            'Great authentic photography window into living Lakshadweep commerce.'
          ]
        },
        {
          name: 'Palm Grove & Copra Drying Trails',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Shady flat lanes winding through Andrott’s extraordinarily dense towering coconut forests producing prized copra.',
            'Watch families sun-dry fresh snowy coconut kernels beside traditional lime-plastered homes.',
            'Pleasant bicycle ride filled with warm greetings and sea breeze.'
          ]
        },
        {
          name: 'Historic Coral Masonry Heritage Quarter',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Clusters of dignified older dwellings showcasing carved teak doors, deep shaded verandas, and coral walls.',
            'Preserves centuries-old vernacular island architecture tuned cleanly to sea breezes.',
            'Evokes deep tranquil timelessness along sandy quiet footpaths.'
          ]
        },
        {
          name: 'Andrott Co-operative Society & Main Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Primary village shopping street supplying island produce, textiles, and cooperative crafts.',
            'Buy prized pure virgin coconut oil, golden copra jaggery, dried tuna flakes, and woven palm baskets.',
            'Honest local trade supporting Lakshadweep’s largest island community.'
          ]
        }
      ]
    },
    {
      city: 'Kiltan',
      category: 'Nature',
      bestSeason: 'Oct–May',
      recommendedDays: 2,
      lat: 11.4917,
      lng: 73.0056,
      overview: 'Kiltan is a tranquil narrow coral gem sitting along the historic international trade lane between Mangalore and the Persian Gulf. Celebrated for glowing northern coral lagoons, proud maritime craft traditions, and extraordinary local hospitality, it exemplifies off-grid slow island life.',
      thoughts: 'Kiltan welcomes very few outside visitors, so arrange permits and homestays early and embrace simple island rhythms—fresh coconut water, morning swims, and unhurried conversations with warm fishing families.',
      spots: [
        {
          name: 'Kiltan Lagoon & Western Beach',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Calm turquoise western lagoon sheltered smoothly by bright coral reefs yielding glassy morning water.',
            'Completely free of beach chairs or noise—just blindingly white sand, leaning palms, and ocean horizon.',
            'Spectacular blazing Arabian Sea sunsets wash straight over still tidal pools.'
          ]
        },
        {
          name: 'Kiltan Juma Masjid',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Dignified coral-stone main mosque anchoring the heart of Kiltan’s tidy palm-shaded settlement.',
            'Reflects proud historic Amindivi community devotion passed across maritime centuries.',
            'Quiet shaded courtyard echoes serenely with gentle dusk prayer calls.'
          ]
        },
        {
          name: 'Old Ujra & Village Prayer Hall',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Small charming neighborhood shrine reflecting graceful minimalist coastal island architecture.',
            'Peaceful marker along flat sandy footpaths linking northern and southern tips.',
            'Visitors dress respectfully in light modest clothing across village lanes.'
          ]
        },
        {
          name: 'Kiltan Reef Storm Wall & Eastern Coast',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Dramatic windward eastern coral-rubble shoreline where deep sapphire swells smash into white foaming spray.',
            'Sharp thrilling contrast against the whisper-calm shallow emerald western lagoon.',
            'Ideal sunrise photography stretch drenched in crisp ocean salt breeze.'
          ]
        },
        {
          name: 'Traditional Fishing Jetty & Boat Sheds',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Friendly waterfront hub showcasing traditional island pole-and-line fishing and wooden dhow repairs.',
            'Highlights centuries-old maritime navigation lore passed orally between island captains.',
            'Warm chance to watch afternoon tuna unloading straight from the reef.'
          ]
        },
        {
          name: 'Northern Palm Point Sandbar',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Quiet curving coral sand tip offering panoramic open horizons and glistening shallow wading pools.',
            'Spot darting ghost crabs, migrating reef terns, and crystal-clear tidal shells.',
            'Pure meditative solitude ideal for reading or sketching.'
          ]
        },
        {
          name: 'Island Heritage Walk & Coral Houses',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Walk narrow spotless lanes bordered by coral-stone boundary walls and tidy whitewashed family compounds.',
            'Experience Kiltan’s celebrated folk heritage including traditional Kolkali music during festive gatherings.',
            'Notice spotless zero-litter civic pride across every corner.'
          ]
        },
        {
          name: 'Kiltan Co-operative Store & Village Bazaar',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Small local cooperative lane supplying fresh bread, tea, daily goods, and island crafts.',
            'Stock up on handmade coir fibre items, organic coconut oil, dried fish, and palm jaggery.',
            'Modest authentic window into self-reliant small-island living.'
          ]
        }
      ]
    },
    {
      city: 'Chetlat',
      category: 'Nature',
      bestSeason: 'Oct–May',
      recommendedDays: 2,
      lat: 11.6889,
      lng: 72.7056,
      overview: 'Chetlat is the northernmost inhabited gem of the Lakshadweep chain—a tiny 1.1-sq-km crescent of snow-white coral sand famed historically for exquisite handwoven palm-leaf hats and skilled boatbuilders. Quiet, spotless, and ringed by bright turquoise reefs, it feels delightfully suspended outside modern rush.',
      thoughts: 'Chetlat is small enough to walk completely end-to-end barefoot in under an hour, soaking in ocean breezes from both shores simultaneously. Bring plenty of cash and patience—inter-island ship timings follow gentle sea schedules.',
      spots: [
        {
          name: 'Chetlat Coral Lagoon & Western Shore',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Sparkling crystal-clear lagoon curving softly around Chetlat’s calm sun-drenched western arc.',
            'Unhurried powdery coral beach ideal for peaceful shallow swims and horizon gazing.',
            'Extraordinary evening golden glow paints glassy shallows across mirror-flat tides.'
          ]
        },
        {
          name: 'Chetlat Boatbuilding & Coir Craft Sheds',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Chetlat artisans are celebrated archipelago-wide for graceful wooden fishing craft and intricately woven coconut-leaf hats.',
            'Watch nimble craftspeople twist golden coir yarns into strong ropes under whispering shade trees.',
            'Living maritime craft heritage preserved proudly across generations.'
          ]
        },
        {
          name: 'Juma Masjid, Chetlat',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Peaceful primary mosque anchoring Chetlat’s tight-knit northernmost island community.',
            'Classic understated white coral masonry surrounded by immaculate raked sand.',
            'Calm spiritual heart echoing gentle morning and twilight calls to prayer.'
          ]
        },
        {
          name: 'Small Coral Village Prayer Hall',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Tranquil local prayer pavilion nested along shaded narrow pathways connecting island homes.',
            'Reflects gentle coastal hospitality and seamless daily harmony.',
            'Remember respectful dress while photographing village lanes.'
          ]
        },
        {
          name: 'Eastern Coral Storm Ridge',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Dramatic wind-swept boulder-strewn reef edge formed historically by roaring Arabian Sea swells.',
            'Great vantage point to watch crashing emerald breakers and soaring seabirds at dawn.',
            'Stunning visual contrast minutes away from the serene western swimming cove.'
          ]
        },
        {
          name: 'Northernmost Sandbar Point',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Remote tip of inhabited Lakshadweep looking straight north across endless open cobalt sea toward Mangalore.',
            'Pure hypnotic silence ideal for sunrise meditation and untouched coastal photography.',
            'Glistening tidal pools harbor tiny darting reef fish.'
          ]
        },
        {
          name: 'Old Lighthouse & Maritime Pier',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Historic coastal navigation marker and humble inter-island jetty serving supply ferries.',
            'Recall centuries of trade vessels using Chetlat as a vital northern beacon.',
            'Charming authentic maritime scene framed by deep blue waters.'
          ]
        },
        {
          name: 'Chetlat Co-op Market & Hat Craft Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Tiny island cooperative outlet serving as Chetlat’s authentic retail center.',
            'Pick up signature handwoven palm-leaf sun hats, coir mats, virgin coconut oil, and tuna pickles.',
            'One-of-a-kind northern island keepsakes you will not find anywhere else in India.'
          ]
        }
      ]
    }
  ],
  'Andaman & Nicobar': [
    {
      city: 'Sri Vijaya Puram / Port Blair',
      category: 'Heritage',
      bestSeason: 'Oct–May',
      recommendedDays: 2,
      lat: 11.6234,
      lng: 92.7265,
      overview: 'Sri Vijaya Puram (formerly Port Blair), the lively hilltop capital of the Andaman & Nicobar Islands, anchors India’s poignant freedom-struggle history and sparkling Bay of Bengal maritime gateways. Home to the haunting Cellular Jail, vibrant museums, and breezy seaside promenades, every island journey begins here.',
      thoughts: 'Book the evening Hindi or English Sound & Light Show at Cellular Jail early—it delivers goosebumps beneath open starry skies. Visit Aberdeen Bazaar for pearl crafts and fresh grilled reef fish before hopping ferries to Swaraj Dweep.',
      spots: [
        {
          name: 'Cellular Jail National Memorial (Kala Pani)',
          type: 'Face of the City',
          entryFeeInr: 30,
          avgDurationHrs: 2.5,
          points: [
            'Poignant 1906 colonial panopticon prison where Indian freedom fighters like Veer Savarkar endured harsh solitary exile.',
            'Seven radiating red-brick wings (three survive) encircle a central watchtower designed for strict total isolation.',
            'Houses moving archival galleries and an unforgettable evening Sound & Light narrative beneath open skies.'
          ]
        },
        {
          name: 'Anthropological Museum',
          type: 'Museum & Culture',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Thoughtfully curated museum offering respectful insight into the archipelago’s indigenous Andamanese and Nicobarese tribes.',
            'Displays antique dugout canoes, woven baskets, hunting bows, shamanic masks, and historic photographs.',
            'Essential cultural grounding before traveling deeper across outer islands.'
          ]
        },
        {
          name: 'Corbyn’s Cove Beach',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Palm-fringed curving sandy cove just 8 km southeast of central town framed by lush green hills.',
            'Offers safe gentle swimming, jet skiing, speedboats, and breezy seaside cafés.',
            'Scenic approach road passes historic Japanese World War II concrete bunkers along the coast.'
          ]
        },
        {
          name: 'Sri Vetrimalai Murugan Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Prominent colorful Dravidian hilltop temple overlooking Port Blair built by the island’s Tamil community.',
            'Features ornate stucco towers, peaceful evening oil-lamp prayers, and sweeping city bay glimpses.',
            'Vibrant testament to the diverse multicultural community thriving in these remote islands.'
          ]
        },
        {
          name: 'ISKCON Sri Sri Radha Govinda Temple / Kali Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Serene clean spiritual sanctuary cherished by local families and pilgrims transiting the capital.',
            'Peaceful daily bhajans and bright welcoming courtyards provide restful contrast to busy ferry docks.',
            'Warm devotional pulse right beside main town hills.'
          ]
        },
        {
          name: 'Samudrika Naval Marine Museum',
          type: 'Museum & Culture',
          entryFeeInr: 50,
          avgDurationHrs: 1.5,
          points: [
            'Managed by the Indian Navy showcasing an extraordinary massive blue-whale skeleton, corals, and live reef tanks.',
            'Covers Andaman geography, rare endemic birds, tribal heritage, and naval maritime conservation.',
            'Spotless air-conditioned stop conveniently close to Haddo ferry wharf.'
          ]
        },
        {
          name: 'Chidiya Tapu Sunset & Birding Point',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Lush forested southern tip 25 km away nicknamed Bird Island for dense endemic woodland species.',
            'Dramatic dead-tree silhouette shoreline faces blazing fiery sunsets dipping straight into the Andaman Sea.',
            'Short coastal ridge hike to Munda Pahad rewards walkers with sweeping bay vistas.'
          ]
        },
        {
          name: 'Aberdeen Bazaar & Sagarika Emporium',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Town’s bustling main shopping artery anchored by the government-run Sagarika Cottage Industries Emporium.',
            'Buy authentic Padauk wood carvings, seashell lamps, mother-of-pearl jewelry, coconut crafts, and island spices.',
            'Lined with casual seafood restaurants serving crisp grilled red snapper and Andaman crab masala.'
          ]
        }
      ]
    },
    {
      city: 'Swaraj Dweep / Havelock',
      category: 'Beach',
      bestSeason: 'Oct–May',
      recommendedDays: 3,
      lat: 12.0125,
      lng: 92.9873,
      overview: 'Swaraj Dweep (Havelock Island) is the dazzling crown jewel of the Andamans, famed worldwide for powdery ivory Radhanagar Beach, towering tropical rainforests, and vibrant turquoise diving reefs. Accessible by fast catamaran ferry from Port Blair, it blends world-class aquatic adventure with laid-back café charm.',
      thoughts: 'Hit Kala Pathar Beach at 5:30 AM sunrise and reserve Radhanagar Beach strictly for 4:30 PM golden sunset swims. Book morning boat transfers to Elephant Beach early so you snorkel undisturbed before peak crowds arrive.',
      spots: [
        {
          name: 'Radhanagar Beach (Beach No. 7)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Repeatedly ranked among Asia’s finest beaches and proudly awarded international Blue Flag eco-certification.',
            'Sweeping 2-km crescent of talc-fine ivory sand backed straight by dense emerald jungle and clear teal waves.',
            'Delivering jaw-dropping amber sunsets framed cleanly by zero high-rise shoreline clutter.'
          ]
        },
        {
          name: 'Elephant Beach Coral Reefs',
          type: 'Beach & Lake',
          entryFeeInr: 1000,
          avgDurationHrs: 3,
          points: [
            'Vibrant water-sports and coral bay reached via 20-minute speedboat or scenic 45-minute muddy jungle trek.',
            'Shallow house reefs teem brightly with sea anemones, clownfish, parrotfish, and delicate staghorn corals.',
            'Offers sea walking, jet skiing, parasailing, banana rides, and guided beginner snorkeling.'
          ]
        },
        {
          name: 'Kala Pathar Beach',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Scenic eastern cove dotted dramatically with glossy jet-black basalt boulders meeting dazzling electric-blue surf.',
            'Unmatched crisp sunrise beach ideal for quiet morning photography away from afternoon crowds.',
            'Reached by a gorgeous flat scooter drive tracing sparkling coastal palms.'
          ]
        },
        {
          name: 'Govind Nagar & Nemo Reef Scuba Dive Hub',
          type: 'Nature & Viewpoint',
          entryFeeInr: 3500,
          avgDurationHrs: 3,
          points: [
            'India’s single most popular recreational diving destination boasting warm calm turquoise reef shelves.',
            'Beginner shore dives at Nemo Reef introduce first-timers effortlessly to colorful living underwater worlds.',
            'Certified divers venture further out to dramatic coral walls like Dixon’s Pinnacle and Lighthouse.'
          ]
        },
        {
          name: 'Sri Mahalakshmi & Murugan Temple, Havelock',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Peaceful neighborhood Tamil temple nestled amid lush coconut groves in central Govind Nagar.',
            'Warm living spiritual anchor for Havelock’s diverse settler families who arrived decades ago.',
            'Calm lamp-lit evening prayers minutes from lively boutique beach cafés.'
          ]
        },
        {
          name: 'St. Antony’s Church, Govind Nagar',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Simple serene whitewashed island church serving local coastal Catholic fishing families.',
            'Reflects harmonious multi-faith everyday life thriving quietly behind Havelock’s beach resorts.',
            'Easy bicycle pause beside Beach No. 3 lanes.'
          ]
        },
        {
          name: 'Mangrove Kayaking (Nocturnal / Dawn Tour)',
          type: 'Wildlife & Safari',
          entryFeeInr: 2500,
          avgDurationHrs: 2.5,
          points: [
            'Silent guided paddle tracing mirror-still emerald mangrove tunnels glowing magically at night with bioluminescence.',
            'Dawn paddles echo with whistling kingfishers, reef herons, and leaping mullets beneath overhanging roots.',
            'Truly magical eco-friendly alternative to motorized marine rides.'
          ]
        },
        {
          name: 'Havelock Jetty Market & Beach Boutiques',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Laid-back island market hub near Beach No. 1 bustling with resort wear, dive shops, and artisan crafts.',
            'Sells bamboo crafts, seashell jewelry, island honey, hand-printed linen shirts, and fresh tropical fruit.',
            'Stop at renowned cafés like Something Different or Full Moon for crisp wood-fired pizzas and fresh tuna.'
          ]
        }
      ]
    },
    {
      city: 'Shaheed Dweep / Neil Island',
      category: 'Beach',
      bestSeason: 'Oct–May',
      recommendedDays: 2,
      lat: 11.8312,
      lng: 93.0521,
      overview: 'Shaheed Dweep (Neil Island) is Havelock’s whisper-quiet little sister—a tiny 13-sq-km coral oasis nicknamed the "Vegetable Bowl of the Andamans" for its emerald farm plots. Framed by natural coral rock arches, dramatic dead-tree horizons, and effortless flat cycling lanes, it embodies pure unhurried island bliss.',
      thoughts: 'Check daily low-tide tables before walking to the Natural Bridge—slippery tide pools are gorgeous at low tide but submerged completely at high tide. Rent a bicycle or scooter to bounce gently between Bharatpur, Laxmanpur, and Sitapur.',
      spots: [
        {
          name: 'Howrah Bridge (Natural Coral Rock Arch)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Extraordinary naturally sculpted coral rock bridge arching gracefully between jutting coastal boulders.',
            'Accessible strictly during low tide across fascinating rocky tide pools teeming with sea cucumbers and starfish.',
            'Playful local guides point out living miniature reef creatures thriving safely in shallow pockets.'
          ]
        },
        {
          name: 'Bharatpur Beach',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Dazzling shallow neon-turquoise lagoon stretching directly beside the main island ferry jetty.',
            'Ideal wave-free waters for glass-bottom boat rides, beginner snorkeling, jet skiing, and relaxing floating.',
            'Soft coral sand glows brilliantly in bright morning light.'
          ]
        },
        {
          name: 'Laxmanpur Beach I (Sunset Beach)',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Broad triangular ivory-white beach studded artfully with bleached fallen tropical tree trunks.',
            'Celebrated for breathtaking unobstructed fiery sunsets dipping directly into the Andaman Sea.',
            'Quieter and wildly romantic compared to larger island shores.'
          ]
        },
        {
          name: 'Sitapur Beach (Sunrise Beach)',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Peaceful eastern sandy cove framed symmetrically by sheer green limestone cliffs and open Bay of Bengal swells.',
            'Best visited at 5:15 AM for dramatic pastel golden sunrises mirroring across flat wet sand.',
            'Virtually empty morning sanctuary beloved by writers and photographers.'
          ]
        },
        {
          name: 'Sri Ramachandra / Kali Temple, Neil Kendra',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Warm neighborhood Hindu shrine anchoring the tranquil village farming core of Neil Kendra.',
            'Celebrates joyful community festivals drawing local families across all five compact island hamlets.',
            'Reflects genuine everyday life far beyond boutique shoreline resorts.'
          ]
        },
        {
          name: 'Neil Kendra Village Mosque & Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Modest welcoming shrines serving the island’s warm multicultural Bengali, Tamil, and Ranchi communities.',
            'Demonstrates effortless island coexistence along serene palm-shaded country lanes.',
            'Respectful quiet stop midway on a cycling loop.'
          ]
        },
        {
          name: 'Ram Nagar Coral Reefs & Snorkel Cove',
          type: 'Wildlife & Safari',
          entryFeeInr: 1500,
          avgDurationHrs: 2,
          points: [
            'Lesser-visited calm outer reef flats sheltering vibrant parrotfish, blue-spotted rays, and healthy coral heads.',
            'Clear low-traffic underwater viewing cherished by eco-conscious snorkelers and divers.',
            'Paired seamlessly with organic farmstead lanes winding just inland.'
          ]
        },
        {
          name: 'Neil Kendra Bazaar & Organic Produce Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Charming tiny village crossroads replacing malls with cheerful grocery stalls, cafés, and craft kiosks.',
            'Stock up on sweet island bananas, tender coconuts, seashell art, cotton pareos, and fresh reef fish snacks.',
            'Savor unhurried thalis and fresh juices right beside smiling island hosts.'
          ]
        }
      ]
    },
    {
      city: 'Baratang Island',
      category: 'Adventure',
      bestSeason: 'Oct–May',
      recommendedDays: 1,
      lat: 12.1642,
      lng: 92.7524,
      overview: 'Baratang Island in Middle Andaman unlocks raw wild geological marvels—ancient karstic limestone caves, swirling mangrove creeks, and India’s only bubbling active mud volcanoes. Reached by dramatic early-morning forest convoy through the protected Jarawa Tribal Reserve, it feels like stepping onto a primordial island.',
      thoughts: 'Strictly obey Jarawa reserve convoy rules: zero stopping, zero photography, and zero interaction with indigenous Jarawa communities inside the forest highway. Leave Port Blair by 3:30 AM to beat peak boat queues for the limestone caves.',
      spots: [
        {
          name: 'Baratang Limestone Caves',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Extraordinary subterranean limestone cavern packed with dramatic stalactites and stalagmites sculpted over millennia.',
            'Accessed via thrilling 20-minute speedboat weaving straight through dense overhanging mangrove tunnels.',
            'Followed by an atmospheric 1-km wooden boardwalk and forest footpath humming with cicadas.'
          ]
        },
        {
          name: 'Baratang Mud Volcano',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Rare geological marvel—India’s only active mud volcanoes—gently bubbling pale grey mineral mud via natural gases.',
            'Miniature volcanic craters erupt softly along dry forested clearings 4 km from Baratang jetty.',
            'Dramatic off-beat contrast to sandy coral beaches elsewhere in the archipelago.'
          ]
        },
        {
          name: 'Parrot Island (Dusk Bird Roost)',
          type: 'Wildlife & Safari',
          entryFeeInr: 1500,
          avgDurationHrs: 2,
          points: [
            'Magical uninhabited mangrove islet where thousands of emerald parakeets return simultaneously at blazing sunset.',
            'Birds swirl in mesmerizing aerial ribbons descending gracefully into dense forest canopies before twilight.',
            'Requires overnight stay near Baratang because evening return boats beat mainland convoy cutoffs.'
          ]
        },
        {
          name: 'Baludera Beach',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Secluded unspoiled golden crescent curved quietly along Baratang’s peaceful eastern shore.',
            'Lined with gentle shady palms, tree-house benches, and virtually zero commercial clutter.',
            'Perfect peaceful detour after busy morning limestone cave boats.'
          ]
        },
        {
          name: 'Mangrove Creek Speedboat Channel',
          type: 'Nature & Viewpoint',
          entryFeeInr: 700,
          avgDurationHrs: 1.5,
          points: [
            'Thrilling emerald waterway weaving sharply through dense twisted Rhizophora mangrove root cathedrals.',
            'Spotting bright darting kingfishers and mudskippers creates pure Amazon-like tropical adventure.',
            'Integral thrilling highlight of every Baratang day excursion.'
          ]
        },
        {
          name: 'Sri Ganesh & Durga Mandir, Nilambur',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Simple peaceful village shrine standing near Nilambur Jetty serving local settlers and forest staff.',
            'Offers a calm spiritual pause while awaiting scheduled inter-island vehicle ferry crossings.',
            'Warm devotional warmth inside a remote wilderness gateway.'
          ]
        },
        {
          name: 'Nilambur Forestry & Mangrove Study Point',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Informative jetty signage explaining fragile Jarawa reserve protections, mangroves, and geological mud gas.',
            'Reinforces responsible, respectful zero-impact island travel ethics.',
            'Pair with knowledgeable local licensed boat guides sharing ecology lore.'
          ]
        },
        {
          name: 'Nilambur Jetty Market & Snack Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Modest frontier village market serving hot puri-sabzi breakfasts, tea, and packed lunch boxes.',
            'Stock up on tender coconuts, bottled water, and basic wooden souvenirs before boat rides.',
            'No malls exist in Middle Andaman—honest village hospitality anchors every stop.'
          ]
        }
      ]
    },
    {
      city: 'Ross Island / Netaji Subhash Chandra Bose Dweep',
      category: 'Heritage',
      bestSeason: 'Oct–May',
      recommendedDays: 1,
      lat: 11.6776,
      lng: 92.7627,
      overview: 'Just a 15-minute ferry ride east of Port Blair lies Netaji Subhash Chandra Bose Dweep (Ross Island)—the eerie "Paris of the East" that served as British administrative headquarters until a devastating 1941 earthquake. Today giant banyan roots engulf crumbling ballrooms, churches, and bakeries while tame deer roam silently among sunlit ruins.',
      thoughts: 'Take the first 9:00 AM boat from Rajiv Gandhi Water Sports Complex before midday humidity climbs, and reserve a spot on the electric golf cart if skipping hilly climbs. Combine seamlessly in one twin-island ticket with coral-rich North Bay Island.',
      spots: [
        {
          name: 'Banyan-Wrapped Commissioner Ruins & Ballroom',
          type: 'Face of the City',
          entryFeeInr: 50,
          avgDurationHrs: 2,
          points: [
            'Hauntingly photogenic colonial mansions, printing press, and swimming pool tangled dramatically inside colossal fig roots.',
            'Abandoned hastily during World War II after a 1941 earthquake and subsequent Japanese occupation.',
            'Evokes Cambodia’s Angkor Wat in miniature set cleanly beside turquoise Bay of Bengal horizons.'
          ]
        },
        {
          name: 'Ruins of the Presbyterian Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Soaring hollow stone gable and arched nave windows open gracefully to blue sky and wandering spotted deer.',
            'Once anchored Sunday colonial society for officers governing the distant penal settlement.',
            'Arguably the most iconic romantic architectural frame on the entire island.'
          ]
        },
        {
          name: 'Japanese World War II Bunkers',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Weathered coastal concrete gun emplacements guarding strategic harbor entrances constructed between 1942–1945.',
            'Linked visually to Subhash Chandra Bose’s historic December 1943 visit hoisting India’s tricolor over liberated territory.',
            'Sea views highlight how tightly the tiny island defended Port Blair harbor.'
          ]
        },
        {
          name: 'Farakka / Ferar Point Lighthouse & Smritika Museum',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Compact naval heritage museum ("Smritika") preserving vintage photographs, silver tea sets, and colonial maps.',
            'Bring black-and-white archival glory vividly back onto surrounding mossy stone ruins.',
            'Nearby hilltop point unveils crisp sweeping views back toward Port Blair’s hills.'
          ]
        },
        {
          name: 'Island Spotted Deer & Peacock Sanctuary',
          type: 'Wildlife & Safari',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Gentle populations of free-roaming spotted deer, peacocks, and wild rabbits graze calmly right beside stone paths.',
            'Thriving undisturbed inside car-free green canopy maintained cleanly by the Indian Navy.',
            'Observe softly without feeding wild animals human snacks.'
          ]
        },
        {
          name: 'Sri Ganesh & Naval Shrine (Nearby Approach)',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Quiet devotional shrine situated respectfully near the island’s maintained naval support quarters.',
            'Reflects daily harmony anchoring heritage protection and active maritime defense.',
            'Tranquil stop welcoming guests respectfully strolling jetty pathways.'
          ]
        },
        {
          name: 'North Bay Coral Island (Paired Ferry)',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Adjacent island famous for the red-and-white lighthouse printed prominently on India’s old ₹20 currency note.',
            'Hub for glass-bottom boat coral rides, beginner snorkeling, sea walking, and bright reef life.',
            'Commonly bundled cleanly with Ross Island on popular half-day harbor excursions.'
          ]
        },
        {
          name: 'Ross Island Naval Souvenir & Canteen Kiosk',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Spotless modest naval refreshment counter replacing malls on this strictly protected heritage island.',
            'Stocks cold water, fresh coconut juice, light snacks, and patriotic island keepsakes.',
            'Do full pearl and Padauk craft shopping back at Aberdeen Bazaar after ferry return.'
          ]
        }
      ]
    },
    {
      city: 'Diglipur',
      category: 'Nature',
      bestSeason: 'Oct–May',
      recommendedDays: 3,
      lat: 13.2423,
      lng: 92.9765,
      overview: 'Diglipur anchors remote North Andaman with raw untouched drama—boasting the archipelago’s tallest mountain Saddle Peak, rare twin coral islands linked by a vanishing white sandbar, and India’s richest olive ridley turtle nesting beaches. Far from mainstream ferry routes, it rewards adventurous explorers with pure wild beauty.',
      thoughts: 'Take the overnight ferry or brave the scenic 10-hour Andaman Trunk Road drive—it keeps mass crowds blissfully low. Plan Ross & Smith Islands strictly around low tide so the shimmering sandbar stands completely dry for photos.',
      spots: [
        {
          name: 'Ross & Smith Twin Islands',
          type: 'Face of the City',
          entryFeeInr: 50,
          avgDurationHrs: 3,
          points: [
            'Extraordinary twin forest-clad islands bridged gracefully by a slender snow-white coral sandbar vanishing at high tide.',
            'Framing electric turquoise shallow lagoon water on both sides—one of India’s most breathtaking coastal sights.',
            'Reached by 25-minute wooden boat ride from Aerial Bay Jetty with permit clearance.'
          ]
        },
        {
          name: 'Saddle Peak National Park',
          type: 'Nature & Viewpoint',
          entryFeeInr: 50,
          avgDurationHrs: 4,
          points: [
            'Highest point in the entire Andaman & Nicobar archipelago soaring 732 metres inside dense rainforest.',
            'A rewarding guided 8-km return trek climbs past rare endemic birds, orchids, and bubbling mountain streams.',
            'Summit ledges unveil dizzying green island panoramas stretching toward the open horizon.'
          ]
        },
        {
          name: 'Kalipur Turtle Nesting Beach',
          type: 'Wildlife & Safari',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'One of the rare Indian beaches welcoming four endangered sea-turtle species—olive ridley, green, hawksbill, and leatherback.',
            'Winter nights (Dec–Mar) bring quiet forest-guided opportunities to witness nesting or newborn hatchlings racing to surf.',
            'Strict zero-flashlights and hushed distance rules protect fragile nocturnal wildlife.'
          ]
        },
        {
          name: 'Alfred Caves',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Dramatic network of 41 hidden jungle limestone caves requiring sturdy trek guides along muddy forest tracks.',
            'Historically sheltered swiftlets prized for nests and evoke pure Indiana Jones wilderness exploration.',
            'Far less developed than Baratang, strictly thrilling for fit adventure travelers.'
          ]
        },
        {
          name: 'Sri Ramakrishna & Shiva Temple, Diglipur',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Warm welcoming neighborhood shrine serving Diglipur’s close-knit agricultural settler families.',
            'Peaceful morning bells anchor local devotion surrounded by orange orchards and betel-nut groves.',
            'Gentle cultural contrast amid rugged wild North Andaman landscapes.'
          ]
        },
        {
          name: 'Aerial Bay St. Thomas Church / Village Shrine',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Simple serene coastal church nestled beside the harbor town launching boats toward Ross & Smith.',
            'Showcases warm cultural harmony uniting Bengali, Tamil, and Ranchi island communities.',
            'Calm brief pause while waiting for morning boat departures.'
          ]
        },
        {
          name: 'Lamiya Bay Beach',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Wild pebble-and-sand shoreline lying serenely right at the eastern foot of towering Saddle Peak.',
            'Zero crowds, rhythmic foaming surf, and driftwood-strewn raw beauty ideal for quiet sunrise reflection.',
            'Convenient starting stop right outside the park trekking check-post.'
          ]
        },
        {
          name: 'Subhash Gram Bazaar & Farm Produce Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Bustling frontier town market serving North Andaman with farm-fresh rice, oranges, betel nuts, and spices.',
            'Stock up on trail snacks, headlamps, dry fruits, and basic camping essentials before excursions.',
            'Authentic down-to-earth warmth completely free of inflated tourist markups.'
          ]
        }
      ]
    },
    {
      city: 'Rangat',
      category: 'Nature',
      bestSeason: 'Oct–May',
      recommendedDays: 2,
      lat: 12.5029,
      lng: 92.9129,
      overview: 'Rangat in peaceful Middle Andaman unfolds across shimmering tidal estuaries, lush mangrove wooden walkways, cascading waterfalls, and wild uncrowded turtle beaches. A favorite slow-travel stop along the Great Andaman Trunk Road, it reveals authentic rural island life untouched by big-resort tourism.',
      thoughts: 'Time your walk along the 713-metre Dhani Nallah mangrove boardwalk for late afternoon when golden sunlight slices cleanly through emerald canopy roots. Stop at Yerrata watchtower for panoramic sweeps over endless green river flats.',
      spots: [
        {
          name: 'Dhani Nallah Mangrove Walkway',
          type: 'Face of the City',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'India’s longest elevated wooden mangrove boardwalk stretching gracefully 713+ metres above tidal mudflats.',
            'Winds peacefully through dense protected Rhizophora tunnels bursting with hermit crabs and kingfishers.',
            'Emerges suddenly onto pristine golden Dhani Nallah Beach famed for seasonal sea-turtle nesting.'
          ]
        },
        {
          name: 'Yerrata Creek & Mangrove Watchtower',
          type: 'Nature & Viewpoint',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Elevated timber tower overlooking a sweeping labyrinth of Middle Andaman emerald mangrove islands.',
            'Offers peaceful kayaking, educational interpretation boards, and dramatic misty sunrise vistas.',
            'Quiet birding gem tucked just 8 km outside Rangat bazaar.'
          ]
        },
        {
          name: 'Amkunj Beach',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Eco-friendly rocky coastal cove framed smoothly by natural wooden log benches and shady forest trees.',
            'Minimalist eco-tourism design preserves natural driftwood aesthetics right beside gentle rolling surf.',
            'Peaceful scenic highway pause along the northern coastal corridor.'
          ]
        },
        {
          name: 'Cuthbert Bay Wildlife Sanctuary',
          type: 'Wildlife & Safari',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Tranquil golden beach sanctuary welcoming olive ridley and leatherback sea turtles between November and March.',
            'Protected quiet shoreline backed by lush evergreen jungle ideal for slow morning walks.',
            'Strict zero-disturbance conservation ethics preserve nesting nests naturally.'
          ]
        },
        {
          name: 'Panchavati Waterfalls',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 1.5,
          points: [
            'Refreshing rocky woodland cascade plunging gently into clear emerald pools amid Rangat’s lush interior.',
            'Popular picnic retreat surrounded by betel nut, banana, and spice plantations.',
            'At its fullest sparkling flow immediately post-monsoon from September to January.'
          ]
        },
        {
          name: 'Sri Shyam Sundar / Shiva Mandir, Rangat',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Welcoming community shrine serving Rangat’s warm settled Bengali, Tamil, and Malayalee families.',
            'Peaceful evening oil-lamp prayers anchor everyday town rhythm.',
            'Honest cultural window far away from resort enclaves.'
          ]
        },
        {
          name: 'Rangat Market Mosque & Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Modest neighboring shrines underscoring Middle Andaman’s proud pluralistic community life.',
            'Quiet shaded resting spots right off the central trunk road corridor.',
            'Friendly conversations with locals reveal authentic island settler history.'
          ]
        },
        {
          name: 'Rangat Main Bazaar & Fish Market',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Authentic small-town retail crossroads stocking fresh tropical produce, spices, textiles, and supplies.',
            'Pick up roasted cashews, wild island honey, and fresh crispy samosas from cheerful family tea stalls.',
            'True pulse of unhurried rural Andaman living.'
          ]
        }
      ]
    },
    {
      city: 'Mayabunder',
      category: 'Nature',
      bestSeason: 'Oct–May',
      recommendedDays: 2,
      lat: 12.9167,
      lng: 92.8994,
      overview: 'Mayabunder sits peacefully on a scenic peninsula in northern Middle Andaman distinguished by tranquil mangrove-ringed bays and its unique warm Karen community descended from early Burmese settlers. With virtually zero mass tourism, it unlocks wild turtle beaches, serene fishing jetties, and deeply authentic cultural heritage.',
      thoughts: 'Spend an unhurried afternoon visiting Webi village to taste subtle Burmese-influenced Karen home cooking and admire traditional bamboo stilt houses. Check Avis Island boat permissions at the range office for quiet castaway picnics.',
      spots: [
        {
          name: 'Karmatang Beach (Turtle Sanctuary)',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Wide peaceful grey-gold volcanic-sand beach hailed as North-Middle Andaman’s premier sea-turtle nesting sanctuary.',
            'Backed cleanly by whisper-quiet casuarina woods, eco-huts, and endless unobstructed Bay of Bengal skies.',
            'Zero commercial hawkers deliver extraordinary meditative solitude year-round.'
          ]
        },
        {
          name: 'Webi Karen Heritage Village',
          type: 'Museum & Culture',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Unique welcoming settlement home to India’s vibrant Karen indigenous community who migrated from Burma in 1925.',
            'Preserves traditional bamboo stilt homes, distinct language, handwoven crafts, and delicate Karen cuisine.',
            'One of the Andaman archipelago’s richest living cultural gems.'
          ]
        },
        {
          name: 'Avis Island',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2.5,
          points: [
            'Tiny emerald coconut-grove island 30 minutes offshore by boat framed softly by dazzling turquoise reefs.',
            'Completely uninhabited shore delivers pure castaway sandbar swimming and snorkeling.',
            'Arrange local fishing-boat charter plus forest office clearance early morning.'
          ]
        },
        {
          name: 'Austin Creek Mangrove Lagoon',
          type: 'Wildlife & Safari',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Expansive tranquil estuarine river delta framed smoothly by dense primeval mangrove islands.',
            'Ideal for calm boating, golden-hour birding, and serene rural fishing views.',
            'Connects Mayabunder visually to wild northern mountain backdrops.'
          ]
        },
        {
          name: 'German Jetty (Historic Colonial Wharf)',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Atmospheric historic timber-and-stone wharf linked to early 20th-century maritime trade and World War II lore.',
            'Juts peacefully over glittering azure harbor water framing dramatic blazing sunsets.',
            'Beloved evening gathering corner for local anglers and travelers.'
          ]
        },
        {
          name: 'Rampur Shiva & Kali Temple',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Tranquil local temple standing cleanly along green agricultural flats near Karmatang approach.',
            'Warm daily rituals serve local farming families with genuine coastal humility.',
            'Quiet cultural pause linking town harbor to northern beaches.'
          ]
        },
        {
          name: 'Mayabunder Karen Baptist Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Historic community church anchoring Webi’s warm harmonious cultural life with melodious Sunday choral hymns.',
            'Simple spotless timber-and-concrete architecture nestled among flowering gardens.',
            'Deeply cherished symbol of Mayabunder’s distinctive multicultural roots.'
          ]
        },
        {
          name: 'Mayabunder Main Bazaar & Local Tea Stalls',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Modest quiet peninsula town street serving daily groceries, cotton apparel, and fresh coastal catch.',
            'Pick up bamboo handicrafts, island betel nuts, and fresh hot snacks at friendly family tea shops.',
            'Genuine off-beat warmth far removed from busy tourist strips.'
          ]
        }
      ]
    },
    {
      city: 'Long Island',
      category: 'Beach',
      bestSeason: 'Oct–May',
      recommendedDays: 2,
      lat: 12.3935,
      lng: 92.9317,
      overview: 'Long Island is an enchanting road-free sanctuary off Middle Andaman reached solely by small ferry from Yerrata Jetty—free of cars, ATMs, and bustling resorts. Ringed by emerald jungle trails leading directly to jewel-bright Lalaji Bay and untouched Guitar Island sandbars, it offers authentic barefoot island magic.',
      thoughts: 'Bring enough cash and offline maps before boarding the ferry from Yerrata—connectivity fades blissfully here. Hike the lush 6-km forest trail to Lalaji Bay early morning or hop a wooden dinghy for effortless desert-island swims.',
      spots: [
        {
          name: 'Lalaji Bay Beach',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Idyllic golden crescent cove tucked wildly behind untouched evergreen rainforest on Long Island’s eastern edge.',
            'Crystal-clear calm lagoon waters invite swimming, snorkeling, and playful morning dolphin sightings offshore.',
            'Accessed via thrilling 2-hour shaded jungle trail or gentle 30-minute local wooden dinghy ride.'
          ]
        },
        {
          name: 'Guitar Island & Small Guitar Sandbar',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Surreal uninhabited island shaped naturally like a guitar bridged cleanly to its tiny islet by a silver sandbar.',
            'Surrounded by blindingly pure aqua shallow coral pools ideal for peaceful Robinson Crusoe picnics.',
            'Easily paired by hired wooden fishing boat from Long Island jetty.'
          ]
        },
        {
          name: 'Merk Bay Beach (North Passage Island)',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Spectacular powder-white coral bay an hour’s scenic boat ride north featuring crystal-clear vibrant house reefs.',
            'Zero shops, zero structures, and sheer jungle privacy make it rival Havelock’s finest sands minus crowds.',
            'Carry drinking water, reef-safe sunscreen, and zero plastic litter.'
          ]
        },
        {
          name: 'Long Island Forest Trail & Creek View',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Car-free concrete-and-dirt village footpath winding peacefully through towering Padauk giants and wild orchards.',
            'Spot endemic Andaman drongos, giant woodpeckers, butterflies, and drifting woodland mist.',
            'Pure slow-travel serenity impossible anywhere on bustling mainland highways.'
          ]
        },
        {
          name: 'Sri Ganesh & Village Mandir, Long Island',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Warm tiny village temple anchoring Long Island’s quiet former plywood-settlement neighborhood.',
            'Peaceful daily bell chimes drift clearly over silent car-free lanes.',
            'Genuine window into tight-knit self-reliant island faith.'
          ]
        },
        {
          name: 'Long Island Community Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Modest welcoming hilltop church serving local coastal families amid tall swaying palms.',
            'Reflects quiet cultural coexistence inside one of India’s smallest inhabited island hamlets.',
            'Easy stroll upward from the sleepy wooden ferry wharf.'
          ]
        },
        {
          name: 'Old Plywood Factory Heritage Ruins',
          type: 'Heritage & Fort',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Atmospheric mossy remnants of the island’s historic 1970s timber enterprise explaining its neat village layout.',
            'Nature steadily reclaims aged brick smokestacks and rusting rails creating poignant quiet history.',
            'Reminds visitors how delicately the island pivoted toward eco-friendly tourism.'
          ]
        },
        {
          name: 'Jetty Village Store & Tea Kiosk',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 0.5,
          points: [
            'Tiny cheerful provision shops right beside the ferry dock replacing all mainland retail.',
            'Offers hot chai, simple home-style Bengali meals, biscuits, fresh fruit, and bottled water.',
            'Arrange boat hires and friendly homestay directions straight over morning tea.'
          ]
        }
      ]
    },
    {
      city: 'Little Andaman / Hut Bay',
      category: 'Adventure',
      bestSeason: 'Oct–May',
      recommendedDays: 3,
      lat: 10.5886,
      lng: 92.5486,
      overview: 'Little Andaman (Hut Bay) lies an adventurous 7-hour ocean ferry ride south of Port Blair—an untamed emerald world famous for India’s best reef-break surfing, thundering hidden jungle waterfalls, and sprawling 20-km wild golden beaches. Completely unspoiled, it is a true surfer’s and backpacker’s dream island.',
      thoughts: 'Rent a scooter right off the Hut Bay jetty to explore the entire wild 22-km coastal road down to Butler Bay, Red Oil Palm plantations, and secluded waterfalls. Always pack mosquito repellent, cash, and sturdy reef booties for surf breaks.',
      spots: [
        {
          name: 'Butler Bay Beach & Surf Break',
          type: 'Face of the City',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Sweeping raw turquoise golden beach renowned statewide as India’s premier uncrowded surfing paradise.',
            'Consistent right-hand reef swells draw global surfers alongside completely serene jungle-backed swimming sands.',
            'Basic wooden beach huts catch dramatic sunrise light framed solely by leaning palms.'
          ]
        },
        {
          name: 'White Surf Waterfall',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Lush forest waterfall dropping cleanly down mossy basalt shelves deep inside evergreen jungle 7 km from the jetty.',
            'Reached by easy shaded woodland path echoing with exotic island birdsong.',
            'Cold freshwater plunge pools deliver sublime afternoon relief after salty surf sessions.'
          ]
        },
        {
          name: 'Whisper Wave Waterfall',
          type: 'Nature & Viewpoint',
          entryFeeInr: 0,
          avgDurationHrs: 3,
          points: [
            'Remote dramatic multi-tiered cascade tucked deep past scenic palm plantations requiring a spirited 4-km forest trek.',
            'Virtually zero foot traffic offers exhilarating wild rainforest immersion.',
            'Wear sturdy trail shoes and start early morning with a local guide.'
          ]
        },
        {
          name: 'Little Andaman Lighthouse (South Point)',
          type: 'Heritage & Fort',
          entryFeeInr: 20,
          avgDurationHrs: 1.5,
          points: [
            'Soaring striped maritime beacon crowning the island’s southernmost forested rocky tip overlooking the Ten Degree Channel.',
            'Climbing to the top gallery rewards brave visitors with staggering endless ocean vistas.',
            'Dramatic coastal cliffs below echo powerfully with foaming Indian Ocean breakers.'
          ]
        },
        {
          name: 'Kalapathar & Netaji Nagar Beaches',
          type: 'Beach & Lake',
          entryFeeInr: 0,
          avgDurationHrs: 2,
          points: [
            'Endless quiet stretches of unblemished soft ivory sand fringed closely by dense turquoise-shadowed forest.',
            'Ideal for tranquil beachcombing, sunrise meditation, and completely private coastal picnics.',
            'Keep respectful distance near remote protected Onge tribal territory boundaries.'
          ]
        },
        {
          name: 'Sri Ganesh & Kali Mandir, Hut Bay',
          type: 'Famous Temple',
          entryFeeInr: 0,
          avgDurationHrs: 0.75,
          points: [
            'Warm bright neighborhood temple anchoring Hut Bay’s settled island community near the ferry bazaar.',
            'Active evening prayers bring joyful bell chimes into the tranquil coastal dusk.',
            'Honest cultural pause amid wild outer-island landscapes.'
          ]
        },
        {
          name: 'Red Oil Palm Plantation & Community Church',
          type: 'Spiritual & Shrine',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Vast symmetrical emerald oil-palm estates stretching dramatically along the island’s central spine road.',
            'Simple neighborhood churches and chapels serve warm Nicobarese and settler farming families respectfully.',
            'Unique landscape contrast rarely seen elsewhere in South India.'
          ]
        },
        {
          name: 'Hut Bay Bazaar & Surf Supply Lane',
          type: 'Mall & Shopping',
          entryFeeInr: 0,
          avgDurationHrs: 1,
          points: [
            'Humble lively harbor crossroads replacing malls with surf-wax stalls, scooter rentals, and coastal eateries.',
            'Pick up fresh banana chips, local fruits, coconut oil, and crispy Bengali fish thalis straight from family kitchens.',
            'Friendly hub connecting arriving ferry passengers with guesthouses up the coast.'
          ]
        }
      ]
    }
  ]
};

module.exports = { REGIONS };
