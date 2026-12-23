import { useState } from "react";
import Form from "./components/Form";
import UserCard from "./components/UserCard";

const App = () => {
  const [usersData, setUsersData] = useState([]);
  const [updateUserData, setUpdateUserData] = useState(null);

  let handleDelete = (index) => {
    let arr = usersData.filter((val, ind) => {
      return ind !== index;
    });

    setUsersData(arr);
  };

  let handleUpdate = (ind) => {
    let dataForUpdate = usersData[ind];
    setUpdateUserData(dataForUpdate);
  };

  return (
    <div className="p-2 flex flex-col gap-4">
      <Form setUsersData={setUsersData} updateUserData={updateUserData} />
      <div className="flex gap-4">
        {usersData.map((val, index) => (
          <UserCard
            key={index}
            user={val}
            index={index}
            handleDelete={handleDelete}
            handleUpdate={handleUpdate}
          />
        ))}
      </div>
    </div>
  );
};

export default App;
