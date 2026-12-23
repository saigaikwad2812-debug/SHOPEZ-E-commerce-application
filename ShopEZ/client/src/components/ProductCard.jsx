import { Link } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { useStore } from "../context/StoreContext";

function ProductCard({ product }) {
  const { addToCart } = useStore();

  return (
    <div className="product-card">
      <Link to={`/product/${product._id}`}>
        <img
          src={product.image || "https://placehold.co/400x300?text=ShopEZ"}
          alt={product.name}
          className="product-image"
        />
      </Link>

      <div className="product-info">
        <h3>{product.name}</h3>

        <p className="category">
          {product.category}
        </p>

        <h2>₹{product.price}</h2>

        <p>
          Stock: {product.stock}
        </p>

        <button
          className="btn"
          onClick={() => addToCart(product)}
          disabled={product.stock < 1}
        >
          <ShoppingCart size={18} />
          {product.stock < 1 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductCard;
