import React, { useState } from "react";

import axios from "axios";

import "../styles/auth.css";

function Signup() {

  const [formData, setFormData] = useState({

    name: "",
    email: "",
    password: "",
    role: "Member"

  });

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(

        "http://localhost:5000/api/auth/signup",

        formData

      );

      alert(res.data.message);

    } catch (error) {

      alert(error.response.data.message);

    }

  };

  return (

    <div className="auth-container">

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >

        <h2>Signup</h2>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <select
          name="role"
          onChange={handleChange}
        >

          <option value="Member">
            Member
          </option>

          <option value="Admin">
            Admin
          </option>

        </select>

        <button type="submit">
          Signup
        </button>

      </form>

    </div>

  );

}

export default Signup;