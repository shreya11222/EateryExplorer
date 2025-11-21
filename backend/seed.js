// seed.js (place in backend/ directory)

require('dotenv').config();
const mongoose = require('mongoose');
const Restaurant = require('./models/Restaurant'); // Make sure this points to the correct Restaurant model file

// *** Connect ONLY to your Atlas database using your environment variable ***
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const samples = [
  {
    name: "Royal Biryani House",
    cuisine: "Indian",
    location: "Downtown",
    rating: 4.7,
    menu: [
      { name: "Hyderabadi Biryani", price: 220 },
      { name: "Butter Chicken", price: 280 },
      { name: "Paneer Tikka", price: 210 },
      { name: "Naan", price: 40 },
      { name: "Gulab Jamun", price: 90 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Pizza Palace",
    cuisine: "Italian",
    location: "City Center",
    rating: 4.5,
    menu: [
      { name: "Margherita Pizza", price: 399 },
      { name: "Pepperoni Pizza", price: 449 },
      { name: "Pasta Alfredo", price: 350 },
      { name: "Bruschetta", price: 120 },
      { name: "Tiramisu", price: 200 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Sushi World",
    cuisine: "Japanese",
    location: "High Street",
    rating: 4.6,
    menu: [
      { name: "Salmon Sushi", price: 499 },
      { name: "California Roll", price: 390 },
      { name: "Tempura", price: 240 },
      { name: "Miso Soup", price: 110 },
      { name: "Green Tea Ice Cream", price: 130 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "The Taco Joint",
    cuisine: "Mexican",
    location: "Uptown",
    rating: 4.3,
    menu: [
      { name: "Chicken Tacos", price: 150 },
      { name: "Beef Burrito", price: 210 },
      { name: "Nachos Supreme", price: 170 },
      { name: "Quesadilla", price: 140 },
      { name: "Churros", price: 90 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Burger Haven",
    cuisine: "American",
    location: "Suburbs",
    rating: 4.8,
    menu: [
      { name: "Cheeseburger", price: 180 },
      { name: "BBQ Burger", price: 200 },
      { name: "Fries", price: 80 },
      { name: "Onion Rings", price: 90 },
      { name: "Milkshake", price: 120 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Wok Express",
    cuisine: "Chinese",
    location: "Central Market",
    rating: 4.2,
    menu: [
      { name: "Kung Pao Chicken", price: 230 },
      { name: "Spring Rolls", price: 110 },
      { name: "Sweet and Sour Pork", price: 210 },
      { name: "Fried Rice", price: 130 },
      { name: "Dim Sum", price: 170 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Le Petit Paris",
    cuisine: "French",
    location: "Old Town",
    rating: 4.5,
    menu: [
      { name: "Croissant", price: 90 },
      { name: "Quiche Lorraine", price: 180 },
      { name: "Ratatouille", price: 150 },
      { name: "Crepes", price: 120 },
      { name: "Chocolate Mousse", price: 140 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Greek Feast",
    cuisine: "Greek",
    location: "Lakeside",
    rating: 4.4,
    menu: [
      { name: "Gyros", price: 210 },
      { name: "Moussaka", price: 190 },
      { name: "Greek Salad", price: 120 },
      { name: "Souvlaki", price: 170 },
      { name: "Baklava", price: 110 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Kebab House",
    cuisine: "Turkish",
    location: "Riverside",
    rating: 4.3,
    menu: [
      { name: "Doner Kebab", price: 160 },
      { name: "Lahmacun", price: 120 },
      { name: "Iskender Kebab", price: 200 },
      { name: "Pide", price: 150 },
      { name: "Turkish Delight", price: 90 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Chopsticks Delight",
    cuisine: "Chinese",
    location: "East District",
    rating: 4.1,
    menu: [
      { name: "Fried Rice", price: 130 },
      { name: "Schezwan Noodles", price: 145 },
      { name: "Manchurian", price: 160 },
      { name: "Hot and Sour Soup", price: 120 },
      { name: "Egg Roll", price: 100 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Spice Route",
    cuisine: "Indian",
    location: "South End",
    rating: 4.6,
    menu: [
      { name: "Chicken Curry", price: 250 },
      { name: "Rogan Josh", price: 270 },
      { name: "Palak Paneer", price: 180 },
      { name: "Tandoori Roti", price: 30 },
      { name: "Ras Malai", price: 110 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Tuscany Table",
    cuisine: "Italian",
    location: "West Plaza",
    rating: 4.9,
    menu: [
      { name: "Pasta Alfredo", price: 350 },
      { name: "Lasagna", price: 370 },
      { name: "Caprese Salad", price: 150 },
      { name: "Focaccia", price: 80 },
      { name: "Gelato", price: 130 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Curry Leaf",
    cuisine: "Indian",
    location: "Green Park",
    rating: 4.7,
    menu: [
      { name: "Masala Dosa", price: 110 },
      { name: "Uttapam", price: 100 },
      { name: "Sambar Vada", price: 90 },
      { name: "Idli", price: 80 },
      { name: "Filter Coffee", price: 60 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Thai Terrace",
    cuisine: "Thai",
    location: "Hilltop",
    rating: 4.5,
    menu: [
      { name: "Pad Thai", price: 290 },
      { name: "Green Curry", price: 250 },
      { name: "Tom Yum Soup", price: 140 },
      { name: "Spring Rolls", price: 110 },
      { name: "Sticky Rice with Mango", price: 160 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Korean Kitchen",
    cuisine: "Korean",
    location: "Market Lane",
    rating: 4.4,
    menu: [
      { name: "Bibimbap", price: 320 },
      { name: "Kimchi", price: 80 },
      { name: "Bulgogi", price: 350 },
      { name: "Japchae", price: 200 },
      { name: "Tteokbokki", price: 220 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Falafel Corner",
    cuisine: "Middle Eastern",
    location: "City Center",
    rating: 4.2,
    menu: [
      { name: "Falafel Plate", price: 180 },
      { name: "Shawarma Wrap", price: 160 },
      { name: "Hummus & Pita", price: 120 },
      { name: "Tabbouleh", price: 100 },
      { name: "Baklava", price: 110 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Burger Works",
    cuisine: "American",
    location: "Tech Park",
    rating: 4.6,
    menu: [
      { name: "Veggie Burger", price: 160 },
      { name: "Classic Burger", price: 170 },
      { name: "Potato Wedges", price: 95 },
      { name: "Coleslaw", price: 70 },
      { name: "Chocolate Sundae", price: 130 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Shanghai Bites",
    cuisine: "Chinese",
    location: "Shopping Mall",
    rating: 4.3,
    menu: [
      { name: "Dim Sum", price: 210 },
      { name: "Lo Mein", price: 180 },
      { name: "Salt & Pepper Tofu", price: 150 },
      { name: "Mango Pudding", price: 110 },
      { name: "Steamed Bun", price: 120 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Saffron Lounge",
    cuisine: "Indian",
    location: "Golf Road",
    rating: 4.8,
    menu: [
      { name: "Paneer Tikka", price: 220 },
      { name: "Dal Makhani", price: 180 },
      { name: "Jalfrezi", price: 200 },
      { name: "Stuffed Kulcha", price: 60 },
      { name: "Kheer", price: 95 },
    ],
    reviews: [],
    gallery: [],
  },
  {
    name: "Bella Napoli",
    cuisine: "Italian",
    location: "Riverwalk",
    rating: 4.7,
    menu: [
      { name: "Napoli Pizza", price: 425 },
      { name: "Pasta Pomodoro", price: 340 },
      { name: "Risotto", price: 380 },
      { name: "Antipasti", price: 180 },
      { name: "Cannoli", price: 160 },
    ],
    reviews: [],
    gallery: [],
  },
  {
  name: "Royal Biryani House",
  cuisine: "Indian",
  location: "Downtown",
  rating: 4.7,
  menu: [
    { name: "Hyderabadi Biryani", price: 220, description: "Classic rice dish" },
    { name: "Paneer Tikka", price: 210, description: "Grilled cottage cheese" }
  ],
  reviews: [],
  gallery: []
},

];


Restaurant.insertMany(samples)
  .then(() => { 
    console.log('20+ restaurants seeded!');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('Seed error:', err);
    mongoose.disconnect();
  });
