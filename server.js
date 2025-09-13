
import express from 'express';
import db from './db.js';
import dotenv from 'dotenv';
dotenv.config();

const app = express();


import MenuItem from './models/MenuItem.js'


import bodyParser from 'body-parser';
app.use(bodyParser.json());


app.get('/', (req, res) => {
  res.send('Hii, My Name Is Vivek Chamoli');
});




// Import the route files

import personRoutes from './routes/personRoutes.js'
import menuItemRouter from './routes/menuItemRoutes.js';

// use the routers
app.use('/person',personRoutes);
app.use('/menu', menuItemRouter);


const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log('🚀 Server is running on port 3000');
})


