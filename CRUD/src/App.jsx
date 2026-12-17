import React from "react";
import Form from "./components/Form";
import UserCard from "./components/UserCard";

const App = () => {
  return (
    <div className="p-2 flex flex-col gap-4">
      <Form />
      <div className="flex gap-4"></div>
    </div>
  );
};

export default App;
