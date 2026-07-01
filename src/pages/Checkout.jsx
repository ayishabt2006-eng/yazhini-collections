import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./Checkout.css";

function Checkout() {

  return (
    <>
      <Navbar />

      <div className="checkout">

        <h1>Shop Now</h1>

        <form className="checkout-form">

          <input
            type="text"
            placeholder="Full Name"
          />

          <input
            type="tel"
            placeholder="Mobile Number"
          />

          <textarea
            placeholder="Delivery Address"
            rows="4"
          ></textarea>

          <input
            type="text"
            placeholder="City"
          />

          <input
            type="text"
            placeholder="Pincode"
          />

          <select>

            <option>Cash On Delivery</option>

            <option>UPI Payment</option>

          </select>

          <button type="submit">
            Place Order
          </button>

        </form>

        <div className="shop-address">

          <h2>Yazhini Collections</h2>

          <p>📍 5, Chenthur Nagar</p>

          <p>Polavakalpalayam Village & Post</p>

          <p>Gobichettipalayam Taluk</p>

          <p>Erode District - 638476</p>

          <p>📞 83445 36967</p>

          <p>📧 divyashree224@gmail.com</p>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Checkout;