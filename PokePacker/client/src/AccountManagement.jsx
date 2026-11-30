import { useState } from 'react';
import CreateReview from './Buyer/CreateReview.jsx';
import {useNavigate, Link } from "react-router-dom";
import './account.css';


const cellStyle = {
    border: '1px solid #ccc',
    padding: '10px',
    textAlign: 'left'
};

function AccountManagement() {
    const navigate = useNavigate();
    const [username, setUsername] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [purchaseHistory, setPurchaseHistory] = useState([]);
    const [historyError, setHistoryError] = useState('');
    const [showHistory, setShowHistory] = useState(false);
    const [reviewing, setReviewing] = useState(null);
    

    //SENDS THE NEW USERNAME TO BACKEND AND UPDATES THE DATABASE
    const handleUsernameChange = async (event) => {
        event.preventDefault();
        setMessage('');
        setError('');
        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/account/username`,
                {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('packer_token')}`
                },
                body: JSON.stringify({ username })
                }
            );
            const data = await response.json();

            if (!response.ok) {
                setError(data.message || 'Could not update username.');
                return;
            }
            setMessage(data.message);
            setUsername('');
        } catch {
            setError('Could not connect to the server.');
        }
    };

    //SENDS THE NEW PASSWROD TO BACKEND AND UPDATES THE DB AFTER VERIFICATION
    const handlePasswordChange = async (event) => {
    event.preventDefault();
    setMessage('');
    setError('');

        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/account/password`,
                {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('packer_token')}`
                },
                body: JSON.stringify({ currentPassword, newPassword })
                }
            );

            const data = await response.json();
            if (!response.ok) {
                setError(data.message || 'Could not change password.');
                return;
            }

            setMessage(data.message);
            setCurrentPassword('');
            setNewPassword('');
        } catch {
            setError('Could not connect to the server.');
        }
    };

    //GETS THE 'ORDERS' FROM BACKEND (ITS JUST THE LISTINGS A USER CHECKSOUT WITH)
    const loadPurchaseHistory = async () => {
        setHistoryError('');
        setShowHistory(true);
        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/account/purchase-history`,
                {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('packer_token')}`
                }}
            );

            const data = await response.json();
            if (!response.ok) {
                setHistoryError(data.message || 'Could not load purchase history.');
                return;
            }
            setPurchaseHistory(data);
        } catch {
            setHistoryError('Could not connect to the server.');
        }};

    //SENDS A REFUND REQUEST TO THE BAKCKEND
    const handleRefundRequest = async (orderItemId) => {
        setHistoryError('');
        try {
            const response = await fetch(
                `${import.meta.env.VITE_API_URL}/api/account/refund-request`,
                {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    Authorization: `Bearer ${localStorage.getItem('packer_token')}`
                },
                body: JSON.stringify({ orderItemId })
                } );

            const data = await response.json();
            if (!response.ok) {
                setHistoryError(data.message || 'Could not request refund.');
                return;
            }
            setMessage(data.message);
        } catch {
            setHistoryError('Could not connect to the server.');
        }};

    //UI 
    return (
        <div className="account-page">
            <div className="account-navbar navbar-start">
                {localStorage.getItem('packer_type') === "seller" && (
                    <Link to="/seller/create-ticket">
                        <button>Support Ticket</button>
                    </Link>
                )}
                        
                {localStorage.getItem("packer_type") === 'seller' && (
                    <Link to="/seller/home">
                        <button>Back to Home</button>
                    </Link>
                )}

                {localStorage.getItem("packer_type") === 'seller' && (
                    <Link to="/seller/messages">
                        <button>View Admin Messages</button>
                    </Link>
                )}

                {localStorage.getItem('packer_type') === "buyer" && (
                    <Link to="/buyer/create-ticket">
                        <button className="btn-secondary">Support Ticket</button>
                    </Link>
                )}
            

                {localStorage.getItem("packer_type") === 'buyer' && (
                    <Link to="/buyer/home">
                        <button>Back to Home</button>
                    </Link>
                )}

                {localStorage.getItem("packer_type") === 'buyer' && (
                    <Link to="/buyer/messages">
                        <button>View Admin Messages</button>
                    </Link>
                )}   
            </div>

            <h1>Account Management</h1>

            {message && <p className="notice" role="status">{message}</p>}
            {error && <p className="notice notice-error" role="alert">{error}</p>}

            <section>
                <h2>Change Username</h2>
                <form className="inline-form" onSubmit={handleUsernameChange}>
                    <input
                        type="text"
                        placeholder="Enter new username"
                        value={username}
                        onChange={(event) => setUsername(event.target.value)}
                        maxLength={15}
                        required
                    />
                    <button type="submit">Update Username</button>
                </form>
            </section>
                
            <section>
                <h2>Change Password</h2>
                <form className="inline-form" onSubmit={handlePasswordChange}>
                    <input
                        type="password"
                        placeholder="Current password"
                        aria-label="Current password"
                        value={currentPassword}
                        onChange={(event) => setCurrentPassword(event.target.value)}
                        required
                    />
                    <input
                        type="password"
                        placeholder="New password"
                        aria-label="New password"
                        value={newPassword}
                        onChange={(event) => setNewPassword(event.target.value)}
                        required
                    />
                    <button type="submit">Update Password</button>
                </form>
            </section>
            
            <section>
                <h2>Purchase History</h2>
                <button type="button" onClick={loadPurchaseHistory}>
                    View Purchase History
                </button>

                {historyError && (
                    <p className="notice notice-error" role="alert">{historyError}</p>
                )}

                {showHistory && (
                    <div>
                        {purchaseHistory.length === 0 && !historyError ? (
                            <p className="empty-note">No purchase history yet.</p>
                        ) : (
                            purchaseHistory.map((order) => (
                                <article className="order" key={order.orderId}>
                                    <div className="order-head">
                                        <h3>Order #{order.orderId}</h3>
                                        <span className='badge'>{order.status}</span>
                                    </div>

                                    <p className="order-date">
                                        {new Date(order.date).toLocaleString()}
                                    </p>

                                    <div className='table-wrap'>
                                        <table>
                                            <thead>
                                                <tr>
                                                    <th>Item</th>
                                                    <th>Quantity</th>
                                                    <th>Price</th>
                                                    <th>Actions</th>
                                                </tr>
                                            </thead>
                                            <tbody>
                                                {order.items.map((item, index) => (
                                                    <tr key={item.orderItemId ?? index}>
                                                        <td>{item.listingName}</td>
                                                        <td>{item.quantity}</td>
                                                        <td>${Number(item.price).toFixed(2)}</td>
                                                        <td className="row-actions">
                                                            <button
                                                                type="button"
                                                                className="btn-small btdn-reject"
                                                                onClick={() =>
                                                                    handleRefundRequest(item.orderItemId)
                                                                }
                                                            >
                                                                Request Refund
                                                            </button>
                                                            <button 
                                                                type="button" 
                                                                className="btn-small"
                                                                onClick={() => 
                                                                    setReviewing(item.listingId)
                                                                }
                                                            >
                                                                Leave Review
                                                            </button>
                                                            <button 
                                                                type='button'
                                                                className='btn-small btn-secondary'
                                                                onClick={() => navigate(`/item/${item.listingId}`)}
                                                            >
                                                                View Item
                                                            </button>
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>
                                        </table>
                                    </div>
                                    <p className="order-total">
                                        Order Total: ${Number(order.total).toFixed(2)}
                                    </p>  
                                </article>
                            ))
                        )}
                    </div>
                )}
            </section>

            {reviewing !== null && (
                <CreateReview 
                    listingId={reviewing}
                    onClose={() => setReviewing(null)}
                    onSaved={(updated) => {
                        setMessage('Review submitted successfully.');
                        setReviewing(null);
                    }}
                />
            )}
        </div>
    );
}

export default AccountManagement;