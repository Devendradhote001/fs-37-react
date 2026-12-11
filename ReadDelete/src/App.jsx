import React, { useEffect, useState } from "react";
import ProductCard from "./components/ProductCard";

const App = () => {
  console.log("app rendering...");
  const [productsData, setProductsData] = useState([]);

  let getProducts = async () => {
    let response = await fetch("https://fakestoreapi.com/products");
    let products = await response.json();
    console.log(products);
    setProductsData(products);
  };

  let handleDelete = (id) => {
    let newArr = productsData.filter((val) => val.id !== id);
    setProductsData(newArr);
  };

  useEffect(() => {
    getProducts();
  }, []);

  return (
    <div className="p-3 flex flex-wrap gap-4 bg-black text-white">
      {productsData.map((val) => {
        return (
          <ProductCard key={val.id} product={val} handleDelete={handleDelete} />
        );
      })}
    </div>
  );
};

export default App;
