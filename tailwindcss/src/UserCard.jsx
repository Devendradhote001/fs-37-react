import React from "react";

const UserCard = ({ val }) => {
  return (
    <div className="border h-fit p-2">
      <img className="h-40" src={val.image} alt="" />

      <h1 className="text-lg font-bold">{val.username}</h1>
      <p className="text-xs text-gray-400">{val.phone}</p>

      <button className="bg-blue-600 text-white p-1 text-xs rounded">
        Show more
      </button>
    </div>
  );
};

export default UserCard;
