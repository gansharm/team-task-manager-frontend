import React from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  return (

    <div
      style={{

        background: "black",

        padding: "15px",

        display: "flex",

        gap: "20px"

      }}
    >

      <Link
        to="/dashboard"
        style={{
          color: "white"
        }}
      >
        Dashboard
      </Link>

      <Link
        to="/projects"
        style={{
          color: "white"
        }}
      >
        Projects
      </Link>

      <Link
        to="/tasks"
        style={{
          color: "white"
        }}
      >
        Tasks
      </Link>

      <button
        onClick={logout}
        style={{
          marginLeft: "auto"
        }}
      >
        Logout
      </button>

    </div>

  );

}

export default Navbar;