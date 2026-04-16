const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

const localURI = "mongodb://localhost:27017/navaigate";

mongoose.connect(localURI)
  .then(async () => {
    console.log("✅ SUCCESS: Connected to Local Database!");
    await fillCompleteDatabase();
    app.listen(5000, () => console.log("🚀 Server is running on Port 5000"));
  })
  .catch(err => console.log("❌ ERROR:", err.message));

const placeSchema = new mongoose.Schema({
    name: { type: String },
    type: { type: String },
    description: { type: String }
}, { _id: false });

const hotelSchema = new mongoose.Schema({
    name: { type: String },
    budgetType: { type: String },
    pricePerNight: { type: Number }, // REAL PRICES ADDED
    rating: { type: Number }
}, { _id: false });

const destinationSchema = new mongoose.Schema({
    name: { type: String },
    state: { type: String },
    description: { type: String },
    places: [placeSchema],
    hotels: [hotelSchema]
});

const Destination = mongoose.model('Destination', destinationSchema);

async function fillCompleteDatabase() {
    try {
        await Destination.deleteMany({}); 
        
        const myData = [
            { 
                name: "Goa", state: "Goa", description: "The beach capital of India.",
                places: [
                    { name: "Baga Beach", type: "Beach", description: "Water sports and nightlife hub." },
                    { name: "Basilica of Bom Jesus", type: "Heritage", description: "UNESCO World Heritage site." },
                    { name: "Dudhsagar Falls", type: "Nature", description: "Majestic four-tiered waterfall." },
                    { name: "Fort Aguada", type: "History", description: "17th-century Portuguese lighthouse." },
                    { name: "Anjuna Flea Market", type: "Shopping", description: "Vibrant beachside market." },
                    { name: "Chapora Fort", type: "Viewpoint", description: "Panoramic views of Vagator beach." },
                    { name: "Palolem Beach", type: "Beach", description: "Scenic crescent-shaped shore." },
                    { name: "Casino Pride", type: "Fun", description: "Floating casino on Mandovi River." },
                    { name: "Sahakari Spice Farm", type: "Nature", description: "Tour of exotic spices and plants." },
                    { name: "Mangeshi Temple", type: "Culture", description: "Prominent Hindu temple in Ponda." }
                ],
                hotels: [
                    { name: "Taj Exotica", budgetType: "Luxury", pricePerNight: 18500, rating: 5 },
                    { name: "Novotel Resort", budgetType: "Mid-Range", pricePerNight: 7200, rating: 4 },
                    { name: "Zostel Goa", budgetType: "Budget", pricePerNight: 1200, rating: 4 }
                ]
            },
            { 
                name: "Andaman", state: "Andaman & Nicobar", description: "Pristine white sand beaches.",
                places: [
                    { name: "Radhanagar Beach", type: "Beach", description: "Best beach in Asia." },
                    { name: "Cellular Jail", type: "History", description: "Historic 'Kala Pani' memorial." },
                    { name: "Havelock Island", type: "Nature", description: "Famous for coral reefs." },
                    { name: "Elephant Beach", type: "Sports", description: "Snorkeling and boat rides." },
                    { name: "Ross Island", type: "History", description: "British colonial ruins." },
                    { name: "Baratang Island", type: "Nature", description: "Limestone caves and mangroves." },
                    { name: "Chidiya Tapu", type: "Nature", description: "Birdwatching and sunset point." },
                    { name: "North Bay Island", type: "Sports", description: "Sea walking and scuba." },
                    { name: "Mount Harriet", type: "Nature", description: "National park with great views." },
                    { name: "Neil Island", type: "Nature", description: "Calm vibes and coral bridges." }
                ],
                hotels: [
                    { name: "Barefoot at Havelock", budgetType: "Luxury", pricePerNight: 22000, rating: 5 },
                    { name: "SeaShell Port Blair", budgetType: "Mid-Range", pricePerNight: 8500, rating: 4 },
                    { name: "Blue Bird Residency", budgetType: "Budget", pricePerNight: 2500, rating: 3 }
                ]
            },
            { 
                name: "Manali", state: "Himachal Pradesh", description: "Snow-covered mountains and adventure.",
                places: [
                    { name: "Solang Valley", type: "Adventure", description: "Skiing and paragliding." },
                    { name: "Rohtang Pass", type: "Nature", description: "Snow pass open in summer." },
                    { name: "Hadimba Devi Temple", type: "Culture", description: "Wooden temple in the forest." },
                    { name: "Old Manali", type: "Culture", description: "Hippie vibes and riverside cafes." },
                    { name: "Jogini Waterfalls", type: "Nature", description: "Scenic trek and falls." },
                    { name: "Vashisht Hot Springs", type: "Wellness", description: "Natural therapeutic hot water." },
                    { name: "Beas River", type: "Adventure", description: "River rafting destination." },
                    { name: "Mall Road", type: "Shopping", description: "Main local market street." },
                    { name: "Tibetan Monastery", type: "Culture", description: "Peaceful Buddhist retreat." },
                    { name: "Gulaba", type: "Nature", description: "Photography and snow fun." }
                ],
                hotels: [
                    { name: "The Himalayan", budgetType: "Luxury", pricePerNight: 14000, rating: 5 },
                    { name: "Span Resort & Spa", budgetType: "Luxury", pricePerNight: 12500, rating: 5 },
                    { name: "Hotel Apple Paradise", budgetType: "Budget", pricePerNight: 3500, rating: 4 }
                ]
            },
            { 
                name: "Jaipur", state: "Rajasthan", description: "The Pink City of royalty.",
                places: [
                    { name: "Amer Fort", type: "History", description: "Hilltop fort with elephant rides." },
                    { name: "Hawa Mahal", type: "History", description: "Palace of winds with 953 windows." },
                    { name: "City Palace", type: "History", description: "Royal residence and museum." },
                    { name: "Jantar Mantar", type: "Science", description: "UNESCO astronomical observatory." },
                    { name: "Nahargarh Fort", type: "Viewpoint", description: "Sunset views over the city." },
                    { name: "Jaigarh Fort", type: "History", description: "Home of the world's largest cannon." },
                    { name: "Albert Hall Museum", type: "History", description: "State museum with Indo-Saracenic art." },
                    { name: "Chokhi Dhani", type: "Culture", description: "Rajasthani village experience." },
                    { name: "Galta Ji", type: "Culture", description: "Monkey temple and holy springs." },
                    { name: "Bapu Bazaar", type: "Shopping", description: "Textiles and traditional crafts." }
                ],
                hotels: [
                    { name: "Rambagh Palace", budgetType: "Luxury", pricePerNight: 45000, rating: 5 },
                    { name: "ITC Rajputana", budgetType: "Luxury", pricePerNight: 11000, rating: 5 },
                    { name: "Pearl Palace Heritage", budgetType: "Budget", pricePerNight: 2800, rating: 4 }
                ]
            },
            { 
                name: "Shimla", state: "Himachal Pradesh", description: "Colonial charm and pine forests.",
                places: [
                    { name: "The Ridge", type: "Leisure", description: "Open space for cultural activities." },
                    { name: "Mall Road", type: "Shopping", description: "Prime shopping and dining area." },
                    { name: "Jakhoo Hill", type: "Nature", description: "Highest point with Hanuman statue." },
                    { name: "Kufri", type: "Adventure", description: "Skiing and hiking spot." },
                    { name: "Christ Church", type: "History", description: "Neo-Gothic architectural icon." },
                    { name: "Viceregal Lodge", type: "History", description: "Historic British era residence." },
                    { name: "Summer Hill", type: "Nature", description: "Peaceful greenery on city outskirts." },
                    { name: "Tara Devi Temple", type: "Culture", description: "Hilltop temple with scenic views." },
                    { name: "Annandale", type: "Leisure", description: "Old racecourse and cricket ground." },
                    { name: "Green Valley", type: "Nature", description: "Stunning forest mountain views." }
                ],
                hotels: [
                    { name: "Wildflower Hall", budgetType: "Luxury", pricePerNight: 32000, rating: 5 },
                    { name: "Oberoi Cecil", budgetType: "Luxury", pricePerNight: 16000, rating: 5 },
                    { name: "Hotel Willow Banks", budgetType: "Mid-Range", pricePerNight: 6500, rating: 4 }
                ]
            },
            { 
                name: "Munnar", state: "Kerala", description: "Endless rolling tea gardens.",
                places: [
                    { name: "Eravikulam National Park", type: "Nature", description: "Home to Nilgiri Tahr." },
                    { name: "Mattupetty Dam", type: "Leisure", description: "Boating and panoramic lake views." },
                    { name: "Tea Museum", type: "Culture", description: "Learn the history of tea making." },
                    { name: "Anamudi Peak", type: "Adventure", description: "Highest peak in South India." },
                    { name: "Echo Point", type: "Nature", description: "Natural echo phenomena near lake." },
                    { name: "Kundala Lake", type: "Leisure", description: "Beautiful lake with pedal boats." },
                    { name: "Attukad Waterfalls", type: "Nature", description: "Scenic falls amidst jungle." },
                    { name: "Top Station", type: "Viewpoint", description: "Highest point on Munnar-Kodaikanal road." },
                    { name: "Marayoor Sandalwood", type: "Nature", description: "Natural sandalwood forest." },
                    { name: "Rose Garden", type: "Nature", description: "Variety of exotic flowers and spices." }
                ],
                hotels: [
                    { name: "The Panoramic Getaway", budgetType: "Luxury", pricePerNight: 12000, rating: 5 },
                    { name: "Blanket Hotel & Spa", budgetType: "Luxury", pricePerNight: 10500, rating: 5 },
                    { name: "Tea County Munnar", budgetType: "Mid-Range", pricePerNight: 6000, rating: 4 }
                ]
            },
            { 
                name: "Darjeeling", state: "West Bengal", description: "Queen of the Hills.",
                places: [
                    { name: "Tiger Hill", type: "Viewpoint", description: "Sunrise view of Kanchenjunga." },
                    { name: "Batasia Loop", type: "History", description: "Toy train spiral and memorial." },
                    { name: "Peace Pagoda", type: "Culture", description: "Buddhist stupa with scenic views." },
                    { name: "Rock Garden", type: "Nature", description: "Terraced gardens and waterfalls." },
                    { name: "Happy Valley Tea Estate", type: "Culture", description: "Iconic Darjeeling tea tour." },
                    { name: "Ghoom Monastery", type: "Culture", description: "Ancient Tibetan Buddhist monastery." },
                    { name: "Padmaja Naidu Zoo", type: "Nature", description: "Rare Himalayan animals and pandas." },
                    { name: "Observatory Hill", type: "Leisure", description: "Panoramic views and temples." },
                    { name: "Nightingale Park", type: "Leisure", description: "Public park with cultural shows." },
                    { name: "Himalayan Institute", type: "Adventure", description: "Museum for mountaineering history." }
                ],
                hotels: [
                    { name: "Glenburn Tea Estate", budgetType: "Luxury", pricePerNight: 35000, rating: 5 },
                    { name: "Mayfair Darjeeling", budgetType: "Luxury", pricePerNight: 12000, rating: 5 },
                    { name: "Windamere Hotel", budgetType: "Mid-Range", pricePerNight: 9000, rating: 4 }
                ]
            },
            { 
                name: "Ladakh", state: "Leh", description: "The land of high passes.",
                places: [
                    { name: "Pangong Lake", type: "Nature", description: "High altitude salt water lake." },
                    { name: "Nubra Valley", type: "Adventure", description: "Cold desert and double-humped camels." },
                    { name: "Khardung La", type: "Adventure", description: "One of the highest motorable roads." },
                    { name: "Magnetic Hill", type: "Nature", description: "Optical illusion of gravity." },
                    { name: "Shanti Stupa", type: "Culture", description: "Buddhist monument for world peace." },
                    { name: "Leh Palace", type: "History", description: "9-story royal palace ruins." },
                    { name: "Hemis Monastery", type: "Culture", description: "Largest and wealthiest monastery." },
                    { name: "Tso Moriri Lake", type: "Nature", description: "Remote and stunning mountain lake." },
                    { name: "Zanskar Valley", type: "Adventure", description: "Trekking and white water rafting." },
                    { name: "Sangam Point", type: "Nature", description: "Confluence of Indus and Zanskar." }
                ],
                hotels: [
                    { name: "The Grand Dragon Ladakh", budgetType: "Luxury", pricePerNight: 14500, rating: 5 },
                    { name: "The Zen Ladakh", budgetType: "Mid-Range", pricePerNight: 7500, rating: 4 },
                    { name: "Gomang Boutique Hotel", budgetType: "Mid-Range", pricePerNight: 6000, rating: 4 }
                ]
            },
            { 
                name: "Udaipur", state: "Rajasthan", description: "Venice of the East.",
                places: [
                    { name: "City Palace", type: "History", description: "Massive royal palace complex." },
                    { name: "Lake Pichola", type: "Leisure", description: "Famous for luxury boat rides." },
                    { name: "Jag Mandir", type: "History", description: "Island palace in Lake Pichola." },
                    { name: "Saheliyon-ki-Bari", type: "Leisure", description: "Garden with fountains and marble." },
                    { name: "Fateh Sagar Lake", type: "Leisure", description: "Artificial lake with Nehru Park." },
                    { name: "Bagore Ki Haveli", type: "Culture", description: "Evening traditional folk dance." },
                    { name: "Sajjangarh Palace", type: "Viewpoint", description: "Monsoon palace overlooking lakes." },
                    { name: "Jagdish Temple", type: "Culture", description: "Large Hindu temple in the city." },
                    { name: "Shilpgram", type: "Culture", description: "Rural arts and crafts complex." },
                    { name: "Vintage Car Museum", type: "History", description: "Collection of royal vintage cars." }
                ],
                hotels: [
                    { name: "The Oberoi Udaivilas", budgetType: "Luxury", pricePerNight: 55000, rating: 5 },
                    { name: "Taj Lake Palace", budgetType: "Luxury", pricePerNight: 60000, rating: 5 },
                    { name: "Trident Udaipur", budgetType: "Mid-Range", pricePerNight: 12000, rating: 4 }
                ]
            },
            { 
                name: "Agra", state: "Uttar Pradesh", description: "Home of the Taj Mahal.",
                places: [
                    { name: "Taj Mahal", type: "History", description: "Iconic white marble mausoleum." },
                    { name: "Agra Fort", type: "History", description: "Mughal era red sandstone fort." },
                    { name: "Mehtab Bagh", type: "Nature", description: "Garden view of the Taj." },
                    { name: "Fatehpur Sikri", type: "History", description: "Ghost city and ancient capital." },
                    { name: "Itmad-ud-Daula", type: "History", description: "Known as 'Baby Taj'." },
                    { name: "Akbar's Tomb", type: "History", description: "Massive tomb in Sikandra." },
                    { name: "Jama Masjid Agra", type: "Culture", description: "Historic mosque by Shah Jahan." },
                    { name: "Kinari Bazaar", type: "Shopping", description: "Bustling local bridal market." },
                    { name: "Chini Ka Rauza", type: "History", description: "Persian style glazed tile tomb." },
                    { name: "Anguri Bagh", type: "Nature", description: "Mughal gardens in the fort." }
                ],
                hotels: [
                    { name: "The Oberoi Amarvilas", budgetType: "Luxury", pricePerNight: 40000, rating: 5 },
                    { name: "ITC Mughal", budgetType: "Luxury", pricePerNight: 9500, rating: 5 },
                    { name: "Hotel Crystal Sarovar", budgetType: "Mid-Range", pricePerNight: 4500, rating: 4 }
                ]
            },
            { 
                name: "Varanasi", state: "Uttar Pradesh", description: "The spiritual heart of India.",
                places: [
                    { name: "Dashashwamedh Ghat", type: "Culture", description: "Famous for the evening Aarti." },
                    { name: "Kashi Vishwanath Temple", type: "Culture", description: "One of the 12 Jyotirlingas." },
                    { name: "Assi Ghat", type: "Culture", description: "Quiet ghat popular with pilgrims." },
                    { name: "Sarnath", type: "History", description: "Where Buddha first taught." },
                    { name: "Manikarnika Ghat", type: "Culture", description: "Major Hindu cremation ghat." },
                    { name: "Banaras Hindu University", type: "Leisure", description: "Large campus and museum." },
                    { name: "Ramnagar Fort", type: "History", description: "Museum and fort on Ganga." },
                    { name: "Bharat Mata Temple", type: "Culture", description: "Unique map of India temple." },
                    { name: "Alamgir Mosque", type: "History", description: "17th-century Mughal architecture." },
                    { name: "Sankat Mochan Temple", type: "Culture", description: "Famous Hanuman temple." }
                ],
                hotels: [
                    { name: "Taj Ganges Varanasi", budgetType: "Luxury", pricePerNight: 15000, rating: 5 },
                    { name: "BrijRama Palace", budgetType: "Luxury", pricePerNight: 28000, rating: 5 },
                    { name: "Radisson Hotel Varanasi", budgetType: "Mid-Range", pricePerNight: 8000, rating: 4 }
                ]
            },
            { 
                name: "Hampi", state: "Karnataka", description: "Ruins of the Vijayanagara Empire.",
                places: [
                    { name: "Virupaksha Temple", type: "Culture", description: "Operating 7th-century temple." },
                    { name: "Vittala Temple", type: "History", description: "Home of the Stone Chariot." },
                    { name: "Lotus Mahal", type: "History", description: "Royal zenana architecture." },
                    { name: "Elephant Stables", type: "History", description: "Enormous elephant shelters." },
                    { name: "Matanga Hill", type: "Adventure", description: "Trek for the best city view." },
                    { name: "Hemakuta Hill", type: "History", description: "Dotted with ancient shrines." },
                    { name: "Queen's Bath", type: "History", description: "Colossal royal bathhouse." },
                    { name: "Hazara Rama Temple", type: "History", description: "Intricate Ramayana carvings." },
                    { name: "Tungabhadra River", type: "Nature", description: "River for coracle boat rides." },
                    { name: "Monolith Bull", type: "History", description: "Huge carved granite Nandi." }
                ],
                hotels: [
                    { name: "Evolve Back Hampi", budgetType: "Luxury", pricePerNight: 35000, rating: 5 },
                    { name: "Hampi’s Boulders", budgetType: "Mid-Range", pricePerNight: 9000, rating: 4 },
                    { name: "Heritage Resort Hampi", budgetType: "Mid-Range", pricePerNight: 7500, rating: 4 }
                ]
            },
            { 
                name: "Rishikesh", state: "Uttarakhand", description: "Yoga, Ganges, and adventure.",
                places: [
                    { name: "Laxman Jhula", type: "History", description: "Iconic suspension bridge." },
                    { name: "Triveni Ghat", type: "Culture", description: "Evening Ganga Aarti ceremony." },
                    { name: "Parmarth Niketan", type: "Culture", description: "World-famous yoga ashram." },
                    { name: "Beatles Ashram", type: "History", description: "Where the Beatles wrote songs." },
                    { name: "Neelkanth Mahadev", type: "Culture", description: "Temple dedicated to Lord Shiva." },
                    { name: "Shivpuri", type: "Adventure", description: "Rafting and camping center." },
                    { name: "Neer Garh Waterfall", type: "Nature", description: "Hidden jungle waterfall." },
                    { name: "Ram Jhula", type: "History", description: "Pedestrian bridge over Ganga." },
                    { name: "Jumpin Heights", type: "Adventure", description: "India's highest bungee platform." },
                    { name: "Vashishta Gufa", type: "Wellness", description: "Ancient meditation cave." }
                ],
                hotels: [
                    { name: "Ananda in the Himalayas", budgetType: "Luxury", pricePerNight: 45000, rating: 5 },
                    { name: "Taj Rishikesh Resort", budgetType: "Luxury", pricePerNight: 28000, rating: 5 },
                    { name: "Aloha On The Ganges", budgetType: "Mid-Range", pricePerNight: 8500, rating: 4 }
                ]
            },
            { 
                name: "Coorg", state: "Karnataka", description: "The Scotland of India.",
                places: [
                    { name: "Abbey Falls", type: "Nature", description: "Waterfall near coffee estates." },
                    { name: "Golden Temple (Namdroling)", type: "Culture", description: "Tibetan Buddhist monastery." },
                    { name: "Raja's Seat", type: "Leisure", description: "Garden with panoramic hill views." },
                    { name: "Dubare Elephant Camp", type: "Nature", description: "Elephant interaction center." },
                    { name: "Tala Kaveri", type: "Culture", description: "Birthplace of Kaveri river." },
                    { name: "Mandalpatti", type: "Adventure", description: "4x4 jeep safari viewpoint." },
                    { name: "Cauvery Nisargadhama", type: "Nature", description: "Island and ecological park." },
                    { name: "Brahmagiri Hills", type: "Adventure", description: "Famous trekking destination." },
                    { name: "Madikeri Fort", type: "History", description: "Historic 17th-century palace." },
                    { name: "Iruppu Falls", type: "Nature", description: "Sacred waterfall in forest." }
                ],
                hotels: [
                    { name: "The Tamara Coorg", budgetType: "Luxury", pricePerNight: 22000, rating: 5 },
                    { name: "Taj Madikeri Resort", budgetType: "Luxury", pricePerNight: 25000, rating: 5 },
                    { name: "Club Mahindra Coorg", budgetType: "Mid-Range", pricePerNight: 9500, rating: 4 }
                ]
            },
            { 
                name: "Gangtok", state: "Sikkim", description: "Buddhist culture and mountain air.",
                places: [
                    { name: "Tsomgo Lake", type: "Nature", description: "Sacred glacial mountain lake." },
                    { name: "MG Marg", type: "Shopping", description: "Eco-friendly pedestrian street." },
                    { name: "Rumtek Monastery", type: "Culture", description: "Important Tibetan Buddhist seat." },
                    { name: "Nathu La Pass", type: "Adventure", description: "Indo-China border trading post." },
                    { name: "Hanuman Tok", type: "Culture", description: "Temple with Kanchenjunga views." },
                    { name: "Namgyal Institute", type: "History", description: "Tibetan language and art center." },
                    { name: "Banjhakri Falls", type: "Nature", description: "Park and waterfall for shamans." },
                    { name: "Ganesh Tok", type: "Viewpoint", description: "Highest panoramic city point." },
                    { name: "Do Drul Chorten", type: "Culture", description: "Stupa with 108 prayer wheels." },
                    { name: "Ranka Monastery", type: "Culture", description: "Beautiful contemporary monastery." }
                ],
                hotels: [
                    { name: "Mayfair Spa Resort", budgetType: "Luxury", pricePerNight: 16000, rating: 5 },
                    { name: "The Elgin Nor-Khill", budgetType: "Luxury", pricePerNight: 11000, rating: 5 },
                    { name: "Sikkim Continental", budgetType: "Budget", pricePerNight: 3500, rating: 3 }
                ]
            },
            { 
                name: "Delhi", state: "NCR", description: "The bustling historic capital.",
                places: [
                    { name: "Red Fort", type: "History", description: "Mughal era sandstone fort." },
                    { name: "India Gate", type: "History", description: "War memorial on Rajpath." },
                    { name: "Qutub Minar", type: "History", description: "Tallest brick minaret in world." },
                    { name: "Lotus Temple", type: "Culture", description: "Baháʼí House of Worship." },
                    { name: "Akshardham Temple", type: "Culture", description: "Grand spiritual-cultural campus." },
                    { name: "Humayun's Tomb", type: "History", description: "Early Mughal architecture." },
                    { name: "Jama Masjid", type: "Culture", description: "One of India's largest mosques." },
                    { name: "Chandni Chowk", type: "Shopping", description: "Famous street food and market." },
                    { name: "Raj Ghat", type: "History", description: "Memorial to Mahatma Gandhi." },
                    { name: "National Museum", type: "History", description: "Pre-historic to modern art." }
                ],
                hotels: [
                    { name: "The Taj Mahal Hotel", budgetType: "Luxury", pricePerNight: 22000, rating: 5 },
                    { name: "The Lodhi", budgetType: "Luxury", pricePerNight: 28000, rating: 5 },
                    { name: "Radisson Blu New Delhi", budgetType: "Mid-Range", pricePerNight: 7500, rating: 4 }
                ]
            },
            { 
                name: "Mumbai", state: "Maharashtra", description: "The financial hub and dream city.",
                places: [
                    { name: "Gateway of India", type: "History", description: "Colonial-era arch monument." },
                    { name: "Marine Drive", type: "Leisure", description: "The Queen's Necklace shore." },
                    { name: "Elephanta Caves", type: "History", description: "Ancient island cave temples." },
                    { name: "Colaba Causeway", type: "Shopping", description: "Bustling street shopping hub." },
                    { name: "Juhu Beach", type: "Leisure", description: "Most popular beach in Mumbai." },
                    { name: "Siddhivinayak Temple", type: "Culture", description: "Prominent Ganesha temple." },
                    { name: "Haji Ali Dargah", type: "Culture", description: "Mosque in the middle of sea." },
                    { name: "Bandra-Worli Sealink", type: "Leisure", description: "Modern architectural marvel." },
                    { name: "Prince of Wales Museum", type: "History", description: "Art and history museum." },
                    { name: "Chhatrapati Shivaji Terminus", type: "History", description: "UNESCO Gothic train station." }
                ],
                hotels: [
                    { name: "The Taj Mahal Palace", budgetType: "Luxury", pricePerNight: 35000, rating: 5 },
                    { name: "Trident Nariman Point", budgetType: "Luxury", pricePerNight: 16000, rating: 5 },
                    { name: "Hotel Sahara Star", budgetType: "Mid-Range", pricePerNight: 9000, rating: 4 }
                ]
            },
            { 
                name: "Bangalore", state: "Karnataka", description: "The garden and tech city.",
                places: [
                    { name: "Lalbagh Botanical Garden", type: "Nature", description: "Glass house and flower shows." },
                    { name: "Cubbon Park", type: "Nature", description: "Lush green lungs of the city." },
                    { name: "Bangalore Palace", type: "History", description: "Windsor Castle inspired architecture." },
                    { name: "Vidhana Soudha", type: "History", description: "Seat of the state legislature." },
                    { name: "Bannerghatta National Park", type: "Nature", description: "Biological park and safari." },
                    { name: "Nandi Hills", type: "Adventure", description: "Nearby sunrise trekking spot." },
                    { name: "Wonderla Amusement Park", type: "Fun", description: "Major thrill park outside city." },
                    { name: "MG Road & Brigade Road", type: "Shopping", description: "Shopping and nightlife district." },
                    { name: "ISKCON Temple", type: "Culture", description: "Modern grand spiritual center." },
                    { name: "Commercial Street", type: "Shopping", description: "Famous budget shopping hub." }
                ],
                hotels: [
                    { name: "The Leela Palace", budgetType: "Luxury", pricePerNight: 22000, rating: 5 },
                    { name: "ITC Gardenia", budgetType: "Luxury", pricePerNight: 18000, rating: 5 },
                    { name: "Holiday Inn Express", budgetType: "Mid-Range", pricePerNight: 5500, rating: 4 }
                ]
            },
            { 
                name: "Pondicherry", state: "Tamil Nadu", description: "A French touch to India.",
                places: [
                    { name: "Rock Beach", type: "Leisure", description: "Main promenade and Gandhi statue." },
                    { name: "Auroville", type: "Wellness", description: "Experimental town for unity." },
                    { name: "Matrimandir", type: "Culture", description: "Golden dome for meditation." },
                    { name: "French Quarter (White Town)", type: "History", description: "Charming yellow buildings and cafes." },
                    { name: "Paradise Beach", type: "Beach", description: "Isolated beach accessible by boat." },
                    { name: "Aurobindo Ashram", type: "Wellness", description: "Spiritual community founded in 1926." },
                    { name: "Basilica of the Sacred Heart", type: "Culture", description: "Gothic style cathedral." },
                    { name: "Arulmigu Manakula Vinayagar", type: "Culture", description: "Ancient temple with an elephant." },
                    { name: "Chunnambar Boat House", type: "Adventure", description: "Gateway to the backwaters." },
                    { name: "Pondicherry Museum", type: "History", description: "Artifacts from Chola to French era." }
                ],
                hotels: [
                    { name: "Radisson Resort", budgetType: "Luxury", pricePerNight: 12000, rating: 5 },
                    { name: "Palais de Mahe", budgetType: "Luxury", pricePerNight: 15500, rating: 5 },
                    { name: "The Promenade", budgetType: "Mid-Range", pricePerNight: 7500, rating: 4 }
                ]
            }
        ];

        await Destination.insertMany(myData);
        console.log("🚀 DATABASE IS 100% COMPLETE: All 19 destinations with PRICES are now in Compass!");
    } catch (err) {
        console.log("❌ Sync Error:", err.message);
    }
}

app.get('/api/destinations', async (req, res) => {
    const data = await Destination.find();
    res.json(data);
});

// Create a new destination
app.post('/api/destinations', async (req, res) => {
    try {
        const destination = new Destination(req.body);
        await destination.save();
        res.status(201).json(destination);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Update a destination by ID
app.put('/api/destinations/:id', async (req, res) => {
    try {
        const updated = await Destination.findByIdAndUpdate(req.params.id, req.body, { new: true });
        if (!updated) return res.status(404).json({ error: 'Destination not found' });
        res.json(updated);
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});

// Delete a destination by ID
app.delete('/api/destinations/:id', async (req, res) => {
    try {
        const deleted = await Destination.findByIdAndDelete(req.params.id);
        if (!deleted) return res.status(404).json({ error: 'Destination not found' });
        res.json({ message: 'Destination deleted' });
    } catch (err) {
        res.status(400).json({ error: err.message });
    }
});