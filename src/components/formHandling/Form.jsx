import React, { useState } from "react";

const FormHandle = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    gender: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log(formData);
  };

  return (
    <div>
      <h2>Registration Form</h2>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <input type="text" name="name" placeholder="Enter name" value={formData.name} onChange={handleChange} />

        <br />
        <br />

        {/* Email */}
        <input type="email" name="email" placeholder="Enter email" value={formData.email} onChange={handleChange} />

        <br />
        <br />

        {/* Password */}
        <input type="password" name="password" placeholder="Enter password" value={formData.password} onChange={handleChange} />

        <br />
        <br />

        {/* Dropdown */}
        <select name="gender" value={formData.gender} onChange={handleChange}>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>

        <br />
        <br />

        <button type="submit">Register</button>
      </form>
    </div>
  );
};

export default FormHandle;
