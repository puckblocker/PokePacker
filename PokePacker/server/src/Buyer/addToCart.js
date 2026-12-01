import express from 'express';
import { pool } from '../../config/db.js';

const router = express.Router();

// CREATE USER POST ROUTE
router.post(`/addToCart`, async (req, res) => {
  const itemID = Number(req.body.itemID);
  const quantity = Number(req.body.quantity);
  const accountID = req.user.id;

  if (!Number.isInteger(itemID) || itemID < 1 || !Number.isInteger(quantity) || quanity < 1)
  {
    return res.status(400).json({message: "Invalid item ID or quanity input."});
  }

  // INSERT NEW ITEM INTO CART DATABASE
  try {
    const result = await pool.query(
      `INSERT INTO cart (account_id, listing_id, quantity) 
      SELECT $1, id, $3
      FROM listing
      WHERE id = $2
        AND status = 'active'
        AND quantity >= $3 
        RETURN *`,  // $1 to combat sql injection
      [accountID, itemID, quantity]
    );
    // SEND RESULTS TO FRONTEND
    return res.status(200).json({message: "Item Added to Cart"});
  } 
  catch(error) 
  {
    console.error(`Error executing query,`, error);
    return res.status(500).json({error: `Internal server error`});
  }
})

export default router;