import React, { useState } from "react";

const Counter = () => {
  console.log("counter rendering...");

  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>Count is {count}</h1>
    </div>
  );
};

export default Counter;
