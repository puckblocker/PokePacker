import {useState} from 'react';

function SendMessage({ticketUser, onClose, onSaved}) {

    const [form, setForm] = useState({
        description: ""
    });

    const [error, setError] = useState("");

    function handleChange(event) {
        const {name, value} = event.target;
        setForm((early) => ({...early,[name]: value}));
    }

    // SENDING MESSAGE TO SERVER
    async function saveMessage(event) {
        event.preventDefault();
        setError("");

        try {
            const token = localStorage.getItem("packer_token");

            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/userMessages`,
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                        Authorization: `Bearer ${token}`,
                    },
                    body: JSON.stringify({
                        receiver_id: ticketUser,
                        description: form.description,
                    }),
                },
            );

            if(!response.ok) {
                const data = await response.json().catch(() => ({}));
                throw new Error(data.error || `Request failed with status ${response.status}`);
            }

            setForm({
                description: "",
            });
            onSaved();
 
        } catch (err) {
            console.error(err);
            setError(err.message);
        }
    }

    return (
      <div

            style={{
                position: "fixed",
                inset: 0,
                backgroundColor: "rgba(0, 0, 0, 0.5)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
            }}
                
            onClick={onClose}
        >
            <div
                style={{
                    backgroundColor: "white",
                    padding: "1rem",
                    minWidth: "300px",
                    borderRadius: "8px",
                }}
                onClick={(event) => event.stopPropagation()}
                >
                    <h1> Send Message </h1>
                    {/* MESSAGE FORM */}
                    <form onSubmit={saveMessage}>
                        <div>
                            <label> Description: </label>
                            <textarea
                                id="description"
                                name="description"
                                value={form.description}
                                onChange={handleChange}
                                maxLength="300"
                                required
                            />
                        </div>
                        {error && <p>{error}</p>}
                        
                        <button type="submit">Send Message</button>
                        <button type="button" onClick={onClose}>Cancel</button>
                    </form>
                </div>
        </div>  
    );
}

export default SendMessage;