require('dotenv').config();
const express = require('express');
const app = express();
const connectDb = require('./config/db');
const pokemonRoute = require('./router/pokemonRoute');

// Middleware
app.use(express.json());

// Connect to database
connectDb();

// Routes
app.use('/api/pokemon', pokemonRoute);

// Root route
app.get('/', (req, res) => {
  res.send('Pokemon API is running! Welcome to your Pokemon collection manager.');
});

// Start server
const PORT = process.env.PORT || 3005;
app.listen(PORT, () => {
  console.log(`Pokemon API server is running on port ${PORT}`);
});
