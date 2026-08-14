import React, { useState } from "react";

const InputEvent = () => {
  const [name, setName] = useState("");

  const handleChange = (e) => {
    setName(e.target.value);
  };

  return (
    <div>
      <input type="text" value={name} onChange={handleChange} />

      <p>Your name is: {name}</p>
    </div>
  );
};

export default InputEvent;
