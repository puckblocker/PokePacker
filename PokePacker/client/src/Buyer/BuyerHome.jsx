
import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import LogoutButton from "../LogoutButton.jsx";
import './buyer.css';

function BuyerHome() {
  const [searchParams, setSearchParams] = useState("");
  const [sellerMessage, setSellerMessage] = useState("");
  const [sellerStatus, setSellerStatus] = useState(null);
  const navigate = useNavigate();
  const [listings, setListings] = useState([]);
  const [cartMessage, setCartMessage] = useState("");
  const [quantities, setQuantities] = useState({});

  // LOADS ALL ACTIVE MARKETPLACE LISTINGS
  async function getListings() {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/marketplace`,
      {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("packer_token")}`,
        },
      }
    );

    const data = await response.json();

    if (response.ok) {
      setListings(data);
    }
  }

    // ADDS SELECTED LISTING TO BUYER CART
  async function addToCart(listingId) {
    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/cart`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("packer_token")}`,
        },
        body: JSON.stringify({
          listing_id: listingId,
          quantity: Number(quantities[listingId] || 1),
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      setCartMessage(data.message || "Could not add item to cart.");
      return;
    }

    setCartMessage(data.message);
  }

  // CHECK SELLER APPLICATION STATUS AND CURRENT LSITINGS WHEN PAGE LOADS
  useEffect(() => {
    async function getSellerStatus() {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/seller-request`,
        {
          headers: {
            Authorization: `Bearer ${localStorage.getItem("packer_token")}`,
          },
        }
      );

      const data = await response.json();
      setSellerStatus(data);
    }

    getListings();
    getSellerStatus();
  }, []);

  // HANDLE SEARCH FORM
  function handleSearchForm(event) {
    event.preventDefault();
    navigate(`/results?q=${searchParams}`);
  }

  // SUBMIT SELLER APPLICATION
  async function handleSellerRequest() {
    const confirmed = window.confirm(
      "Are you sure you want to apply to become a seller? " +
      "Once approved, your account will permanently become a seller account. " +
      "You cannot switch it back to a buyer account."
    );

    if (!confirmed) return;

    const response = await fetch(
      `${import.meta.env.VITE_API_URL}/api/seller-request`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("packer_token")}`,
        },
      }
    );

    const data = await response.json();
    setSellerMessage(data.message);
  }

  return (
    <div className="buyer-page">
      <div className="buyer-navbar">
      <img src="/icon.svg" alt="account-icon" width="14px"/>
        <LogoutButton />
      </div>

      <h1>Welcome to PokéPacker!</h1>

      <form className="search-form" onSubmit={handleSearchForm}>
        <input
          type="search"
          value={searchParams}
          placeholder="Search..."
          onChange={(event) => setSearchParams(event.target.value)}
        />
        <button type="submit">Search</button>
      </form>

      <div className="buyer-actions">
        <Link to="/buyer/account">
          <button>Account Management</button>
        </Link>

        <Link to="/buyer/cart">
          <button>See My Cart</button>
        </Link>
      </div>

          <h2>Marketplace</h2>

          {cartMessage && (
            <p style={{ color: "green" }}>{cartMessage}</p>
          )}

          {listings.length === 0 ? (
            <p className="empty-note">No active listings currently available.</p>
          ) : (
            <div className="table-wrap">
              <table
                style={{
                  width: "100%",
                  borderCollapse: "collapse",
                  textAlign: "left",
                }}
              >
              <thead>
                <tr>
                  <th>Listing</th>
                  <th>Price</th>
                  <th>Available</th>
                  <th>Quantity</th>
                  <th></th>
                </tr>
              </thead>

              <tbody>
                {listings.map((item) => (
                  <tr key={item.id}>
                    <td>
                      <div>
                        {item.image && (
                          <img
                            src={`${import.meta.env.VITE_API_URL}/media${item.image}`}
                            alt={item.listing_name}                      
                          />
                        )}

                        <div>
                          <strong>{item.listing_name}</strong>
                          <p>{item.description}</p>
                          <p>Condition: {item.condition}</p>
                        </div>
                      </div>
                    </td>

                    <td className="price">${Number(item.price).toFixed(2)}</td>

                    <td>{item.quantity}</td>

                    <td>
                      <div className="qty-stepper">
                        <button
                          onClick={() =>
                            setQuantities((prev) => ({
                              ...prev,
                              [item.id]: Math.max(1, Number(prev[item.id] || 1) - 1),
                            }))
                          }
                          disabled={Number(quantities[item.id] || 1) <= 1}
                        >
                         -
                        </button>

                        <span>{quantities[item.id] || 1}</span>

                        <button
                          type="button"
                          aria-label="Increase quantity"
                          onClick={() =>
                            setQuantities((prev) => ({
                              ...prev,
                              [item.id]: Math.min(
                                Number(item.quantity),
                                Number(prev[item.id] || 1) + 1
                              ),
                            }))
                          }
                          disabled={Number(quantities[item.id] || 1) >= Number(item.quantity)}
                        >
                          +
                        </button>
                      </div>
                    </td>

                    <td className="row-actions">
                      <button
                        className="btm-small"
                        onClick={() => addToCart(item.id)}
                        disabled={Number(item.quantity) < 1}
                      >
                        Add to Cart
                      </button>

                      <button 
                        className="btn-small btn-secondary"
                        onClick={() => navigate(`/item/${item.id}`)}
                      >
                        View Item
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

      <section className="seller-box">
        <h2>Become a Seller</h2>

        {sellerStatus?.status === "pending" && (
          <p>Your seller application is awaiting approval.</p>
        )}

        {sellerStatus?.status === "approved" && (
          <p>
            Congratulations! Your seller application was approved.
            Please log out and log back in.
          </p>
        )}

        {sellerStatus?.status === "denied" && (
          <p>
            Your seller application was denied.
            You can continue using your buyer account.
          </p>
        )}

        {(!sellerStatus || sellerStatus.status === "denied" ) && (
          <button onClick={handleSellerRequest}>
            Apply to Become a Seller
          </button>
        )}

        {sellerMessage && <p>{sellerMessage}</p>}
      </section>
    </div>
  );
}

export default BuyerHome;
