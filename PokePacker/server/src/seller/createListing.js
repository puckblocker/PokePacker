import express from "express";
import {pool} from "../../config/db.js";
import { verifyToken } from "../../config/auth.js";
import { uploadImage } from "../../config/upload.js";
import { saveListingImage } from "../../config/storage.js";

const router = express.Router();

// CREATE ITEM LISTING

router.post('/createListing', verifyToken, uploadImage, async (req, res) => {

    if (req.user.type !== "seller")
    {
        return res.status(403).json({ error: "Sellers Only"}); // CHECK ERROR MESSAGE REQUIREMENTS
    }
    const seller_id = req.user.id;
    //Check user story for what data is needed to create a listing.

    const listing_name = typeof req.body?.listing_name === 'string'
        ? req.body.listing_name.trim()
        : '';
    const quantity = Number(req.body.quantity);
    const condition = typeof req.body?.condition === 'string'
            ? req.body.condition.trim()
            : '';
    const price = Number(req.body.price);
    const description = typeof req.body?.description === 'string'
            ? req.body.description.trim()
            : '';
    let image = null;

    const status = 'pending';

    if(listing_name.length === 0 )
    {
        return res.status(400).json({message: 'Empty Listing Name'});
    }

    if(!Number.isInteger(quantity) || quantity < 1)
    {
        return res.status(400).json({message: 'Invalid quantity'});
    }

    const validCondition = ['moderate', 'mint', 'damaged']
    if (condition.length === 0 || !validCondition.includes(condition) )
    {
        return res.status(400).json({message: 'Invalid condition'});
    }

    if(price < 0 || !Number.isFinite(price))
    {
        return res.status(400).json({message: 'Invalid price'});
    }

    if(description.length === 0)
    {
        return res.status(400).json({message: 'Empty description'});
    }

        try {
            if (req.file) image = await saveListingImage(req.file);
            
            const result = await pool.query(
                `INSERT INTO listing (seller_id, listing_name, quantity, condition, price, image, description, status) VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
                [seller_id, listing_name, quantity, condition, price, image, description, status]
            );
            res.status(201).json({ message: 'Listing created successfully' });
        }
        catch(error) 
        {
            console.error('Error creating listing:', error);
            res.status(500).json({ error: 'Failed to create listing' });
        }

        
})

export default router;