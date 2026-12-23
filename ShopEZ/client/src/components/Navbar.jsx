import { Link } from "react-router-dom";
import { ShoppingCart, Store } from "lucide-react";
import { useStore } from "../context/StoreContext";

function Navbar() {
  const { cart } = useStore();

  const cartCount = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="logo">
          <Store size={24} />
          ShopEZ
        </Link>

        <div className="nav-links">
          <Link to="/">Home</Link>
          <Link to="/orders">My Orders</Link>
          <Link to="/admin">Admin</Link>
          <Link to="/login">Login</Link>

          <Link to="/cart" className="cart-link">
            <ShoppingCart size={20} />
            Cart ({cartCount})
          </Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
