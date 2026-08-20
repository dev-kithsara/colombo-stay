const Boarding = require('../models/Boarding');

// 1. GET all boardings (with filtering support)
exports.getAllBoardings = async (req, res) => {
  try {
    const { location, type, minPrice, maxPrice } = req.query;
    const query = req.user ? {} : { status: { $ne: 'hidden' } };

    // Filter by location (case-insensitive regex)
    if (location) {
      query.location = { $regex: location, $options: 'i' };
    }

    // Filter by type (exact match, skip if 'All')
    if (type && type !== 'All') {
      query.type = type;
    }

    // Filter by price range
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    const boardings = await Boarding.find(query).sort({ createdAt: -1 });
    
    res.status(200).json({
      success: true,
      count: boardings.length,
      data: boardings
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching boardings',
      error: error.message
    });
  }
};

// 2. GET boarding by ID
exports.getBoardingById = async (req, res) => {
  try {
    const { id } = req.params;
    const boarding = await Boarding.findById(id);
    
    if (!boarding) {
      return res.status(404).json({
        success: false,
        message: 'Boarding not found'
      });
    }
    
    res.status(200).json({
      success: true,
      data: boarding
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error fetching boarding',
      error: error.message
    });
  }
};

// 3. CREATE new boarding
exports.createBoarding = async (req, res) => {
  try {
    const { title, location, price, type, amenities, phone, description, image, status } = req.body;
    
    // Validation
    if (!title || !location || !price || !type) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields (title, location, price, type)'
      });
    }
    
    const newBoarding = new Boarding({
      title,
      location,
      price,
      type,
      amenities,
      phone,
      description,
      image,
      status: status === 'hidden' ? 'hidden' : 'active'
    });
    
    const savedBoarding = await newBoarding.save();
    
    res.status(201).json({
      success: true,
      message: 'Boarding created successfully',
      data: savedBoarding
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error creating boarding',
      error: error.message
    });
  }
};

// 4. UPDATE boarding
exports.updateBoarding = async (req, res) => {
  try {
    const { id } = req.params;
    const allowedFields = ['title', 'location', 'price', 'type', 'amenities', 'phone', 'description', 'image', 'status'];
    const updateData = Object.fromEntries(
      allowedFields.filter((field) => req.body[field] !== undefined).map((field) => [field, req.body[field]])
    );
    
    const updatedBoarding = await Boarding.findByIdAndUpdate(
      id,
      updateData,
      { new: true, runValidators: true }
    );
    
    if (!updatedBoarding) {
      return res.status(404).json({
        success: false,
        message: 'Boarding not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Boarding updated successfully',
      data: updatedBoarding
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error updating boarding',
      error: error.message
    });
  }
};

// 5. DELETE boarding
exports.deleteBoarding = async (req, res) => {
  try {
    const { id } = req.params;
    
    const deletedBoarding = await Boarding.findByIdAndDelete(id);
    
    if (!deletedBoarding) {
      return res.status(404).json({
        success: false,
        message: 'Boarding not found'
      });
    }
    
    res.status(200).json({
      success: true,
      message: 'Boarding deleted successfully',
      data: deletedBoarding
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Error deleting boarding',
      error: error.message
    });
  }
};
