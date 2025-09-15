const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bodyParser = require('body-parser');
const pizzaRoutes = require('./routes/pizzas');
const ingredientRoutes = require('./routes/ingredients');


const app = express();

// Middleware
app.use(bodyParser.json());
app.use(cors({
  origin: 'http://localhost:4200' // Only allow Angular dev environment
}));


// Replace the below MongoDB connection string with your cluster or local connection
const mongoURI = 'mongodb+srv://singhekansh11:123@cluster0.jo89eyh.mongodb.net/';

// Connect to MongoDB
mongoose.connect(mongoURI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
.then(() => console.log('MongoDB connected'))
.catch((err) => console.log('MongoDB connection error:', err));

// Routes
app.use('/api/pizzas', pizzaRoutes);
app.use('/api/ingredients', ingredientRoutes);

// Start server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}/`);
});
