import React from "react";
import App from "./App";

const Nav = ({ count }) => {
  console.log(count);

  let amount = 900;
  return (
    <div>
      <h1>Nav -{count}</h1>
      <h2>Amount - {amount}</h2>
      {/* <App /> */}
    </div>
  );
};

export default Nav;
