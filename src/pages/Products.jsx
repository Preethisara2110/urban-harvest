import { useState } from "react";

import productsData from "../data/products";

import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import ProductCard from "../components/ProductCard";

function Products() {

  const [search, setSearch] = useState("");

  const filteredProducts = productsData.filter((item) =>
    item.name.toLowerCase().includes(search.toLowerCase())
  );

  return (

    <div className="dashboard">

      <Sidebar />

      <div className="main-content">

        <Header />

        <div className="product-top">

          <input
            type="text"
            placeholder="Search Food Items..."
            className="search-box"
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="add-food-btn">
            + Add Food
          </button>

        </div>

        <h1 className="food-title">
          Popular Food Items 
        </h1>

        <div className="product-grid">

          {filteredProducts.map((item) => (

            <ProductCard
              key={item.id}
              item={item}
            />

          ))}

        </div>

      </div>

    </div>
  );
}

export default Products;