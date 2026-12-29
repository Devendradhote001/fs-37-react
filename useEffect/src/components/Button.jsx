import React, { useEffect } from "react";

const Button = ({ setCount }) => {
  useEffect(() => {
    console.log("button rendering...");
  }, []);

  return (
    <div>
      <button onClick={() => setCount((prev) => prev + 1)}>Increment</button>
      <button onClick={() => setCount((prev) => prev - 1)}>Decrement</button>
    </div>
  );
};

export default Button;
