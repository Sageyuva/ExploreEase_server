const userRoutes = require('express').Router();
const {protect} = require('../middleware/authMiddleware');    
const {
  registerUser, loginUser, getUserProfile, getUserBookings,
  getAllFlights, bookFlight,
  getAllHotels,
  getAllHolidays,
  getAllShops,
  getAllGuides,
  getAllCurrency,
  getAllEvents,
  chatbotResponse
} = require('../controllers/UserController');

// User registration
userRoutes.post('/register', registerUser); 
// User login
userRoutes.post('/login', loginUser);
// Get user profile
userRoutes.get('/profile', protect, getUserProfile);
// Get user bookings
userRoutes.get('/bookings', protect, getUserBookings);

// Flights (public routes)
userRoutes.get('/flights', getAllFlights);
userRoutes.post('/flights/book', protect, bookFlight);

// Hotels (public route)
userRoutes.get('/hotels', getAllHotels);

// Holidays (public route)
userRoutes.get('/holidays', getAllHolidays);

// Shops (public route)
userRoutes.get('/shops', getAllShops);

// Guides (public route)
userRoutes.get('/guides', getAllGuides);

// Currency (public route)
userRoutes.get('/currency', getAllCurrency);

// Events (public route)
userRoutes.get('/events', getAllEvents);

// Chatbot (public route)
userRoutes.post('/chatbot', chatbotResponse);

module.exports = userRoutes;