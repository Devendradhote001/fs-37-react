import React, { useEffect, useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";

const App = () => {
  const [toggle, setToggle] = useState(false);
  const [productsData, setProductsData] = useState([]);

  let getProductsData = async () => {
    try {
      let response = await fetch("https://fakestoreapi.com/products");
      let data = await response.json();
      setProductsData(data);
      console.log(data);
    } catch (error) {
      console.log("error", error);
    }
  };

  useEffect(() => {
    getProductsData();
  }, []);

  return (
    <div>
      {toggle ? <Login /> : <Register />}
      <button onClick={() => setToggle((prev) => !prev)}>Change</button>
      {productsData.map((val) => (
        <h1>{val.title}</h1>
      ))}
    </div>
  );
};

export default App;
