import React from "react";
import Nav from "./Nav";

const App = () => {
  let count = 56;


  return (
    <div>
      <h1>App - {count}</h1>
      <Nav count={count} />
    </div>
  );
};

export default App;
