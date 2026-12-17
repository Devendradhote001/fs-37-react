import React from "react";

const UserCard = () => {
  return (
    <div className="w-60 border-2 p-4 border-gray-500">
      <img
        className="w-full h-50 object-cover"
        src="https://img.magnific.com/free-photo/closeup-scarlet-macaw-from-side-view-scarlet-macaw-closeup-head_488145-3540.jpg?semt=ais_hybrid&w=740&q=80"
        alt=""
      />

      <h1>Name</h1>
      <h1>Email</h1>

      <div className="w-full mt-4 flex justify-between">
        <button className="p-2 bg-yellow-700 text-white rounded cursor-pointer">
          Edit
        </button>
        <button className="p-2 bg-red-700 text-white rounded cursor-pointer">
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserCard;
