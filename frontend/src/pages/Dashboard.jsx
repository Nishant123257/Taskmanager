import { useEffect, useState } from "react";
import api from "../services/api";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => {
    api.get("/auth/profile").then(res => setUser(res.data));
    api.get("/tasks").then(res => setTasks(res.data));
  }, []);

  const addTask = async () => {
    if (!title.trim()) return;
    const res = await api.post("/tasks", { title });
    setTasks([res.data, ...tasks]);
    setTitle("");
  };

  const deleteTask = async (id) => {
    await api.delete(`/tasks/${id}`);
    setTasks(tasks.filter(t => t._id !== id));
  };

  const completed = tasks.filter(t => t.completed).length;
  const pending = tasks.length - completed;

  const filtered = tasks.filter(t =>
    t.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <div className="dashboard-wrapper">
        <div className="dashboard-card">

          {/* GREETING */}
          {user && (
            <div className="greeting">
              <h1>Hello, {user.name} 👋</h1>
              <p>Here’s your task overview</p>
            </div>
          )}

          {/* STATS */}
          <div className="stats">
            <div className="stat-card">
              <h3>{tasks.length}</h3>
              <p>Total Tasks</p>
            </div>
            <div className="stat-card">
              <h3>{completed}</h3>
              <p>Completed</p>
            </div>
            <div className="stat-card">
              <h3>{pending}</h3>
              <p>Pending</p>
            </div>
          </div>

          {/* TASK SECTION */}
          <h2 className="section-title">My Tasks</h2>

          <input
            className="search-input"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <div className="add-task-row">
            <input
              placeholder="Add a new task"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
            <button onClick={addTask}>Add</button>
          </div>

          {filtered.map(task => (
            <div className="task-item" key={task._id}>
              <span>{task.title}</span>
              <button onClick={() => deleteTask(task._id)}>
                Delete
              </button>
            </div>
          ))}

        </div>
      </div>
    </>
  );
}
