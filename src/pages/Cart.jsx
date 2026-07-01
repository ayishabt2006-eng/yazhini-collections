import Navbar from "../components/Navbar/Navbar";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import "./Cart.css";

function Cart() {
  const { cartItems, removeFromCart } = useCart();
  const navigate = useNavigate();

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <>
      <Navbar />

      <div style={{ width: "90%", margin: "120px auto" }}>
        <h1>Shopping Cart</h1>

       {cartItems.length === 0 ? (
  <div>
    <h2>Your cart is empty.</h2>

 <button
  className="buy-now-btn"
  onClick={() => navigate("/shop")}
>
  Buy Now
</button>
  </div>
) : (
          <>
            {cartItems.map((item) => (
              <div
                key={item.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "20px",
                  marginBottom: "20px",
                  borderBottom: "1px solid #ddd",
                  paddingBottom: "20px",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  width="120"
                  height="120"
                />

                <div>
                  <h3>{item.name}</h3>
                  <p>₹{item.price}</p>
                  <p>Quantity: {item.quantity}</p>

                  <button
                    onClick={() => removeFromCart(item.id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

           <div style={{ marginTop: "30px" }}>
 <div className="total">
  <h2>Total : ₹{total}</h2>

 <button
  className="buy-now-btn"
  onClick={() => navigate("/track-order")}
>
  Buy Now
</button>
</div>

 
</div>
          </>
        )}
      </div>
    </>
  );
}

export default Cart;