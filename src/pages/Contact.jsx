import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import "./Contact.css";

function Contact() {
  return (
    <>
      <Navbar />

      <div className="contact">

        <h1>Contact Yazhini Collections</h1>

        <div className="contact-card">

          <h2>📍 Address</h2>

          <p>5, Chenthur Nagar</p>
          <p>Polavakalpalayam Village and Post</p>
          <p>Gobichettipalayam Taluk</p>
          <p>Erode District - 638476</p>

          <br />

          <h2>📞 Phone</h2>
          <p>83445 36967</p>

          <br />

          <h2>📧 Email</h2>
          <p>divyashree224@gmail.com</p>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Contact;