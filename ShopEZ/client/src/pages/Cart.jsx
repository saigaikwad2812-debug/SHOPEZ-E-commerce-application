import { Link } from "react-router-dom";
import { useStore } from "../context/StoreContext";

function Cart() {
  const {
    cart,
    removeFromCart,
    updateQuantity,
    totalAmount
  } = useStore();

  if (cart.length === 0) {
    return (
      <div className="cart-page">
        <h2>Your Shopping Cart is Empty</h2>
        <Link to="/" className="btn">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      <h2>Shopping Cart</h2>

      {cart.map((item) => (
        <div className="cart-item" key={item._id}>
          <img
            src={item.image || "https://placehold.co/100x100"}
            alt={item.name}
          />

          <div>
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>

            <label>Quantity: </label>

            <input
              type="number"
              min="1"
              max={item.stock}
              value={item.quantity}
              onChange={(e) =>
                updateQuantity(
                  item._id,
                  Math.min(Number(e.target.value), item.stock)
                )
              }
            />

            <p>
              Subtotal: ₹{item.price * item.quantity}
            </p>

            <button
              className="btn danger"
              onClick={() => removeFromCart(item._id)}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <div className="cart-summary">
        <h2>Total: ₹{totalAmount}</h2>

        <Link to="/checkout" className="btn">
          Proceed to Checkout
        </Link>
      </div>
    </div>
  );
}

export default Cart;
