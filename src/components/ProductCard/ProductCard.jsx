import "./ProductCard.css";
import { useState } from "react";
import { useCart } from "../../context/CartContext";

function ProductCard({ id, image, name, price }) {

  const { addToCart } = useCart();
  const [added, setAdded] = useState(false);

  return (
    <div className="card">

      <img src={image} alt={name} />

      <h3>{name}</h3>

      <h2>₹{price}</h2>

      <button
        onClick={() => {
          addToCart({
            id,
            image,
            name,
            price,
          });

          setAdded(true);

          setTimeout(() => {
            setAdded(false);
          }, 2000);
        }}
      >
        Add to Cart
      </button>

      {added && (
        <p className="success-message">
          ✔ Added Successfully!
        </p>
      )}

    </div>
  );
}

export default ProductCard;