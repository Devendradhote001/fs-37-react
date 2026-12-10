import React from "react";

const ProductCard = ({ product, handleDelete }) => {
  console.log("product");

  return (
    <div className="border w-40 flex flex-col gap-2 rounded-xl p-3 h-fit border-white">
      <img
        className="h-25 w-40 object-cover rounded-xl"
        src={product.image}
        alt=""
      />
      <h1>{product.title}</h1>
      <p>${product.price}</p>

      <button
        onClick={() => handleDelete(product.id)}
        className="p-2 bg-red-600 rounded-xl cursor-pointer"
      >
        Delete
      </button>
    </div>
  );
};

export default ProductCard;
