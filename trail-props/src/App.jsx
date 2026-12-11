import React, { useState } from "react";
import Card from "./components/Card";

const App = () => {
  console.log("rerender");
  const [count, setCount] = useState(0);

  let handleCount = () => {
    setCount(count + 1);
  };

  return (
    <div className="p-4">
      <h1>Count is {count}</h1>
      <Card handleCount={handleCount} />
    </div>
  );
};

export default App;
