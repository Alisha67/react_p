import React, { useState } from "react";

const UserList = () => {
  const [name, setName] = useState(" ");
  console.log("name", name);

  return (
    <>
      <div>
        <lable>Name : </lable>
        <input type="text" name="field" placeholder="Enter your name" onChange={(e) => setName(e.target.value)} />
      </div>
    </>
  );
};

export default UserList;
