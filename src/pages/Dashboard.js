import React, {
  useEffect,
  useState
} from "react";
import Navbar from "../components/Navbar";
import axios from "axios";

import { useNavigate } from "react-router-dom";

import "../styles/dashboard.css";

function Dashboard() {
    <Navbar />
  const navigate = useNavigate();

  const [stats, setStats] = useState({

    totalProjects: 0,
    totalTasks: 0,
    completedTasks: 0,
    pendingTasks: 0,
    overdueTasks: 0

  });

  const token =
  localStorage.getItem("token");

  useEffect(() => {

    fetchDashboardStats();

  }, []);

  const fetchDashboardStats = async () => {

    try {

      const res = await axios.get(

        "http://localhost:5000/api/dashboard/stats",

        {
          headers: {
            authorization: token
          }
        }

      );

      setStats(res.data);

    } catch (error) {

      console.log(error);

    }

  };

  const logout = () => {

    localStorage.removeItem("token");

    navigate("/");

  };

  return (

    <div className="dashboard-container">

      <div className="dashboard-header">

        <h1>Dashboard</h1>

        <button onClick={logout}>
          Logout
        </button>

      </div>

      <div className="stats-grid">

        <div className="card">

          <h2>Total Projects</h2>

          <p>{stats.totalProjects}</p>

        </div>

        <div className="card">

          <h2>Total Tasks</h2>

          <p>{stats.totalTasks}</p>

        </div>

        <div className="card">

          <h2>Completed Tasks</h2>

          <p>{stats.completedTasks}</p>

        </div>

        <div className="card">

          <h2>Pending Tasks</h2>

          <p>{stats.pendingTasks}</p>

        </div>

        <div className="card">

          <h2>Overdue Tasks</h2>

          <p>{stats.overdueTasks}</p>

        </div>

      </div>

    </div>

  );

}

export default Dashboard;