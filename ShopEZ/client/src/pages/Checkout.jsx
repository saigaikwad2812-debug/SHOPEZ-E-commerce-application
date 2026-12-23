import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api";
import { useStore } from "../context/StoreContext";

function Checkout() {
  const navigate = useNavigate();

  const { cart, totalAmount, clearCart } = useStore();

  const [shippingAddress, setShippingAddress] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("Cash on Delivery");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleOrder = async (e) => {
    e.preventDefault();

    if (!localStorage.getItem("token")) {
      navigate("/login");
      return;
    }

    if (cart.length === 0) {
      setError("Your cart is empty.");
      return;
    }

    try {
      setLoading(true);
      setError("");

      await api.post("/orders", {
        items: cart.map((item) => ({
          product: item._id,
          quantity: item.quantity
        })),
        shippingAddress,
        paymentMethod
      });

      clearCart();
      alert("Order placed successfully!");
      navigate("/orders");
    } catch (err) {
      setError(
        err.response?.data?.message || "Unable to place order."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="checkout-page">
      <h2>Checkout</h2>

      {error && <p className="error">{error}</p>}

      <form onSubmit={handleOrder} className="checkout-form">
        <label>Shipping Address</label>

        <textarea
          value={shippingAddress}
          onChange={(e) => setShippingAddress(e.target.value)}
          placeholder="Enter your full delivery address"
          required
        />

        <label>Payment Method</label>

        <select
          value={paymentMethod}
          onChange={(e) => setPaymentMethod(e.target.value)}
        >
          <option value="Cash on Delivery">
            Cash on Delivery
          </option>
        </select>

        <h3>Total Amount: ₹{totalAmount}</h3>

        <button
          type="submit"
          className="btn"
          disabled={loading || cart.length === 0}
        >
          {loading ? "Placing Order..." : "Place Order"}
        </button>
      </form>
    </div>
  );
}

export default Checkout;
