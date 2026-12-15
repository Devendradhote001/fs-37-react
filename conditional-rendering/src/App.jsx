import React, { useState } from "react";
import Register from "./components/Register";
import Login from "./components/Login";

const App = () => {
  const [toggle, setToggle] = useState(true);
  console.log(toggle)

  return (
    <div
      className="
        flex
        h-screen w-full
        justify-center items-center
      "
    >
      {toggle ? <Register setToggle={setToggle} /> : <Login setToggle={setToggle} />}
    </div>
  );
};

export default App;
