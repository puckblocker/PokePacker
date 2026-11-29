import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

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
        <div>

            <section>
                {localStorage.getItem("packer_type") === 'seller' && (
                    <Link to="/seller/account">
                        <button>Back</button>
                    </Link>
                )}

                {localStorage.getItem("packer_type") === 'buyer' && (
                    <Link to="/buyer/account">
                        <button>Back</button>
                    </Link>
                )}
            </section>
            <h1>Admin Messages</h1>
            <section>
                {error && <p style={{ color: "red" }}>{error}</p>}
                {!error && messages.length === 0 && <p>No messages available.</p>}
                {messages.length > 0 && (
                    
                        <div>
                            {messages.map((message) => (
                                <p 
                                key={message.id} 
                                style={{
                                    backgroundColor: "rgb(210, 207, 207)",
                                    padding: "0.5rem",
                                    minWidth: "150px",
                                    borderRadius: "2px",
                                }}>
                                    <strong>Date: </strong> {new Date(message.created_at).toLocaleString()}<br />
                                    <strong>Name: </strong> {message.username}<br />
                                    <strong>Account Type: </strong> {message.type}<br />
                                    <strong>Message: </strong> <br /> {message.description}
                                </p>
                            ))}
                        </div>
                )}
            </section>
        </div>
    )
}

export default UserMessages;