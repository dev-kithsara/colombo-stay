require('dotenv').config();
const mongoose = require('mongoose');
const Boarding = require('./models/Boarding');

const sampleBoardings = [
  {
    title: "Cozy Pink Room for Girls",
    location: "Borella, Colombo 08",
    price: 12500,
    type: "Ladies",
    amenities: ["WiFi", "Hot Water", "Security"],
    phone: "071-1234567",
    description: "Beautiful pink themed room perfect for girls. Comfortable bedding, study desk, and 24/7 security. Close to university.",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Modern Hostel Vibes",
    location: "Bambalapitiya, Colombo 04",
    price: 10000,
    type: "Both",
    amenities: ["AC", "WiFi", "Meals", "Security Cameras"],
    phone: "076-9876543",
    description: "Trendy co-ed hostel with common areas, game room, and friendly atmosphere. Perfect for meeting people.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Cheerful Student Quarters",
    location: "Nugegoda",
    price: 9500,
    type: "Gents",
    amenities: ["WiFi", "Parking", "Study Room"],
    phone: "077-4441122",
    description: "Bright and cheerful rooms designed for students. Shared study area, common kitchen, and parking facility.",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Luxury Ladies Palace",
    location: "Colombo 07",
    price: 18500,
    type: "Ladies",
    amenities: ["AC", "Meals", "Hot Water", "TV", "WiFi", "Security"],
    phone: "071-5555123",
    description: "Premium boarding for working ladies. Spacious rooms, home-cooked meals included, and round-the-clock security.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Budget Friendly Workers Haven",
    location: "Maradana, Colombo 10",
    price: 8000,
    type: "Gents",
    amenities: ["Fan", "WiFi", "Common Kitchen"],
    phone: "070-5555123",
    description: "Affordable and comfortable stay for working professionals. Located near Maradana station for easy commute.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Sunny Valley Boarding",
    location: "Dehiwala",
    price: 13000,
    type: "Both",
    amenities: ["WiFi", "Study Area", "Security"],
    phone: "078-2227766",
    description: "Bright and airy rooms with garden view. Perfect for students and young professionals. Peaceful area.",
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Beachside Paradise",
    location: "Wellawatte, Colombo 06",
    price: 16000,
    type: "Both",
    amenities: ["Sea View", "AC", "WiFi", "Balcony"],
    phone: "071-8884455",
    description: "Amazing sea view from the balcony. Close to the beach, perfect for morning walks. Modern amenities.",
    image: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Executive Business Rooms",
    location: "Rajagiriya",
    price: 19000,
    type: "Gents",
    amenities: ["AC", "Meals", "Hot Water", "TV", "WiFi", "Parking"],
    phone: "072-3339988",
    description: "Professional accommodation near Parliament Road. All utilities included. Perfect for business travelers.",
    image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Garden House with Greenery",
    location: "Colombo 03",
    price: 11500,
    type: "Both",
    amenities: ["WiFi", "Garden", "Parking", "Hot Water"],
    phone: "076-5555789",
    description: "Spacious rooms with garden surroundings. Fresh air, peaceful environment. Great for nature lovers.",
    image: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Cozy Family Boarding",
    location: "Colombo 05",
    price: 15000,
    type: "Both",
    amenities: ["AC", "WiFi", "Meals", "Security", "Hot Water"],
    phone: "077-8889999",
    description: "Homely atmosphere with caring management. Perfect for families and couples. All modern facilities included.",
    image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Fort View Shared Home",
    location: "Galle Fort, Galle",
    price: 14500,
    type: "Both",
    amenities: ["WiFi", "Hot Water", "Balcony", "Security"],
    phone: "076-3184521",
    description: "A character-filled stay close to Galle Fort, cafes, the lighthouse and the southern bus routes.",
    image: "https://images.unsplash.com/photo-1564078516393-cf04bd966897?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Kandy Lake Student Rooms",
    location: "Kandy City Centre, Kandy",
    price: 10500,
    type: "Gents",
    amenities: ["WiFi", "Study Room", "Fan", "Common Kitchen"],
    phone: "077-6241830",
    description: "Affordable rooms near Kandy Lake and the city centre, ideal for students and young professionals.",
    image: "https://images.unsplash.com/photo-1598928506311-c55ded91a20c?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Jaffna Town Ladies Stay",
    location: "Jaffna Town, Jaffna",
    price: 9000,
    type: "Ladies",
    amenities: ["WiFi", "Separate Entrance", "Parking", "Security"],
    phone: "071-8462359",
    description: "Quiet and secure rooms close to Jaffna town shops, the bus stand and everyday essentials.",
    image: "https://images.unsplash.com/photo-1560185008-b033106af5c3?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Colombo Fort Commuter Rooms",
    location: "Pettah, Colombo 11",
    price: 8500,
    type: "Gents",
    amenities: ["WiFi", "Near Station", "Fan", "Common Kitchen"],
    phone: "075-2951846",
    description: "Practical rooms for workers with quick access to Pettah Market, Fort Station and city buses.",
    image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Kandy Green Hills Annex",
    location: "Peradeniya, Kandy",
    price: 13500,
    type: "Both",
    amenities: ["Garden", "WiFi", "Hot Water", "Parking"],
    phone: "078-5319462",
    description: "Green and peaceful annex close to Peradeniya, the university and the Kandy-Colombo main road.",
    image: "https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Galle Road Working Ladies Room",
    location: "Dehiwala, Colombo",
    price: 14000,
    type: "Ladies",
    amenities: ["AC", "WiFi", "Hot Water", "Separate Entrance"],
    phone: "072-4186375",
    description: "Well-connected room for working ladies near Galle Road, Dehiwala Junction and the beach.",
    image: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Galle Fort Backpacker Boarding",
    location: "Unawatuna, Galle",
    price: 12000,
    type: "Both",
    amenities: ["WiFi", "Meals", "Garden", "Parking"],
    phone: "070-7623148",
    description: "Friendly coastal boarding option near Unawatuna beach and Galle town for students and remote workers.",
    image: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=85"
  },
  {
    title: "Jaffna Market Budget Rooms",
    location: "Nallur, Jaffna",
    price: 7500,
    type: "Gents",
    amenities: ["Fan", "Parking", "Common Kitchen", "Water Included"],
    phone: "076-2841537",
    description: "Budget-friendly rooms in a convenient Jaffna neighbourhood, close to shops and local transport.",
    image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?auto=format&fit=crop&w=900&q=85"
  }
];

const seedDB = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Clear existing data (optional)
    const operations = sampleBoardings.map((boarding) => ({
      updateOne: {
        filter: { title: boarding.title },
        update: { $set: boarding },
        upsert: true
      }
    }));
    const result = await Boarding.bulkWrite(operations);
    console.log(`Seeded ${sampleBoardings.length} demo listings (${result.upsertedCount} new, existing listings preserved)`);

    // Insert sample data
    console.log(`✅ Successfully inserted ${sampleBoardings.length} boarding houses!`);

    // Disconnect
    await mongoose.disconnect();
    console.log('👋 Disconnected from MongoDB');
    console.log('🎉 Seed completed! Open Atlas to see your data.');

  } catch (error) {
    console.error('❌ Seed failed:', error.message);
    process.exit(1);
  }
};

seedDB();
