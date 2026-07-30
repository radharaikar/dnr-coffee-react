const express = require('express');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ============ DATA ============

const menuItems = {
  coffee: [
    { name: 'Black Coffee', price: 30, description: 'Bold and rich pure coffee' },
    { name: 'Bournvita', price: 40, description: 'Chocolate malt drink' },
    { name: 'Boost', price: 40, description: 'Energy boosting malt drink' },
    { name: 'Hot Chocolate', price: 50, description: 'Rich and creamy chocolate' },
    { name: 'Cold Coffee', price: 60, description: 'Chilled blended coffee' },
    { name: 'Cold Badam', price: 50, description: 'Chilled almond milk drink' },
    { name: 'Strawberry Tea', price: 40, description: 'Sweet strawberry infused tea' },
    { name: 'Vanilla Tea', price: 35, description: 'Smooth vanilla flavored tea' },
    { name: 'Mango Tea', price: 40, description: 'Tropical mango tea' },
    { name: 'Pineapple Tea', price: 40, description: 'Tangy pineapple tea' },
    { name: 'Orange Tea', price: 40, description: 'Citrus orange tea' },
    { name: 'Banana Tea', price: 35, description: 'Creamy banana tea' },
    { name: 'Rose Tea', price: 35, description: 'Fragrant rose petal tea' },
    { name: 'Chocolate Tea', price: 40, description: 'Chocolaty tea blend' }
  ],
  tea: [
    { name: 'Tea', price: 20, description: 'Classic Indian tea' },
    { name: 'Masala Tea', price: 25, description: 'Spiced tea with aromatic spices' },
    { name: 'Ginger Tea', price: 25, description: 'Warming ginger infused tea' },
    { name: 'Ginger Milk', price: 30, description: 'Warm ginger milk' },
    { name: 'Cardamom Tea', price: 30, description: 'Fragrant cardamom tea' },
    { name: 'Mint Tea', price: 25, description: 'Refreshing mint tea' },
    { name: 'Turmeric Milk', price: 35, description: 'Golden turmeric milk (haldi doodh)' },
    { name: 'Jaggery Coffee', price: 35, description: 'Traditional jaggery sweetened coffee' },
    { name: 'Jaggery Tea', price: 25, description: 'Jaggery sweetened tea' },
    { name: 'Badam Milk', price: 45, description: 'Rich almond milk' },
    { name: 'Horlicks', price: 45, description: 'Malt chocolate milk drink' },
    { name: 'Bournvita', price: 40, description: 'Chocolate malt drink' },
    { name: 'Boost', price: 40, description: 'Energy malt drink' }
  ],
  water: [
    { name: 'Black Tea', price: 20, description: 'Plain tea without milk' },
    { name: 'Lemon Tea', price: 25, description: 'Tangy lemon tea' },
    { name: 'Jal Jeera', price: 30, description: 'Refreshing cumin drink' },
    { name: 'Lemon Mint Tea', price: 30, description: 'Lemon and mint infused tea' },
    { name: 'Lemon Ginger Tea', price: 30, description: 'Warming lemon and ginger tea' },
    { name: 'Lemon Pepper Tea', price: 30, description: 'Lemon tea with pepper' },
    { name: 'Lemon Masala Tea', price: 30, description: 'Spiced lemon tea' },
    { name: 'Lemon Tea with Honey', price: 35, description: 'Sweetened lemon tea' },
    { name: 'Green Tea', price: 30, description: 'Light and healthy green tea' },
    { name: 'Ginger Green Tea', price: 35, description: 'Ginger infused green tea' },
    { name: 'Green Mint Tea', price: 35, description: 'Minty green tea' },
    { name: 'Green Tea with Honey', price: 40, description: 'Honey sweetened green tea' },
    { name: 'Thulasi Tea', price: 35, description: 'Holy basil herbal tea' }
  ]
};

const cafeInfo = {
  name: 'D N R SIRI MANE COFFEE',
  address: '681/4, 10th Main Road, 3rd Block, Rajajinagar, Bangalore',
  phone: '+91 98862 28876',
  hours: '7:00 AM – 11:00 PM (All Days)',
  rating: 4.9,
  tagline: 'Your Neighborhood Premium Coffee Destination',
  specialties: [
    'Wide variety of authentic South Indian beverages',
    'Freshly prepared with quality ingredients',
    'Cozy ambiance with friendly service',
    'Budget-friendly prices'
  ]
};

const reviews = [
  { name: 'Priya Sharma', rating: 5, text: 'Amazing variety of teas! The ginger tea is absolutely perfect. Love the cozy atmosphere and the staff is very friendly. A hidden gem in Rajajinagar!' },
  { name: 'Rajesh Kumar', rating: 5, text: 'Best coffee in the area. I visit almost daily for my morning black coffee. Consistent quality and reasonable prices. Highly recommended!' },
  { name: 'Anitha Menon', rating: 5, text: 'The masala tea here is just like how my grandmother makes it! Such authentic taste. Love the variety of options available. Will definitely visit again!' },
  { name: 'Vikram Reddy', rating: 5, text: 'Finally a place that understands South Indian filter coffee! The jaggery coffee is exceptional. Great place to relax with friends.' },
  { name: 'Meera Nair', rating: 5, text: 'The green tea here is so fresh and flavorful. Perfect for a healthy afternoon break. The ambiance is very calm and welcoming.' },
  { name: 'Suresh Iyer', rating: 5, text: 'Been coming here for months now. Never disappointed. The badam milk is rich and delicious. Best beverage spot in Rajajinagar!' }
];

let reservations = [];

// ============ API ROUTES ============

app.get('/api/menu', (req, res) => {
  res.json(menuItems);
});

app.get('/api/info', (req, res) => {
  res.json(cafeInfo);
});

app.get('/api/reviews', (req, res) => {
  res.json(reviews);
});

app.get('/api/reservations', (req, res) => {
  res.json(reservations);
});

app.post('/api/reservations', (req, res) => {
  const { name, phone, date, time, guests, specialRequests } = req.body;

  if (!name || !phone || !date || !time || !guests) {
    return res.status(400).json({ error: 'Please fill all required fields' });
  }

  const reservation = {
    id: reservations.length + 1,
    name,
    phone,
    date,
    time,
    guests: parseInt(guests),
    specialRequests: specialRequests || '',
    createdAt: new Date().toISOString()
  };

  reservations.push(reservation);
  res.status(201).json({ message: 'Reservation confirmed!', reservation });
});

// ============ SERVE FRONTEND ============

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`D N R SIRI MANE COFFEE server running at http://localhost:${PORT}`);
});
