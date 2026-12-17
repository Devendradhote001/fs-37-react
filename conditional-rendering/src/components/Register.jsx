import React, { useState } from "react";

const Register = ({ setToggle }) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });

  console.log("formdata->", formData);

  const handleChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  return (
    <div className=" flex flex-col items-center">
      <h1>Registration Form</h1>
      <form
        className="flex flex-col gap-3 rounded-xl border border-gray-300 p-6 bg-whites shadow-lg"
        action=""
      >
        <input
          value={formData.name}
          name="name"
          onChange={handleChange}
          className="p-2 rounded outline-none border border-gray-300"
          type="text"
          placeholder="Name"
        />

        <input
          value={formData.email}
          name="email"
          onChange={handleChange}
          className="p-2 rounded outline-none border border-gray-300"
          type="text"
          placeholder="email"
        />

        <input
          value={formData.password}
          name="password"
          onChange={handleChange}
          className="p-2 rounded outline-none border border-gray-300"
          type="text"
          placeholder="Password"
        />

        <button className="p-2 bg-blue-600 text-white rounded">Register</button>
        <p className="text-sm">
          Already have an account?{" "}
          <span
            onClick={() => setToggle((prev) => !prev)}
            className="text-blue-600 cursor-pointer"
          >
            Login here
          </span>
        </p>
      </form>

      <h1>Name - {formData.name}</h1>
      <h1>Email - {formData.email}</h1>
      <h1>Password - {formData.password}</h1>
    </div>
  );
};

// immutable
// mutable

export default Register;

// Form Handling

// 1. Brute force Approach - multiple use state

// 2. Better Approach - single usestate
// 3. Optimised approach - single usestate with single
//  handle function




// 4. Dependent Approach - Npm package(RHF) approach
