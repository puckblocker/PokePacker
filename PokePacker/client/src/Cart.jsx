import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import './Buyer/buyer.css'

// HELPER FUNCTION FOR FORM INPUT
function FormInput({
  label,
  name,
  value,
  onChange,
  type = "text",
  required = false,
  ...rest
}) {
  return (
    <>
      <label>{label}: </label>
      <input
        name={name}
        type={type}
        value={value}
        onChange={onChange}
        required={required}
        {...rest}
      />
    </>
  );
}

function Cart() {
  const [cartItems, setCartItems] = useState([]);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showCheckout, setShowCheckout] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  // CHECKOUT DATA
  const [formData, setFormData] = useState({
    name: "",
    num: "",
    expMonth: "",
    expYear: "",
    code: "",
    country: "",
    address: "",
    apartment: "",
    city: "",
    state: "",
    zipCode: "",
  });

  useEffect(() => {
    getCart();
  }, []);

  //LOADS BUYERS CART
  const getCart = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/api/cart`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("packer_token")}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Could not load cart.");
        return;
      }

      setCartItems(data);
    } catch (error) {
      setError("Could not connect to the server.");
    }
  };

  //SENDS QUANTITY UPDATE TO BACKEND AND RETURNS RESULT
  const updateQuantity = async (listingId, quantity) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/cart/${listingId}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${localStorage.getItem("packer_token")}`,
          },
          body: JSON.stringify({ quantity: Number(quantity) }),
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Could not update quantity.");
        return;
      }

      await getCart();

      setMessage("Quantity updated!");
      setError("");
    } catch (error) {
      setError("Could not connect to the server.");
    }
  };

  //REMOVE ITEM FROM CART
  const removeItem = async (listingId) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/cart/${listingId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("packer_token")}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Could not remove item.");
        return;
      }

      setMessage("Item removed from cart!");
      setError("");
      //RELOADS CART
      window.location.reload();
    } catch (error) {
      setError("Could not connect to the server.");
    }
  };

  const checkout = async (event) => {
    event.preventDefault();
    setError("");
    setMessage("");

    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/api/checkout`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${localStorage.getItem("packer_token")}`,
          },
        },
      );

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "Checkout failed.");
        return;
      }

      setMessage(data.message);

      //FETCHES CART AGAIN (IT WILL BE EMPTY AFTER CHECKOUT)
      const cartResponse = await fetch(`${import.meta.env.VITE_API_URL}/api/cart`, {
        headers: {
          Authorization: `Bearer ${localStorage.getItem("packer_token")}`,
        },
      });

      if (cartResponse.ok) {
        setCartItems(await cartResponse.json());
      }
    } catch {
      setError("Could not connect to the server.");
    }
  };

  //CALCULATES TOTAL PRICE
  const total = cartItems.reduce(
    (sum, item) => sum + Number(item.price) * item.cart_quantity,
    0,
  );

  //UI
  return (
    <div className="buyer-page">
      <div className="buyer-navbar navbar-start">
        <Link to="/buyer/home">
          <button>Back to Homepage</button>
        </Link>
      </div>

      <h1>My Cart</h1>

      {error && <p className="notice notice-error" role="alert">{error}</p>}
      {message && <p className="notice" role="status">{message}</p>}

      {cartItems.length > 0 ? (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Item</th>
                <th>Price</th>
                <th>Quantity</th>
                <th>Subtotal</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {cartItems.map((item) => (
                <tr key={item.listing_id}>
                  <td>
                    <strong>{item.listing_name}</strong>
                    <p>{item.description}</p>
                  </td>
                  <td className="price">${Number(item.price).toFixed(2)}</td>
                  <td>
                    <div className="qty-stepper">
                      <button
                      type="button"
                      aria-label="Decrease quantity"
                        onClick={() =>
                          updateQuantity(item.listing_id, item.cart_quantity - 1)
                        }
                        disabled={item.cart_quantity <= 1}
                      >
                        -
                      </button>
                      <span>{item.cart_quantity}</span>

                      <button
                        type="button"
                        aria-label="Increase quantity"
                        onClick={() =>
                          updateQuantity(item.listing_id, item.cart_quantity + 1)
                        }
                        disabled={item.cart_quantity >= item.available_quantity}
                      >
                        +
                      </button>
                    </div>
                  </td>
                  <td className="price">
                    ${(Number(item.price) * item.cart_quantity).toFixed(2)}
                  </td>

                  <td className="row-actions">
                    <button
                      onClick={() => removeItem(item.listing_id)}
                    >
                      Remove
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        !error && <p className="empty-note">Your cart is empty</p>
      )}
      

      <h2 className="cart-total">Cart Total: ${total.toFixed(2)}</h2>
      <div className="cart-actions">
        <button typer="button" onClick={() => setShowCheckout(!showCheckout)}>
          {showCheckout ? "Close Checkout" : "Proceed To Checkout"}
        </button>
      </div>

      {showCheckout && (
        <form className="form-card listing-form checkout-form" onSubmit={checkout}>
          <h2>Card Information</h2>
          <FormInput
            label="*Name on Card"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <FormInput
            label="*Card Number"
            name="num"
            type="tel"
            maxLength="16"
            minLength="16"
            value={formData.num}
            onChange={handleChange}
            required
          />
          <div className="field-row">
            <FormInput
              label="*Expiration Month"
              name="expMonth"
              type="tel"
              maxLength="2"
              minLength="2"
              placeholder="MM"
              value={formData.expMonth}
              onChange={handleChange}
              required
            />
            <FormInput
              label="*Expiration Year"
              name="expYear"
              type="tel"
              maxLength="2"
              minLength="2"
              placeholder="YY"
              value={formData.expYear}
              onChange={handleChange}
              required
            />
            <FormInput
              label="*Security Code"
              name="code"
              type="tel"
              maxLength="3"
              minLength="3"
              value={formData.code}
              onChange={handleChange}
              required
            />
          </div>
          
          <h2> Shipping Information </h2>
          <FormInput
            label="*Country"
            name="country"
            value={formData.country}
            onChange={handleChange}
            required
          />
          <FormInput
            label="Address"
            name="address"
            value={formData.address}
            onChange={handleChange}
            required
          />
          <FormInput
            label="Apartment"
            name="apartment"
            value={formData.apartment}
            onChange={handleChange}
            required
          />
          <div className="field-row">
            <FormInput
              label="*City"
              name="city"
              value={formData.city}
              onChange={handleChange}
              required
            />
            <FormInput
              label="*State"
              name="state"
              value={formData.state}
              onChange={handleChange}
              required
            />
            <FormInput
              label="*Zip Code / Postal Code"
              name="zipCode"
              type="tel"
              maxLength="5"
              minLength="5"
              value={formData.zipCode}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-actions">
            <button onClick={checkout} disabled={cartItems.length === 0}>
              Checkout
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
export default Cart;
