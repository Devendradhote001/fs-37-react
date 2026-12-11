import React from "react";

const Card = ({ handleCount }) => {
  return (
    <div>
      <h1>card component</h1>
      <button onClick={handleCount} className="p-2 bg-black text-white">
        Increment
      </button>
    </div>
  );
};

export default Card;
