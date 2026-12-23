import { useEffect, useState } from "react";
import api from "../api";

function Admin() {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    name: "",
    description: "",
    price: "",
    category: "Electronics",
    stock: "",
    image: ""
  });

  const fetchData = async () => {
    try {
      setLoading(true);

      const [productResponse, orderResponse] = await Promise.all([
        api.get("/products"),
        api.get("/orders")
      ]);

      setProducts(productResponse.data);
      setOrders(orderResponse.data);
      setError("");
    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load admin data. Please login as admin."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const addProduct = async (e) => {
    e.preventDefault();

    try {
      await api.post("/products", {
        ...form,
        price: Number(form.price),
        stock: Number(form.stock)
      });

      setForm({
        name: "",
        description: "",
        price: "",
        category: "Electronics",
        stock: "",
        image: ""
      });

      alert("Product added successfully!");
      fetchData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to add product."
      );
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) {
      return;
    }

    try {
      await api.delete(`/products/${id}`);

      alert("Product deleted successfully!");
      fetchData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to delete product."
      );
    }
  };

  const updateStatus = async (id, orderStatus) => {
    try {
      await api.put(`/orders/${id}`, { orderStatus });

      alert("Order status updated!");
      fetchData();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        "Unable to update order."
      );
    }
  };

  if (!localStorage.getItem("token")) {
    return <h2>Please login as Admin.</h2>;
  }

  if (loading) {
    return <p>Loading admin dashboard...</p>;
  }

  return (
    <div className="admin-page">
      <h1>Admin Dashboard</h1>

      {error && <p className="error">{error}</p>}

      <section>
        <h2>Add New Product</h2>

        <form onSubmit={addProduct} className="admin-form">
          <input
            name="name"
            placeholder="Product Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <textarea
            name="description"
            placeholder="Product Description"
            value={form.description}
            onChange={handleChange}
            required
          />

          <input
            name="price"
            type="number"
            min="0"
            placeholder="Price"
            value={form.price}
            onChange={handleChange}
            required
          />

          <select
            name="category"
            value={form.category}
            onChange={handleChange}
          >
            <option value="Electronics">Electronics</option>
            <option value="Fashion">Fashion</option>
            <option value="Accessories">Accessories</option>
          </select>

          <input
            name="stock"
            type="number"
            min="0"
            placeholder="Stock"
            value={form.stock}
            onChange={handleChange}
            required
          />

          <input
            name="image"
            placeholder="Image URL"
            value={form.image}
            onChange={handleChange}
          />

          <button type="submit" className="btn">
            Add Product
          </button>
        </form>
      </section>

      <section>
        <h2>Manage Products</h2>

        {products.map((product) => (
          <div className="admin-item" key={product._id}>
            <span>
              {product.name} - ₹{product.price}
            </span>

            <button
              className="btn danger"
              onClick={() => deleteProduct(product._id)}
            >
              Delete
            </button>
          </div>
        ))}
      </section>

      <section>
        <h2>Manage Orders</h2>

        {orders.map((order) => (
          <div className="admin-item" key={order._id}>
            <div>
              <p>Order ID: {order._id}</p>
              <p>Amount: ₹{order.totalAmount}</p>
              <p>Current Status: {order.orderStatus}</p>
            </div>

            <select
              value={order.orderStatus}
              onChange={(e) =>
                updateStatus(order._id, e.target.value)
              }
            >
              <option value="Placed">Placed</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Admin;
