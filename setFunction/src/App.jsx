import React, { useState } from "react";

const App = () => {
  console.log("app rendering..");
  let [user, setUser] = useState({});
  console.log(user);

  return (
    <div>
      <h1>Name is </h1>

      <button onClick={() => setUser({})}>Change name</button>
    </div>
  );
};

export default App;

// rule 1
// if passes same value then no rerender

// primitives -> actual values
// references -> address
