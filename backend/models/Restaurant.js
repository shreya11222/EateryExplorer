const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema({
  user: String,
  text: String,
  rating: Number,
});

const MenuItemSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  image: String,
});

const RestaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  cuisine: String,
  location: String,
  image: String,
  rating: Number,
  menu: [MenuItemSchema],
  reviews: [ReviewSchema],
  gallery: [String],
});

module.exports = mongoose.model('Restaurant', RestaurantSchema);
