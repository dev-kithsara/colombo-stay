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
    image: "https://images.unsplash.com/photo-1584622180421-ba42d78624b8?w=400"
  },
  {
    title: "Modern Hostel Vibes",
    location: "Bambalapitiya, Colombo 04",
    price: 10000,
    type: "Both",
    amenities: ["AC", "WiFi", "Meals", "Security Cameras"],
    phone: "076-9876543",
    description: "Trendy co-ed hostel with common areas, game room, and friendly atmosphere. Perfect for meeting people.",
    image: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=400"
  },
  {
    title: "Cheerful Student Quarters",
    location: "Nugegoda",
    price: 9500,
    type: "Gents",
    amenities: ["WiFi", "Parking", "Study Room"],
    phone: "077-4441122",
    description: "Bright and cheerful rooms designed for students. Shared study area, common kitchen, and parking facility.",
    image: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=400"
  },
  {
    title: "Luxury Ladies Palace",
    location: "Colombo 07",
    price: 18500,
    type: "Ladies",
    amenities: ["AC", "Meals", "Hot Water", "TV", "WiFi", "Security"],
    phone: "071-5555123",
    description: "Premium boarding for working ladies. Spacious rooms, home-cooked meals included, and round-the-clock security.",
    image: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=400"
  },
  {
    title: "Budget Friendly Workers Haven",
    location: "Maradana, Colombo 10",
    price: 8000,
    type: "Gents",
    amenities: ["Fan", "WiFi", "Common Kitchen"],
    phone: "070-5555123",
    description: "Affordable and comfortable stay for working professionals. Located near Maradana station for easy commute.",
    image: "https://images.unsplash.com/photo-1549738505-8387e7234453?w=400"
  },
  {
    title: "Sunny Valley Boarding",
    location: "Dehiwala",
    price: 13000,
    type: "Both",
    amenities: ["WiFi", "Study Area", "Security"],
    phone: "078-2227766",
    description: "Bright and airy rooms with garden view. Perfect for students and young professionals. Peaceful area.",
    image: "https://images.unsplash.com/photo-1551632786-de41ec297e58?w=400"
  },
  {
    title: "Beachside Paradise",
    location: "Wellawatte, Colombo 06",
    price: 16000,
    type: "Both",
    amenities: ["Sea View", "AC", "WiFi", "Balcony"],
    phone: "071-8884455",
    description: "Amazing sea view from the balcony. Close to the beach, perfect for morning walks. Modern amenities.",
    image: "https://images.unsplash.com/photo-1555897881-da2edd32e96f?w=400"
  },
  {
    title: "Executive Business Rooms",
    location: "Rajagiriya",
    price: 19000,
    type: "Gents",
    amenities: ["AC", "Meals", "Hot Water", "TV", "WiFi", "Parking"],
    phone: "072-3339988",
    description: "Professional accommodation near Parliament Road. All utilities included. Perfect for business travelers.",
    image: "https://images.unsplash.com/photo-1545321503-4f7c71ef8823?w=400"
  },
  {
    title: "Garden House with Greenery",
    location: "Colombo 03",
    price: 11500,
    type: "Both",
    amenities: ["WiFi", "Garden", "Parking", "Hot Water"],
    phone: "076-5555789",
    description: "Spacious rooms with garden surroundings. Fresh air, peaceful environment. Great for nature lovers.",
    image: "https://images.unsplash.com/photo-1616003325521-cc4f5b89b61e?w=400"
  },
  {
    title: "Cozy Family Boarding",
    location: "Colombo 05",
    price: 15000,
    type: "Both",
    amenities: ["AC", "WiFi", "Meals", "Security", "Hot Water"],
    phone: "077-8889999",
    description: "Homely atmosphere with caring management. Perfect for families and couples. All modern facilities included.",
    image: "https://images.unsplash.com/photo-1593642632823-8f785ba67e45?w=400"
  }
];

const seedDB = async () => {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Connected to MongoDB Atlas');

    // Clear existing data (optional)
    await Boarding.deleteMany({});
    console.log('🗑️  Cleared existing boardings');

    // Insert sample data
    await Boarding.insertMany(sampleBoardings);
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
