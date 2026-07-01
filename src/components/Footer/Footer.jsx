import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        <div className="footer-box">
          <h2>Yazhini Collections</h2>

          <p>
            Fashion that makes you feel confident and beautiful every day.
          </p>
        </div>

        <div className="footer-box">
          <h3>Quick Links</h3>

          <ul>
            <li>Home</li>
            <li>New</li>
            <li>Shop</li>
            <li>Track Order</li>
            <li>Cart</li>
          </ul>

        </div>

        <div className="footer-box">
          <h3>Contact Us</h3>

          <p>📍 5, Chenthur Nagar</p>

          <p>Polavakalpalayam Village & Post</p>

          <p>Gobichettipalayam Taluk</p>

          <p>Erode - 638476</p>

          <p>📞 83445 36967</p>

          <p>📧 divyashree224@gmail.com</p>

        </div>

      </div>

      <hr />

      <p className="copyright">
        © 2026 Yazhini Collections | All Rights Reserved
      </p>

    </footer>
  );
}

export default Footer;