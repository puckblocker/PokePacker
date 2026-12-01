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
      <div className="modal-backdrop" onClick={onClose}>
            <div
                className="modal-card"
                role="dialog"
                aria-modal="true"
                aria-labelledby="send-message-title"
                onClick={(event) => event.stopPropagation()}
            >
                <h1 id="send-message-title"> Send Message </h1>
                {/* MESSAGE FORM */}
                <form className="listing-form" onSubmit={saveMessage}>
                    <div className="field">
                        <label htmlFor='description'> Description: </label>
                        <textarea
                            id="description"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            maxLength="300"
                            required
                        />
                    </div>
                    {error && <p role="alert" className='form-error'>{error}</p>}
                    <div className="form-actions">
                        <button type="submit">Send Message</button>
                        <button type="button" className="btn-secondary" onClick={onClose}>Cancel</button>
                    </div>
                </form>
             </div>
        </div>  
    );
}

export default SendMessage;