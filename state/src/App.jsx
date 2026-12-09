import React, { useState } from "react";

const App = () => {
  console.log("app rendering...");
  let [count, setCount] = useState(0);

  

  return (
    <div className="flex justify-center items-center h-screen">
      <div className="bg-orange-600 p-25 flex justify-center items-center flex-col gap-10">
        <h1 className="text-4xl font-bold text-white">Counter</h1>
        <h1 className="text-7xl font-bold">{count}</h1>

        <div className="gap-4 flex">
          <button
            onClick={() => {}}
            id="decBtn"
            className="bg-red-700 text-white p-3 rounded"
          >
            Decrement
          </button>
          <button
            onClick={() => {
              setCount(count + 1);
            }}
            className="bg-green-700 text-white p-3 rounded"
          >
            Increment
          </button>
        </div>
      </div>
    </div>
  );
};

export default App;
