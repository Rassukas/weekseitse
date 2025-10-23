const express = require('express');
const app = express();

// Middleware JSON body jaoks
app.use(express.json());

// Laeme routerid
const pumpkinRouter = require('./routes/pumpkin');
const rke143Router = require('./routes/rke143');

// Näidisandmed
const pumpkinData = require('./data/pumpkin.json');

// Avaleht (GET /)
app.get('/', (req, res) => {
  const randomIndex = Math.floor(Math.random() * pumpkinData.Categories['Pumpkin Drinks'].length);
  const randomDrinkRecipe = pumpkinData.Categories['Pumpkin Drinks'][randomIndex];
  res.status(200).json({ randomDrinkRecipe });
});

// Route /pumpkin
app.use('/pumpkin', pumpkinRouter);

// Route /rke143
app.use('/rke143', rke143Router);

// Käivitame serveri
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server töötab pordil ${PORT}`);
});
