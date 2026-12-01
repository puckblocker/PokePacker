import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function ItemDetails() {
  const { id } = useParams();
  const [item, setItem] = useState(null);
  const [itemAmount, setItemAmount] = useState(1);
  const [message, setMessage] = useState("");
  const [reviews, setReviews] = useState([]);

  // CALL WHEN PAGE LOADS
  useEffect(() => {
    async function getItem() {
      // GRAB ITEM FROM BACKEND
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/item/${id}`,
        );
        const data = await response.json();
        setItem(data);
      } catch (error) {
        console.error("Error: ", error);
      }
    }

    if (id) {
      getItem();
    }
  }, [id]);

  useEffect(() => {
    async function getReviews() {
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/showReviews/${id}`,
        );

        setReviews(await response.json());

      } catch (error) {
        console.error("Error: ", error);
      }
    }

    if (id) {
      getReviews();
    }
  }, [id]);

  // SEND TO CART
  async function handleAddToCart(itemID) {
    const token = localStorage.getItem("packer_token");

    // CHECK FOR VALID QUANTITY
    if (itemAmount < 0 || itemAmount > item.quantity) {
      setMessage("Invalid Item Amount Selected");
      return;
    }

    // CHECK FOR TOKEN
    if (!token) {
      setMessage("Invalid Account");
      return;
    }

    setMessage("");

    // PACKAGE DATA
    const cartData = {
      itemID: itemID,
      quantity: itemAmount,
    };

    // SEND CART INFO TO BACKEND
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/addToCart`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(cartData),
        },
      );
      const data = await response.json();

      if (response.ok) {
        setMessage("Item Added to Cart.");
      } else {
        setMessage(`Failed: ${data.message || data.error || "Unknown error"}`);
      }
    } catch (error) {
      console.error("Error: ", error);
    }
  }
    async function deleteReview(reviewId) {
      const token = localStorage.getItem("packer_token");

      if (!window.confirm("Are you sure you want to remove this review?")) {
      return;
    }
      try {
        const response = await fetch(
          `${import.meta.env.VITE_API_URL}/api/deleteReview`,
          {
            method: "DELETE",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${token}`,
            },
            body: JSON.stringify({ reviewId }),
          },
        );
        if (!response.ok) {
          throw new Error("Failed to delete review");
        }
        // Remove the deleted review from the state
        setReviews((prevReviews) =>
          prevReviews.filter((review) => review.id !== reviewId),
        );
      }
      catch (error) {
        console.error("Error: ", error);
      }
    }

  return (
    <div className="buyer-page">
      <div className="buyer-navbar">
        {localStorage.getItem("packer_type") === 'buyer' && (
          <Link to="/buyer/home">
            <button>Back to Home</button>
          </Link>
        )}

        {localStorage.getItem("packer_type") === 'seller' && (
          <Link to="/seller/home">
            <button>Back to Home</button>
          </Link>
        )}
      </div>

      <h1> Item Details</h1>

      {item ? (
        <div className="item-detail">
          {item.image && (
            <img
              className="item-image"
              src={`${import.meta.env.VITE_API_URL}/media${item.image}`}
              alt={item.listing_name}
            />
          )}
          <div className="item-info">
            <h2>{item.listing_name}</h2>
            <p className="item-price">${item.price}</p>
            <p className="item-meta"><strong>Condition:</strong> {item.condition}</p>
            <p className="item-meta"><strong>In stock:</strong> {item.quantity}</p>
            <p className="item-description">{item.description}</p>

            <div className="purchase">
              <label htmlFor="amount">Amount</label>
              <input
                id="amount"
                type="number"
                min="1"
                value={itemAmount}
                onChange={(event) => {
                  setItemAmount(event.target.value);
                  setMessage("");
                }}
              />
              <button onClick={() => handleAddToCart(item.id)}>Add To Cart</button>
              {message && <p className="cart-message" role="status">{message}</p>}
            </div>
          </div>
        </div>
      ) : (
        <p className="empty-note">Loading Item Details...</p>
      )}

      <h2>Reviews</h2>
      {reviews.length > 0 ? (
        <ul classsName="review-list">
          {reviews.map((review) => (
            <li className="review" key={review.id}>
              <div className="review-head">
                <strong>{review.username}</strong>
                <span
                  className="stars"
                  role="img"
                  aria-label={`${review.rating} out of 5 stars`}
                >
                  {"*".repeat(Number(review.rating))}
                </span>
              </div>
              <p>{review.description}</p>
              {localStorage.getItem("packer_token") && (
                <button onClick={() => deleteReview(review.id)}>Delete</button>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p className="empty-note">No reviews yet.</p>
      )}
    </div>
  );
}

export default ItemDetails;
