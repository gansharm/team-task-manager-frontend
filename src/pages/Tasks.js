import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";
import Navbar from "../components/Navbar";
function Tasks() {

  const token =
  localStorage.getItem("token");

  const [tasks, setTasks] =
  useState([]);

  const [formData, setFormData] =
  useState({

    title: "",
    description: "",
    priority: "Medium",
    dueDate: ""

  });

  useEffect(() => {

    fetchTasks();

  }, []);

  const fetchTasks = async () => {

    try {

      const res = await axios.get(

        "http://localhost:5000/api/tasks/all",

        {
          headers: {
            authorization: token
          }
        }

      );

      setTasks(res.data);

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

        "http://localhost:5000/api/tasks/create",

        formData,

        {
          headers: {
            authorization: token
          }
        }

      );

      alert("Task Created");

      fetchTasks();

    } catch (error) {

      alert(
        error.response?.data?.message
      );

    }

  };

  const updateStatus = async (
    id,
    status
  ) => {

    try {

      await axios.put(

        `http://localhost:5000/api/tasks/update-status/${id}`,

        { status },

        {
          headers: {
            authorization: token
          }
        }

      );

      fetchTasks();

    } catch (error) {

      console.log(error);

    }

  };

  return (

    <div style={{ padding: "20px" }}>

      <h1>Tasks</h1>

      <form
        onSubmit={handleSubmit}
        style={{
          marginBottom: "20px"
        }}
      >

        <input
          type="text"
          name="title"
          placeholder="Task Title"
          onChange={handleChange}
        />

        <br /><br />

        <textarea
          name="description"
          placeholder="Description"
          onChange={handleChange}
        />

        <br /><br />

        <select
          name="priority"
          onChange={handleChange}
        >

          <option value="Low">
            Low
          </option>

          <option value="Medium">
            Medium
          </option>

          <option value="High">
            High
          </option>

        </select>

        <br /><br />

        <input
          type="date"
          name="dueDate"
          onChange={handleChange}
        />

        <br /><br />

        <button type="submit">
          Create Task
        </button>

      </form>

      <div>

        {
          tasks.map((task) => (

            <div
              key={task._id}
              style={{
                border: "1px solid gray",
                padding: "15px",
                marginBottom: "10px"
              }}
            >

              <h3>
                {task.title}
              </h3>

              <p>
                {task.description}
              </p>

              <p>
                Status:
                {" "}
                {task.status}
              </p>

              <p>
                Priority:
                {" "}
                {task.priority}
              </p>

              <p>
                Due:
                {" "}
                {
                  new Date(
                    task.dueDate
                  ).toLocaleDateString()
                }
              </p>

              <select
                value={task.status}
                onChange={(e) =>
                  updateStatus(
                    task._id,
                    e.target.value
                  )
                }
              >

                <option value="Pending">
                  Pending
                </option>

                <option value="In Progress">
                  In Progress
                </option>

                <option value="Completed">
                  Completed
                </option>

              </select>

            </div>

          ))
        }

      </div>

    </div>

  );

}

export default Tasks;