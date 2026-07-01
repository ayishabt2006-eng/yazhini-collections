import { useState } from "react";
import Navbar from "../components/Navbar/Navbar";
import SearchBar from "../components/SearchBar/SearchBar";
import ProductCard from "../components/ProductCard/ProductCard";
import Footer from "../components/Footer/Footer";

import product1 from "../assets/images/products/product1.jpg";
import product2 from "../assets/images/products/product2.jpg";
import product3 from "../assets/images/products/product3.jpg";
import product4 from "../assets/images/products/product4.jpg";
import product5 from "../assets/images/products/product5.jpg";
import product6 from "../assets/images/products/product6.jpg";

const products = [
  {
    id: 1,
    image: product1,
    name: "Party Gown",
    price: 1999,
  },
  {
    id: 2,
    image: product2,
    name: "Women's Formal Trench Coat",
    price: 999,
  },
  {
    id: 3,
    image: product3,
    name: "Kanchipuram Silk Saree",
    price: 2499,
  },
  {
    id: 4,
    image: product4,
    name: "Western Top",
    price: 3999,
  },
  {
    id: 5,
    image: product5,
    name: "Designer Kurti",
    price: 799,
  },
  {
    id: 6,
    image: product6,
    name: "Belted Cape Jumpsuit",
    price: 699,
  },
];

function Shop() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar />

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <div
        style={{
          width: "90%",
          margin: "20px auto",
          display: "flex",
          gap: "15px",
        }}
      >
        {["S", "M", "L", "XL", "XXL"].map((size) => (
          <button key={size} className="size-btn">
            {size}
          </button>
        ))}
      </div>

      <div
        style={{
          width: "90%",
          margin: "40px auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "30px",
        }}
      >
        {products
          .filter((item) =>
            item.name.toLowerCase().includes(search.toLowerCase())
          )
          .map((item) => (
            <ProductCard
              key={item.id}
              id={item.id}
              image={item.image}
              name={item.name}
              price={item.price}
            />
          ))}
      </div>

      <Footer />
    </>
  );
}

export default Shop;