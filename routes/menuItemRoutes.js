import express from 'express';
const router = express.Router();
import MenuItem from '../models/MenuItem.js';


// Post method to add a menu item

router.post('/', async (req, res) => {
  try {
    const data = req.body // Assuming the request body contains the person data

    // Create a new Person document using the Mongoose model
    const newMenuItem = new MenuItem(data);

    // Save the new person to the database
    const response = await newMenuItem.save();
    console.log('data saved');
    res.status(200).json(response);
  }
  catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
})


// Get method to get a menuItem

router.get('/', async (req, res) => {
  try {
    const data = await MenuItem.find();
    console.log('data fetched');
    res.status(200).json(data);
  }
  catch (err) {
    console.log(err);
    res.status(500).json({ error: 'Internal Server Error' });
  }
})


export default router;