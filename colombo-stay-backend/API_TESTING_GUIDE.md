// API Testing Guide for Colombo Stay Backend
// Test each endpoint using Postman, curl, or browser

// ========================================
// 1. GET ALL BOARDINGS
// ========================================
GET http://localhost:5000/api/boardings
// Response: { "success": true, "count": 1, "data": [...] }

// 2. GET ALL WITH FILTERS
// ========================================
GET http://localhost:5000/api/boardings?location=Borella&type=Gents
GET http://localhost:5000/api/boardings?minPrice=10000&maxPrice=15000
GET http://localhost:5000/api/boardings?location=Colombo&type=Ladies

// ========================================
// 3. GET SINGLE BOARDING BY ID
// ========================================
// First, get a valid ID from GET /api/boardings
// Then replace the ID below with actual MongoDB ObjectId
GET http://localhost:5000/api/boardings/6a0836f617da6666ca7debc2

// Response should be:
// {
//   "success": true,
//   "data": { ... boarding object ... }
// }

// ========================================
// 4. CREATE NEW BOARDING (POST)
// ========================================
POST http://localhost:5000/api/boardings
Content-Type: application/json

{
  "title": "Student Friendly Boarding",
  "location": "Colombo 03, Colombo Fort",
  "price": 14000,
  "type": "Both",
  "amenities": ["wifi", "ac", "meals"],
  "phone": "071-1234567",
  "description": "Clean and spacious rooms with modern facilities. Close to universities.",
  "image": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?w=400"
}

// Response: { "success": true, "message": "Boarding created successfully", "data": { ... } }

// ========================================
// 5. UPDATE BOARDING (PUT)
// ========================================
// Replace ID with actual MongoDB ObjectId
PUT http://localhost:5000/api/boardings/6a0836f617da6666ca7debc2
Content-Type: application/json

{
  "price": 16000,
  "amenities": ["wifi", "ac", "meals", "parking"]
}

// Response: { "success": true, "message": "Boarding updated successfully", "data": { ... } }

// ========================================
// 6. DELETE BOARDING (DELETE)
// ========================================
// Replace ID with actual MongoDB ObjectId
DELETE http://localhost:5000/api/boardings/6a0836f617da6666ca7debc2

// Response: { "success": true, "message": "Boarding deleted successfully", "data": { ... } }

// ========================================
// QUICK TEST CHECKLIST
// ========================================

✅ Test 1: GET all boardings
   URL: http://localhost:5000/api/boardings
   Expected: Returns array of boardings with count

✅ Test 2: Search with filters
   URL: http://localhost:5000/api/boardings?location=Borella&type=Gents
   Expected: Returns only Gents boarding in Borella

✅ Test 3: Price range filter
   URL: http://localhost:5000/api/boardings?minPrice=10000&maxPrice=15000
   Expected: Returns boardings in price range

✅ Test 4: Get single boarding (copy ID from test 1)
   URL: http://localhost:5000/api/boardings/{REPLACE_WITH_ID}
   Expected: Returns single boarding object

✅ Test 5: Create new boarding
   Method: POST
   URL: http://localhost:5000/api/boardings
   Body: { title, location, price, type, amenities, phone, description, image }
   Expected: Returns created boarding with MongoDB ID

✅ Test 6: Update boarding
   Method: PUT
   URL: http://localhost:5000/api/boardings/{REPLACE_WITH_ID}
   Body: { price: 17000 }
   Expected: Returns updated boarding

✅ Test 7: Delete boarding
   Method: DELETE
   URL: http://localhost:5000/api/boardings/{REPLACE_WITH_ID}
   Expected: { "success": true, "message": "Boarding deleted successfully" }

// ========================================
// HOW TO GET MONGODB ID
// ========================================
// 1. Do: GET http://localhost:5000/api/boardings
// 2. Copy the "_id" value from response, e.g., "6a0836f617da6666ca7debc2"
// 3. Replace :id or {REPLACE_WITH_ID} with that value in tests 4, 6, 7

// ========================================
// TESTING WITH CURL (Terminal)
// ========================================

# Get all boardings
curl http://localhost:5000/api/boardings

# Get with filters
curl "http://localhost:5000/api/boardings?location=Borella&type=Gents"

# Get single (replace ID)
curl http://localhost:5000/api/boardings/6a0836f617da6666ca7debc2

# Create new
curl -X POST http://localhost:5000/api/boardings \
  -H "Content-Type: application/json" \
  -d '{"title":"Test","location":"Colombo","price":12000,"type":"Gents","amenities":["wifi"],"phone":"071-123","description":"Test","image":"http://..."}'

# Update (replace ID)
curl -X PUT http://localhost:5000/api/boardings/6a0836f617da6666ca7debc2 \
  -H "Content-Type: application/json" \
  -d '{"price":16000}'

# Delete (replace ID)
curl -X DELETE http://localhost:5000/api/boardings/6a0836f617da6666ca7debc2
