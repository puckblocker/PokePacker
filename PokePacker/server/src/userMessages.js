import express from "express";
import {pool} from "../config/db.js";
import { verifyToken } from "../config/auth.js";

const router = express.Router();

// CREATE MESSAGE

router.post('/userMessages', verifyToken, async (req, res) => {
    if (req.user.type !== "seller" && req.user.type !== "buyer" && req.user.type !== "admin")
    {
        res.status(403).json({ error: "User must be logged in"});
    }

    const sender_id = req.user.id;
    const {receiver_id, description} = req.body;

    try {
        const result = await pool.query(
            `INSERT INTO messages (sender_id, receiver_id, description) VALUES ($1, $2, $3) RETURNING *`,
            [sender_id, receiver_id, description]
        );
        res.status(201).json({ message: 'Message sent successfully' });
    }
    catch(error)
    {
        console.error('Error sending message:', error);
        res.status(500).json({ error: 'Failed to send message' });
    }
});

// SHOW MESSAGES

router.get('/userMessages', verifyToken, async (req, res) => {
    if (req.user.type !== "seller" && req.user.type !== "buyer" && req.user.type !== "admin")
    {
        res.status(403).json({ error: "User must be logged in"});
    }

    try {
        const result = await pool.query(
            `SELECT m.id, m.description, m.created_at, a.username, a.type
            FROM messages m
            JOIN account a ON a.id = m.sender_id
            WHERE m.receiver_id = $1
            ORDER BY m.created_at DESC`,
            [req.user.id]
        );
        res.status(200).json(result.rows);
    } catch (error) {
        console.error('Error fetching messages:', error);
        res.status(500).json({ error: 'Failed to fetch messages' });
    }
});
export default router;