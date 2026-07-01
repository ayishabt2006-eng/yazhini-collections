import "./TrendingCollections.css";

import trend1 from "../../assets/images/trending/trending1.webp";
import trend2 from "../../assets/images/trending/trending2.jpg";
import trend3 from "../../assets/images/trending/trending3.png";
import trend4 from "../../assets/images/trending/trending4.jpg";
import trend5 from "../../assets/images/trending/trending5.jpg";
import trend6 from "../../assets/images/trending/trending6.webp";
const products = [
  {
    image: trend1,
    name: "Oversized Winter Sweater",
    price: "₹999"
  },
  {
    image: trend2,
    name: "Designer Silk Saree",
    price: "₹4,999"
  },
  {
    image: trend3,
    name: "Floral Maxi Dress",
    price: "₹2,499"
  },
  {
    image: trend4,
    name: "Lehenga",
    price: "₹3,999"
  },
  {
    image: trend5,
    name: "Premium Cotton Kurti Collection",
    price: "₹1,999"
  },
  {
    image: trend6,
    name: "Classic Overcoat Collection",
    price: "₹3,999"
  }
];

function TrendingCollections() {
  return (
    <section className="trending-section">

      <h2>Trending Collections</h2>

      <div className="trending-grid">

        {products.map((item, index) => (

          <div className="product-card" key={index}>

            <img src={item.image} alt={item.name} />

            <h3>{item.name}</h3>

            <p>{item.price}</p>

            <button>Add to Cart</button>

          </div>

        ))}

      </div>

    </section>
  );
}

export default TrendingCollections;