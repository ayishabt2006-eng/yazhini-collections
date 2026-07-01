import { useCart } from "../../context/CartContext";
import { NavLink } from "react-router-dom";
import { ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import "./Navbar.css";
import logo from "../../assets/images/logo/logo.png";


function Navbar() {
 const { cartItems } = useCart();
  return (
    <nav className="navbar">
    <motion.div
  className="logo"
  initial={{ opacity: 0, x: -100 }}
  animate={{ opacity: 1, x: 0 }}
  transition={{ duration: 1 }}
>
  <img src={logo} alt="Yazhini Collections" className="logo-image" />

  <div className="logo-text">
    <h2>Yazhini Collections</h2>
    <p>Fashion Boutique</p>
  </div>
</motion.div>

      <ul className="nav-links">
        <li>
          <NavLink to="/">Home</NavLink>
        </li>

        <li>
          <NavLink to="/new">New</NavLink>
        </li>

        <li>
          <NavLink to="/shop">Shop</NavLink>
        </li>

        <li>
          <NavLink to="/track-order">Track Order</NavLink>
        </li>

        <li>
          <NavLink to="/cart" className="cart-icon">
            <ShoppingCart size={22} />
            <span className="cart-count">{cartItems.length}</span>
          </NavLink>
        </li>
      </ul>

      <NavLink to="/checkout">
        <button className="shop-btn">Shop Now</button>
      </NavLink>
    </nav>
  );
}

export default Navbar;