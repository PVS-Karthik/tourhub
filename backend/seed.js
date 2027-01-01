const mysql = require('mysql2/promise');
require('dotenv').config();

const poolConfig = {
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME
};

const statesData = [
  {
    name: "Andhra Pradesh",
    places: [
      {
        city: "Visakhapatnam",
        img: "https://images.pexels.com/photos/5667923/pexels-photo-5667923.jpeg",
        spots: [
          { name: "Ramakrishna Beach", points: ["Popular beach in Vizag", "Bay of Bengal coastline", "Beautiful promenade", "Great for morning walks", "Street food stalls", "Sunrise/sunset views"] },
          { name: "Kailasagiri", points: ["Hilltop park with city views", "Shiva-Parvati statue", "Ropeway facility", "Popular picnic spot", "Toy train for kids"] },
          { name: "INS Kursura Submarine Museum", points: ["Real Navy submarine", "Located on RK Beach", "Educational experience", "Naval equipment displays", "Unique attraction"] }
        ]
      },
      {
        city: "Tirupati",
        img: "https://images.pexels.com/photos/36771235/pexels-photo-36771235.jpeg",
        spots: [
          { name: "Sri Venkateswara Temple", points: ["One of world's richest temples", "Tirumala hills location", "Millions visit yearly", "Famous Laddu prasadam", "Well-organized darshan system"] },
          { name: "Talakona Waterfalls", points: ["Highest waterfall in AP", "Sri Venkateswara National Park", "Dense forest surroundings", "Trekking destination", "Best during monsoon"] }
        ]
      }
    ]
  },
  {
    name: "Arunachal Pradesh",
    places: [
      {
        city: "Tawang",
        img: "https://images.pexels.com/photos/2815093/pexels-photo-2815093.jpeg",
        spots: [
          { name: "Tawang Monastery", points: ["Largest monastery in India", "Buddhist spiritual center", "High altitude location", "Ancient scriptures", "Peaceful surroundings"] },
          { name: "Sela Pass", points: ["Mountain pass at 4170m", "Snow-covered most year", "Scenic landscapes", "Popular with bikers", "Photography spot"] }
        ]
      },
      {
        city: "Ziro Valley",
        img: "https://images.pexels.com/photos/16549124/pexels-photo-16549124.jpeg",
        spots: [
          { name: "Ziro Valley", points: ["Green rice fields", "Cool climate", "Scenic beauty", "Cultural hub", "Photography paradise"] }
        ]
      }
    ]
  },
  {
    name: "Assam",
    places: [
      {
        city: "Kaziranga",
        img: "https://images.pexels.com/photos/33198955/pexels-photo-33198955.jpeg",
        spots: [
          { name: "Kaziranga National Park", points: ["UNESCO World Heritage Site", "One-horned rhino habitat", "Rich biodiversity", "Elephant safari", "Bird watching paradise"] }
        ]
      },
      {
        city: "Guwahati",
        img: "https://images.pexels.com/photos/30288629/pexels-photo-30288629.jpeg",
        spots: [
          { name: "Kamakhya Temple", points: ["Famous Shakti Peetha", "Nilachal hill location", "Pilgrimage site", "Ancient temple", "Festival celebrations"] }
        ]
      }
    ]
  },
  {
    name: "Bihar",
    places: [
      {
        city: "Bodh Gaya",
        img: "https://images.pexels.com/photos/6480363/pexels-photo-6480363.jpeg",
        spots: [
          { name: "Mahabodhi Temple", points: ["UNESCO World Heritage Site", "Buddha enlightenment site", "Major pilgrimage site", "Ancient architecture", "International tourists"] }
        ]
      },
      {
        city: "Nalanda",
        img: "https://images.pexels.com/photos/35638213/pexels-photo-35638213.jpeg",
        spots: [
          { name: "Nalanda University", points: ["Ancient university ruins", "World's oldest education center", "Archaeological importance", "UNESCO site", "Cultural heritage"] }
        ]
      }
    ]
  },
  {
    name: "Chhattisgarh",
    places: [
      {
        city: "Jagdalpur",
        img: "https://images.pexels.com/photos/9544651/pexels-photo-9544651.jpeg",
        spots: [
          { name: "Chitrakote Falls", points: ["Largest waterfall by width", "Niagara of India", "Horseshoe shaped", "By Indravati River", "Monsoon best season"] }
        ]
      }
    ]
  },
  {
    name: "Goa",
    places: [
      {
        city: "Baga Beach",
        img: "https://images.pexels.com/photos/28355680/pexels-photo-28355680.jpeg",
        spots: [
          { name: "Baga Beach", points: ["Popular beach in North Goa", "Water sports", "Jet skiing and parasailing", "Beach shacks", "Nightlife"] }
        ]
      },
      {
        city: "Panaji",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b1/Fontainhas.jpg/1280px-Fontainhas.jpg",
        spots: [
          { name: "Fontainhas", points: ["Portuguese heritage area", "Colorful houses", "Art galleries", "Photography spot", "European architecture"] }
        ]
      }
    ]
  },
  {
    name: "Gujarat",
    places: [
      {
        city: "Ahmedabad",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9a/GANDHI_ASHRAM_03.jpg/1280px-GANDHI_ASHRAM_03.jpg",
        spots: [
          { name: "Sabarmati Ashram", points: ["Gandhi's residence", "Freedom movement site", "Peaceful environment", "Museum available", "Educational place"] }
        ]
      },
      {
        city: "Dwarka",
        img: "https://upload.wikimedia.org/wikipedia/commons/0/0c/Dwarakadheesh_Temple%2C_2014.jpg",
        spots: [
          { name: "Dwarkadhish Temple", points: ["One of Char Dham", "Dedicated to Lord Krishna", "Ancient temple", "Pilgrimage destination", "By the sea"] }
        ]
      }
    ]
  },
  {
    name: "Haryana",
    places: [
      {
        city: "Kurukshetra",
        img: "https://upload.wikimedia.org/wikipedia/commons/d/d9/Holy_pic_kkr.jpg",
        spots: [
          { name: "Brahma Sarovar", points: ["Sacred water tank", "Mahabharata linked", "Pilgrimage site", "Festival celebrations", "Historic importance"] }
        ]
      }
    ]
  },
  {
    name: "Himachal Pradesh",
    places: [
      {
        city: "Manali",
        img: "https://upload.wikimedia.org/wikipedia/commons/f/f1/Solang_Valley_%2CManali%2C_Himachal_Pardes%2C_India.JPG",
        spots: [
          { name: "Solang Valley", points: ["Adventure sports hub", "Paragliding available", "Snow activities", "Mountain views", "Winter destination"] }
        ]
      },
      {
        city: "Shimla",
        img: "https://upload.wikimedia.org/wikipedia/commons/2/25/The_Ridge_Shimla_5.jpg",
        spots: [
          { name: "The Ridge", points: ["Historic town center", "Panoramic views", "Toy train", "Colonial architecture", "Mall Road shopping"] }
        ]
      }
    ]
  },
  {
    name: "Jharkhand",
    places: [
      {
        city: "Ranchi",
        img: "https://images.pexels.com/photos/414612/pexels-photo-414612.jpeg",
        spots: [
          { name: "Jamshedpur Waterfalls", points: ["Scenic waterfalls", "Natural beauty", "Picnic spot", "Photography location", "Nature destination"] }
        ]
      }
    ]
  },
  {
    name: "Karnataka",
    places: [
      {
        city: "Hampi",
        img: "https://images.pexels.com/photos/210243/pexels-photo-210243.jpeg",
        spots: [
          { name: "Hampi Ruins", points: ["UNESCO heritage site", "Ancient temples", "Historic architecture", "Stone structures", "Large area to explore"] }
        ]
      },
      {
        city: "Bangalore",
        img: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Glasshouse_and_fountain_at_lalbagh.jpg",
        spots: [
          { name: "Lalbagh Garden", points: ["Botanical garden", "Glass house", "Green environment", "Jogging spot", "Photography location"] }
        ]
      }
    ]
  },
  {
    name: "Kerala",
    places: [
      {
        city: "Munnar",
        img: "https://images.pexels.com/photos/1593693/pexels-photo-1593693.jpeg",
        spots: [
          { name: "Tea Gardens", points: ["Green hills", "Tea plantations", "Cool climate", "Scenic beauty", "Photography spot"] }
        ]
      },
      {
        city: "Alleppey",
        img: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Alappuzha_Boat_Beauty_W.jpg",
        spots: [
          { name: "Backwaters", points: ["Houseboat experience", "Water canals", "Peaceful journey", "Village life view", "Unique ecosystem"] }
        ]
      }
    ]
  },
  {
    name: "Madhya Pradesh",
    places: [
      {
        city: "Khajuraho",
        img: "https://upload.wikimedia.org/wikipedia/commons/e/e7/1_Khajuraho.jpg",
        spots: [
          { name: "Khajuraho Temples", points: ["UNESCO World Heritage", "Intricate carvings", "Chandela dynasty", "Ancient architecture", "Global recognition"] }
        ]
      },
      {
        city: "Bhopal",
        img: "https://upload.wikimedia.org/wikipedia/commons/c/ca/Upper_Lake%2C_Bhopal%2C_M.P.jpg",
        spots: [
          { name: "Upper Lake", points: ["Largest lake in Bhopal", "Scenic beauty", "Boating facility", "Sunset views", "Tourism landmark"] }
        ]
      }
    ]
  },
  {
    name: "Maharashtra",
    places: [
      {
        city: "Mumbai",
        img: "https://images.pexels.com/photos/3581916/pexels-photo-3581916.jpeg",
        spots: [
          { name: "Gateway of India", points: ["Historic monument", "Arabian Sea", "British era structure", "Boat rides nearby", "City landmark"] }
        ]
      },
      {
        city: "Pune",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Front_view_of_Shaniwar_Wada_illuminated.jpg/1280px-Front_view_of_Shaniwar_Wada_illuminated.jpg",
        spots: [
          { name: "Shaniwar Wada", points: ["Historic fort", "Built by Peshwas", "Architectural beauty", "Photography location", "City attraction"] }
        ]
      }
    ]
  },
  {
    name: "Manipur",
    places: [
      {
        city: "Imphal",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/The_Loktak_Lake.jpg/1280px-The_Loktak_Lake.jpg",
        spots: [
          { name: "Loktak Lake", points: ["Freshwater lake", "Floating islands", "Unique ecosystem", "Scenic beauty", "Tourism destination"] }
        ]
      }
    ]
  },
  {
    name: "Meghalaya",
    places: [
      {
        city: "Shillong",
        img: "https://upload.wikimedia.org/wikipedia/commons/3/36/Elephant_Falls_Meghalaya.jpg",
        spots: [
          { name: "Elephant Falls", points: ["Three-tier waterfall", "Scenic beauty", "Photography spot", "Nature destination", "Tourism magnet"] }
        ]
      }
    ]
  },
  {
    name: "Mizoram",
    places: [
      {
        city: "Aizawl",
        img: "https://upload.wikimedia.org/wikipedia/commons/d/d5/Mizoram_Assembly_House_%28wider_view%29.jpg",
        spots: [
          { name: "Mizoram State Museum", points: ["Cultural museum", "Local artifacts", "Heritage display", "Learning center", "Tourist attraction"] }
        ]
      }
    ]
  },
  {
    name: "Nagaland",
    places: [
      {
        city: "Kohima",
        img: "https://upload.wikimedia.org/wikipedia/commons/8/87/Hornbill_Festival_Nagaland_01.jpg",
        spots: [
          { name: "Hornbill Festival", points: ["Annual festival", "Cultural celebration", "Local tribes", "Performances", "Traditional games"] }
        ]
      }
    ]
  },
  {
    name: "Odisha",
    places: [
      {
        city: "Bhubaneswar",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/Lingaraj_Temple_%2C_Bhubaneswar.jpg/960px-Lingaraj_Temple_%2C_Bhubaneswar.jpg",
        spots: [
          { name: "Lingaraja Temple", points: ["Ancient temple", "Odisha architecture", "Pilgrimage site", "Religious importance", "Historical structure"] }
        ]
      },
      {
        city: "Puri",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b7/Shri_Jagannath_temple.jpg/1280px-Shri_Jagannath_temple.jpg",
        spots: [
          { name: "Jagannath Temple", points: ["One of Char Dham", "Pilgrimage center", "Lord Jagannath", "Beach town", "Festival attraction"] }
        ]
      }
    ]
  },
  {
    name: "Punjab",
    places: [
      {
        city: "Amritsar",
        img: "https://images.pexels.com/photos/30400353/pexels-photo-30400353.jpeg",
        spots: [
          { name: "Golden Temple", points: ["World's largest free kitchen", "Sacred Sikh site", "Beautiful architecture", "Spiritual experience", "Photography location"] },
          { name: "Jallianwala Bagh", points: ["Historic site", "Independence movement", "Memorial park", "Educational location", "Tourist destination"] }
        ]
      }
    ]
  },
  {
    name: "Rajasthan",
    places: [
      {
        city: "Jaipur",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg/1280px-East_facade_Hawa_Mahal_Jaipur_from_ground_level_%28July_2022%29_-_img_01.jpg",
        spots: [
          { name: "Hawa Mahal", points: ["Palace of Winds", "Pink city landmark", "Unique architecture", "Photography spot", "Tourist magnet"] }
        ]
      },
      {
        city: "Udaipur",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/32/Udaipur_Lake_Palace.jpg/1280px-Udaipur_Lake_Palace.jpg",
        spots: [
          { name: "Lake Palace", points: ["Palace in lake", "Luxury stay", "Romantic destination", "Water views", "Movie location"] }
        ]
      }
    ]
  },
  {
    name: "Sikkim",
    places: [
      {
        city: "Gangtok",
        img: "https://upload.wikimedia.org/wikipedia/commons/7/71/Foot_bridge_to_Khecheolpalri_Lake.jpg",
        spots: [
          { name: "Kanyak Lake", points: ["Mountain lake", "Scenic views", "Trekking destination", "Nature beauty", "Photography spot"] }
        ]
      }
    ]
  },
  {
    name: "Tamil Nadu",
    places: [
      {
        city: "Chennai",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Chennai_-_bird%27s-eye_view.jpg/1280px-Chennai_-_bird%27s-eye_view.jpg",
        spots: [
          { name: "Marina Beach", points: ["Second longest beach", "City landmark", "Recreational area", "Evening walks", "Photography location"] }
        ]
      },
      {
        city: "Madurai",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e9/An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg/1280px-An_aerial_view_of_Madurai_city_from_atop_of_Meenakshi_Amman_temple.jpg",
        spots: [
          { name: "Meenakshi Temple", points: ["Ancient temple", "Dravidian architecture", "Pilgrimage site", "Religious importance", "Cultural symbol"] }
        ]
      }
    ]
  },
  {
    name: "Telangana",
    places: [
      {
        city: "Hyderabad",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/71/Charminar_Hyderabad_1.jpg/960px-Charminar_Hyderabad_1.jpg",
        spots: [
          { name: "Charminar", points: ["Historic monument", "City icon", "Built by Nizams", "Photography spot", "Shopping bazaar"] }
        ]
      }
    ]
  },
  {
    name: "Tripura",
    places: [
      {
        city: "Agartala",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c8/Ujjayanta_palace_Tripura_State_Museum_Agartala_India.jpg/1280px-Ujjayanta_palace_Tripura_State_Museum_Agartala_India.jpg",
        spots: [
          { name: "Ujjayanta Palace", points: ["Former royal residence", "Museum now", "Heritage structure", "Tourist attraction", "Historical importance"] }
        ]
      }
    ]
  },
  {
    name: "Uttar Pradesh",
    places: [
      {
        city: "Agra",
        img: "https://images.pexels.com/photos/3881106/pexels-photo-3881106.jpeg",
        spots: [
          { name: "Taj Mahal", points: ["World's greatest monument", "Symbol of love", "UNESCO site", "Seven wonder", "International iconic"] }
        ]
      },
      {
        city: "Varanasi",
        img: "https://images.pexels.com/photos/31498388/pexels-photo-31498388.jpeg",
        spots: [
          { name: "Ghat Along Ganges", points: ["Sacred river banks", "Pilgrimage site", "Spiritual experience", "Cultural hub", "Ancient city"] }
        ]
      }
    ]
  },
  {
    name: "Uttarakhand",
    places: [
      {
        city: "Nainital",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/6f/Nainital_metro.jpg/1280px-Nainital_metro.jpg",
        spots: [
          { name: "Naini Lake", points: ["Mountain lake", "Scenic beauty", "Boating facility", "Picnic spot", "Tourism destination"] }
        ]
      }
    ]
  },
  {
    name: "West Bengal",
    places: [
      {
        city: "Kolkata",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Victoria_Memorial_situated_in_Kolkata.jpg/1280px-Victoria_Memorial_situated_in_Kolkata.jpg",
        spots: [
          { name: "Victoria Memorial", points: ["Iconic monument", "British-era structure", "Museum inside", "Photography location", "City landmark"] }
        ]
      },
      {
        city: "Darjeeling",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/96/DarjeelingTrainFruitshop_%282%29.jpg/1280px-DarjeelingTrainFruitshop_%282%29.jpg",
        spots: [
          { name: "Tea Gardens", points: ["World's finest tea", "Plantations on hills", "Scenic views", "Tiger Hill sunrise", "Photography paradise"] }
        ]
      }
    ]
  },
  {
    name: "Andaman & Nicobar",
    places: [
      {
        city: "Port Blair",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/fe/Front_View_of_Cellular_Jail%2C_Port_Blair.JPG/1280px-Front_View_of_Cellular_Jail%2C_Port_Blair.JPG",
        spots: [
          { name: "Cellular Jail", points: ["Freedom struggle museum", "Historic prison", "Light and sound show", "Educational site", "Tourism landmark"] }
        ]
      }
    ]
  },
  {
    name: "Chandigarh",
    places: [
      {
        city: "Chandigarh",
        img: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Chandigarh_Rock_Garden_4.jpg/1280px-Chandigarh_Rock_Garden_4.jpg",
        spots: [
          { name: "Rock Garden", points: ["Sculpture garden", "Unique artistic creation", "Recycled materials", "Tourist attraction", "Photography spot"] }
        ]
      }
    ]
  },
  {
    name: "Dadra & Nagar Haveli",
    places: [
      {
        city: "Silvassa",
        img: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Vanganga_Garden%2C_Silvassa_%2832345632184%29.jpg",
        spots: [
          { name: "Vanganga Lake", points: ["Scenic lake", "Picnic destination", "Nature beauty", "Tourism spot", "Weekend getaway"] }
        ]
      }
    ]
  },
  {
    name: "Daman & Diu",
    places: [
      {
        city: "Diu",
        img: "https://upload.wikimedia.org/wikipedia/commons/1/17/Diu%2CGujarat%2CIndia_%2837%29.jpg",
        spots: [
          { name: "Diu Fort", points: ["Historic fortification", "Portuguese heritage", "Sea views", "Archaeological importance", "Tourist destination"] }
        ]
      }
    ]
  },
  {
    name: "Lakshadweep",
    places: [
      {
        city: "Kavaratti",
        img: "https://upload.wikimedia.org/wikipedia/commons/2/23/Kavaratii.jpg",
        spots: [
          { name: "Beaches", points: ["Pristine beaches", "Water sports", "Diving spots", "Island paradise", "Tourism gem"] }
        ]
      }
    ]
  },
  {
    name: "Puducherry",
    places: [
      {
        city: "Puducherry",
        img: "https://upload.wikimedia.org/wikipedia/commons/8/8c/Pondicherry-Rock_beach_aerial_view.jpg",
        spots: [
          { name: "French Quarter", points: ["Colonial architecture", "French influence", "Colorful streets", "Photography spot", "Historical area"] }
        ]
      }
    ]
  }
];

async function seedDatabase() {
  try {
    const connection = await mysql.createConnection(poolConfig);
    
    console.log('🌍 Seeding comprehensive India database...');

    // Clear existing data
    await connection.query('DELETE FROM spot_points');
    await connection.query('DELETE FROM spots');
    await connection.query('DELETE FROM places');
    await connection.query('DELETE FROM states');

    // Insert all states and their data
    for (const state of statesData) {
      const [stateResult] = await connection.query(
        'INSERT INTO states (name) VALUES (?)',
        [state.name]
      );
      const stateId = stateResult.insertId;

      // Insert places for this state
      for (const place of state.places) {
        const [placeResult] = await connection.query(
          'INSERT INTO places (state_id, city, img) VALUES (?, ?, ?)',
          [stateId, place.city, place.img]
        );
        const placeId = placeResult.insertId;

        // Insert spots for this place
        for (const spot of place.spots) {
          const [spotResult] = await connection.query(
            'INSERT INTO spots (place_id, name) VALUES (?, ?)',
            [placeId, spot.name]
          );
          const spotId = spotResult.insertId;

          // Insert points for this spot
          for (const point of spot.points) {
            await connection.query(
              'INSERT INTO spot_points (spot_id, point) VALUES (?, ?)',
              [spotId, point]
            );
          }
        }
      }
    }

    console.log('✅ Database seeded successfully!');
    console.log(`✅ Total states/territories: ${statesData.length}`);
    
    let totalCities = 0, totalSpots = 0, totalPoints = 0;
    statesData.forEach(state => {
      state.places.forEach(place => {
        totalCities++;
        place.spots.forEach(spot => {
          totalSpots++;
          totalPoints += spot.points.length;
        });
      });
    });
    
    console.log(`✅ Total cities: ${totalCities}`);
    console.log(`✅ Total attractions: ${totalSpots}`);
    console.log(`✅ Total details: ${totalPoints}`);
    
    await connection.end();
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    process.exit(1);
  }
}

seedDatabase();
