import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../api";
import { useStore } from "../context/StoreContext";

function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useStore();

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await api.get(`/products/${id}`);
        setProduct(response.data);
      } catch (err) {
        setError("Product not found.");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return <p>Loading product...</p>;
  }

  if (error || !product) {
    return (
      <div>
        <h2>{error || "Product not found."}</h2>
        <Link to="/" className="btn">
          Back to Home
        </Link>
      </div>
    );
  }

  return (
    <div className="product-details">
      <img
        src={product.image || "https://placehold.co/500x400?text=ShopEZ"}
        alt={product.name}
      />

      <div className="details-info">
        <h1>{product.name}</h1>

        <p>{product.description}</p>

        <h2>₹{product.price}</h2>

        <p>Category: {product.category}</p>

        <p>Available Stock: {product.stock}</p>

        <button
          className="btn"
          onClick={() => addToCart(product)}
          disabled={product.stock < 1}
        >
          {product.stock < 1 ? "Out of Stock" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

export default ProductDetails;
