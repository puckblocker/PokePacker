import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import SendMessage from "./SendMessage";
import "./admin.css";

function SupportTickets() {
    const [tickets, setTickets] = useState([]);
    const [error, setError] = useState("");
    const [messaging, setMessaging] = useState(null);

    useEffect(() => {
        loadTickets();
    }, []);

        async function loadTickets() {
            try {
                const response = await fetch(`
                    ${import.meta.env.VITE_API_URL}/api/showTickets`,
                    {headers: {Authorization: `Bearer ${localStorage.getItem("packer_token")}`}}
                );
                if (!response.ok) {
                    throw new Error("Failed to fetch support tickets");
                }
                const data = await response.json();
                setTickets(data);
        } catch (err) {
            console.error("Error fetching support tickets:", err);
            setError("Failed to fetch support tickets");
        }
    }

    async function closeTickets(ticketId) {
        try {
            const response = await fetch(`${import.meta.env.VITE_API_URL}/api/closeTickets`,
                {
                    method: "PATCH",
                    headers: { 
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${localStorage.getItem("packer_token")}`
                    },
                    body: JSON.stringify({ticketId}),
                },
                
            );
            

            if (!response.ok) {
                const data = await response.json().catch(() => ({}));
                throw new Error("Failed to close support tickets");
            }
            await loadTickets();
        } catch (err) {
            console.error("Error closing support tickets:", err);
            setError("Failed to close support tickets");
        }
    }

    return (
        <div className="admin-page">
            <div className="admin-navbar admin-navbar--start">
                <Link to="/admin/home">
                    <button className="btn-secondary">Back to Admin Home</button>
                </Link>
            </div>

            <h1>Support Tickets</h1>

            <section className="admin-section">
                {error && <p className="notice notice-error" role="aleart">{error}</p>}
                {!error && tickets.length === 0 && (
                    <p className="empty-note">No support tickets available.</p>
                )}

                {tickets.length > 0 && (
                    <div className="table-wrap">
                        <table>
                            <thead>
                                <tr>
                                    <th>Ticket ID</th>
                                    <th>Username</th>
                                    <th>Subject</th>
                                    <th>Description</th>
                                    <th>Status</th>
                                    <th>Created At</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tickets.map((ticket) => (
                                    <tr key={ticket.id}>
                                        <td>{ticket.id}</td>
                                        <td>{ticket.username}</td>
                                        <td>{ticket.subject}</td>
                                        <td className="wrap">{ticket.description}</td>
                                        <td>
                                            <span className={`badge badge-${ticket.status}`}>
                                                {ticket.status}
                                            </span>
                                        </td>
                                        <td className="nowrap">
                                            {new Date(ticket.created_at).toLocaleString()}
                                        </td>

                                        <td className="actions">
                                            {ticket.status !== 'closed' && (
                                                <button
                                                    className="btn-secondary"
                                                    onClick={() => closeTickets(ticket.id)}
                                                >
                                                    Close
                                                </button>
                                            )}
                                        </td>
                                        <td>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setMessaging(ticket.account_id)
                                        }
                                    >
                                        Send Message      
                                    </button>
                                </td>
                            </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
    
            )}

            {messaging !== null && (
                    <SendMessage
                        ticketUser={messaging}
                        onClose={() => setMessaging(null)}
                        onSaved={(updated) => {
                            setMessaging(null);
                        }}
                    />
                )}
            </section>
        </div>
    );

}

export default SupportTickets;

