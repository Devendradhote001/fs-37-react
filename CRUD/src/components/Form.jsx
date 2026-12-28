import { useEffect, useState } from "react";

const Form = ({
  setUsersData,
  setUpdateUserData,
  updateUserData,
  editIndex,
  setEditIndex,
  usersData,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    url: "",
  });

  console.log(formData);

  useEffect(() => {
    if (!updateUserData) return;
    setFormData(updateUserData);
  }, [updateUserData]);

  let handleChange = (e) => {
    let { name, value } = e.target;

    setFormData({ ...formData, [name]: value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();

    if (editIndex !== null) {
      setUsersData((prev) => {
        let arr = prev.map((val, index) => 
          index === editIndex ? formData : val
        );

        localStorage.setItem("usersData", JSON.stringify(arr));
        return arr;
      });

      setUpdateUserData(null);
      setEditIndex(null);
    } else {
      let arr = [...usersData, formData];
      setUsersData(arr);
      localStorage.setItem("usersData", JSON.stringify(arr));
    }

    setFormData({
      name: "",
      email: "",
      url: "",
    });
  };

  return (
    <div className="w-90">
      <h1 className="mb-4 text-3xl font-bold">User Registration</h1>

      <form
        onSubmit={handleSubmit}
        className="flex gap-2 flex-col p-5 bg-gray-300 rounded"
        action=""
      >
        <input
          value={formData.name}
          name="name"
          onChange={handleChange}
          className="border border-gray-400 rounded p-2 bg-white"
          type="text"
          placeholder="Name"
        />
        <input
          value={formData.email}
          name="email"
          onChange={handleChange}
          className="border border-gray-400 rounded p-2 bg-white"
          type="email"
          placeholder="Email"
        />
        <input
          value={formData.url}
          name="url"
          onChange={handleChange}
          className="border border-gray-400 rounded p-2 bg-white"
          type="url"
          placeholder="Image url"
        />
        <button className="p-2 bg-blue-700 text-white rounded cursor-pointer">
          Create
        </button>
      </form>
    </div>
  );
};

export default Form;
