require('dotenv').config();
const mongoose = require('mongoose');
const Boarding = require('./models/Boarding');

const sampleBoardings = [
  {
    title: "Modern Studio near University",
    location: "Borella, Colombo 08",
    price: 14000,
    type: "Gents",
    amenities: ["WiFi", "Hot Water", "Security"],
    phone: "071-1234567",
    description: "Clean and quiet room, 5 min walk to General Hospital. Meals available on request.",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400"
  },
  {
    title: "Ladies Luxury Annex",
    location: "Bambalapitiya, Colombo 04",
    price: 18000,
    type: "Ladies",
    amenities: ["AC", "Attached Bathroom", "WiFi", "Security Cameras"],
    phone: "076-9876543",
    description: "Safe and secure boarding for working ladies. Walking distance to Galle Road.",
    image: "https://images.unsplash.com/photo-1631679706909-1844bbd07221?w=400"
  },
  {
    title: "Budget Room for Workers",
    location: "Maradana, Colombo 10",
    price: 8500,
    type: "Gents",
    amenities: ["Near Train Station", "Fan", "Common Kitchen"],
    phone: "070-5555123",
    description: "Affordable option near Maradana station. Perfect for daily commuters.",
    image: "https://images.unsplash.com/photo-1555854817-30e7f83eada6?w=400"
  },
  {
    title: "Cozy Shared Boarding",
    location: "Nugegoda",
    price: 10000,
    type: "Both",
    amenities: ["WiFi", "Parking", "Water 24/7"],
    phone: "077-4441122",
    description: "Well-maintained boarding near Nugegoda flyover. Suitable for couples and individuals.",
    image: "https://images.unsplash.com/photo-1505691938895-1758d7feb511?w=400"
  },
  {
    title: "Executive Single Room",
    location: "Rajagiriya",
    price: 20000,
    type: "Gents",
    amenities: ["AC", "Meals Included", "Hot Water", "TV", "WiFi"],
    phone: "072-3339988",
    description: "Premium boarding near Parliament Road. All utilities included in rent.",
    image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?w=400"
  },
  {
    title: "Student Haven",
    location: "Dehiwala",
    price: 11000,
    type: "Ladies",
    amenities: ["Study Room", "WiFi", "Security"],
    phone: "078-2227766",
    description: "Perfect for university students. Quiet environment ideal for studying.",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?w=400"
  },
  {
    title: "Sea View Boarding",
    location: "Wellawatte, Colombo 06",
    price: 16000,
    type: "Both",
    amenities: ["Sea View", "AC", "WiFi", "Balcony"],
    phone: "071-8884455",
    description: "Beautiful boarding with sea breeze. Walking distance to Wellawatte beach.",
    image: "https://images.unsplash.com/photo-1561501900-3701fa6a0864?w=400"
  },
  {
    title: "Uptown Private Room",
    location: "Colombo 07",
    price: 22000,
    type: "Ladies",
    amenities: ["AC", "Private Entrance", "Kitchenette", "WiFi"],
    phone: "076-6663344",
    description: "Quiet and safe room in premium area. Close to embassies and hospitals.",
    image: "https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400"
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
