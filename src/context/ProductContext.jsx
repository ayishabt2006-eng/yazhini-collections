import "./ProductCard.css";
import { useCart } from "../../context/CartContext";

function ProductCard({ id, image, name, price }) {

  const { addToCart } = useCart();

  return (

    <div className="card">

      <img src={image} alt={name} />

      <h3>{name}</h3>

      <h2>{price}</h2>

      <button
        onClick={() =>
          addToCart({
            id,
            image,
            name,
            price
          })
        }
      >
        Add to Cart
      </button>

    </div>

  );

}

export default ProductCard;