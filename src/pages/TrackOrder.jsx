import { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./TrackOrder.css";

function TrackOrder() {

  const [orderId, setOrderId] = useState("");
  const [showStatus, setShowStatus] = useState(false);

  const handleTrack = () => {
    if(orderId !== ""){
      setShowStatus(true);
    }
  };

  return (
    <>
      <Navbar />

      <div className="track-container">

        <h1>Track Your Order</h1>

        <input
          type="text"
          placeholder="Enter Order ID or Phone Number"
          value={orderId}
          onChange={(e)=>setOrderId(e.target.value)}
        />

        <button onClick={handleTrack}>
          Track Now
        </button>

        {showStatus && (

          <div className="status-box">

            <div className="status active">
              ✅ Order Confirmed
            </div>

            <div className="status active">
              🚚 Shipped
            </div>

            <div className="status">
              📦 Out For Delivery
            </div>

            <div className="status">
              🏠 Delivered
            </div>

          </div>

        )}

      </div>

      <Footer />
    </>
  );
}

export default TrackOrder;