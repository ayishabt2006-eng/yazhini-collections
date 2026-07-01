import "./FeaturedCategories.css";

import sarees from "../../assets/images/categories/sarees.jpg";
import kurtis from "../../assets/images/categories/kurtis.jpg";
import gowns from "../../assets/images/categories/gowns.jpg";
import lehenga from "../../assets/images/categories/lehenga.jpg";
import kidswear from "../../assets/images/categories/kidswear.webp";
import tops from "../../assets/images/categories/tops.png";

const categories = [
  { name: "Sarees", image: sarees },
  { name: "Kurtis", image: kurtis },
  { name: "Gowns", image: gowns },
  { name: "Lehenga", image: lehenga },
  { name: "Kids Wear", image: kidswear },
  { name: "Tops", image: tops },
];

function FeaturedCategories() {
  return (
    <section className="categories-section">
      <h2>Featured Categories</h2>

      <div className="category-grid">
        {categories.map((item, index) => (
          <div className="category-card" key={index}>
            <img src={item.image} alt={item.name} />
            <h3>{item.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}

export default FeaturedCategories;