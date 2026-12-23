import { useEffect, useState } from "react";
import api from "../api";
import { Link } from "react-router-dom";

function Orders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const response = await api.get("/orders/myorders");
        setOrders(response.data);
      } catch (err) {
        setError(
          err.response?.data?.message || "Unable to load orders."
        );
      } finally {
        setLoading(false);
      }
    };

    fetchOrders();
  }, []);

  if (!localStorage.getItem("token")) {
    return (
      <div>
        <h2>Please Login to View Your Orders</h2>
        <Link to="/login" className="btn">
          Login
        </Link>
      </div>
    );
  }

  if (loading) {
    return <p>Loading orders...</p>;
  }

  return (
    <div className="orders-page">
      <h2>My Orders</h2>

      {error && <p className="error">{error}</p>}

      {orders.length === 0 && !error && (
        <p>You have not placed any orders yet.</p>
      )}

      {orders.map((order) => (
        <div className="order-card" key={order._id}>
          <h3>Order ID: {order._id}</h3>

          <p>
            Date: {new Date(order.createdAt).toLocaleDateString()}
          </p>

          <p>Total Amount: ₹{order.totalAmount}</p>

          <p>Payment: {order.paymentMethod}</p>

          <p>Status: {order.orderStatus}</p>

          <h4>Products</h4>

          {order.items.map((item, index) => (
            <p key={index}>
              {item.name} - Quantity: {item.quantity}
              {" "} - ₹{item.price}
            </p>
          ))}
        </div>
      ))}
    </div>
  );
}

export default Orders;
