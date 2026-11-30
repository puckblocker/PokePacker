import {useState} from "react";
import {Link} from "react-router-dom";
import './account.css'

function CreateTicket() {
    const [form, setForm] = useState({
        subject: "",
        description: ""
    });
    const [error, setError] = useState("");

    function handleChange(event) {
        const {name, value} = event.target;
        setForm((early) => ({...early,[name]: value}));
    }

    async function sendTicket(event) {
        event.preventDefault();
        setError("");


        try {
            const token = localStorage.getItem("packer_token");

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/createTicket`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        subject: form.subject,
                        description: form.description,
                    }),
                },
            );

            if(!response.ok) {
                const data = await response.json().catch(() => ({}));
                throw new Error(data.error || `Request failed with status ${response.status}`);
            }

            setForm({
                subject: "",
                description: ""
            });
            alert("Ticket created successfully!");

        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    }

    return (
        <div className="account-page">
            <div className="account-navbar navbar-start">
                {localStorage.getItem("packer_type") === 'buyer' && (
                    <Link to="/buyer/home">
                        <button className="btn-secondary">Back to Home</button>
                    </Link>
                )}

                {localStorage.getItem("packer_type") === 'seller' && (
                    <Link to="/seller/home">
                        <button className="btn-secondary">Back to Home</button>
                    </Link>
                )}
            </div>

            <h1>Create Support Ticket</h1>

            <form classname="form-card listing-form ticket-form" onSubmit={sendTicket}>
                <div className="field">
                    <label htmlFor="subject">Subject</label>
                    <input
                        id="subject"
                        type="text"
                        name="subject"
                        value={form.subject}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div>
                    <label htmlFor="description">Description</label>
                    <strong>Description:</strong> <br />
                    <textarea
                        id="description"
                        name="description"
                        value={form.description}
                        onChange={handleChange}
                        required
                    />
                </div>

                {error && <p role="alert" className="form-error">{error}</p>}

                <div className="form-actions">
                    <button type="submit">Create ticket</button>
                </div>
            </form>
        </div>
    );
}

export default CreateTicket;