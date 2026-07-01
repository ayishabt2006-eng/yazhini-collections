import { useState } from "react";
import SearchBar from "../components/SearchBar/SearchBar";
import SizeFilter from "../components/SizeFilter/SizeFilter";
import ProductCard from "../components/ProductCard/ProductCard";
import Navbar from "../components/Navbar/Navbar";
import Footer from "../components/Footer/Footer";
import { products } from "../data/products";

function New() {
  const [search, setSearch] = useState("");

  return (
    <>
      <Navbar />

      <SearchBar />

      <SizeFilter />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "30px",
          width: "90%",
          margin: "40px auto",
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

export default New;