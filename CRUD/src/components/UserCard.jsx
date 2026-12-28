import React from "react";

const UserCard = ({ user, handleDelete, index, handleUpdate }) => {
  return (
    <div className="w-60 border-2 p-4 border-gray-500">
      <img className="w-full h-50 object-cover" src={user.url} alt="" />

      <h1>{user.name}</h1>
      <h1>{user.email}</h1>

      <div className="w-full mt-4 flex justify-between">
        <button
          onClick={() => handleUpdate(index)}
          className="p-2 bg-yellow-700 text-white rounded cursor-pointer"
        >
          Edit
        </button>
        <button
          onClick={() => handleDelete(index)}
          className="p-2 bg-red-700 text-white rounded cursor-pointer"
        >
          Delete
        </button>
      </div>
    </div>
  );
};

export default UserCard;
