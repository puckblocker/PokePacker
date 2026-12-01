import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import "./account.css";


function UserMessages() {
    const [messages, setMessages] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        loadMessages();
    }, []);

    async function loadMessages() {
        try {
            const response = await fetch(`
                ${import.meta.env.VITE_API_URL}/api/userMessages`,
                {headers: {Authorization: `Bearer ${localStorage.getItem("packer_token")}`}}
            );
            if (!response.ok) {
                    throw new Error("Failed to fetch messages");
                }
                const data = await response.json();
                setMessages(data);
        } catch (err) {
            console.error("Error fetching messages:", err);
            setError("Failed to fetch messages");
        }
    }

    return (
        <div className="account-page">
            <div className="account-navbar navbar-start">
                {localStorage.getItem("packer_type") === 'seller' && (
                    <Link to="/seller/account">
                        <button className="btn-secondary">Back</button>
                    </Link>
                )}

                {localStorage.getItem("packer_type") === 'buyer' && (
                    <Link to="/buyer/account">
                        <button className="btn-seconday">Back</button>
                    </Link>
                )}
            </div>
            
            <h1>Admin Messages</h1>

            <section>
                {error && <p className="notice notice-error">{error}</p>}
                {!error && messages.length === 0 && (
                    <p className="empty-note">No messages available.</p>)}
                
                {messages.length > 0 && (
                    <ul className="message-list">
                        {messages.map((message) => (
                            <li className="message" key={message.id}>
                            <div className="message-head">
                                <strong>{message.username}</strong>
                                <span className="badge">{message.type}</span>
                                <time className="message-date">
                                    {new Date(message.created_at).toLocaleString()}
                                </time>
                            </div>
                            <p>{message.description}</p>
                        </li>
                        ))}
                    </ul>
                )}
            </section>
        </div>
    )
}

export default UserMessages;