import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";
import Navbar from "../components/Navbar";
function Projects() {

  const token =
  localStorage.getItem("token");

  const [projects, setProjects] =
  useState([]);

  const [formData, setFormData] =
  useState({

    title: "",
    description: ""

  });

  useEffect(() => {

    fetchProjects();

  }, []);

  const fetchProjects = async () => {

    try {

      const res = await axios.get(

        "http://localhost:5000/api/projects/all",

        {
          headers: {
            authorization: token
          }
        }

      );

      setProjects(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value

    });

  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(

        "http://localhost:5000/api/projects/create",

        formData,

        {
          headers: {
            authorization: token
          }
        }

      );

      alert("Project Created");

      fetchProjects();

    } catch (error) {

      alert(
        error.response?.data?.message
      );

    }

  };

  const deleteProject = async (id) => {

    try {

      await axios.delete(

        `http://localhost:5000/api/projects/delete/${id}`,

        {
          headers: {
            authorization: token
          }
        }

      );

      fetchProjects();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>Projects</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          marginBottom: "20px"
        }}
      >

        <input
          type="text"
          name="title"
          placeholder="Project Title"
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Create Project
        </button>

      </form>

      <div>

        {
          projects.map((project) => (

            <div
              key={project._id}
              style={{
                border: "1px solid gray",
                padding: "15px",
                marginBottom: "10px"
              }}
            >

              <h3>
                {project.title}
              </h3>

              <p>
                {project.description}
              </p>

              <button
                onClick={() =>
                  deleteProject(project._id)
                }
              >
                Delete
              </button>

            </div>

          ))
        }

      </div>

    </div>

  );

}

export default Projects;