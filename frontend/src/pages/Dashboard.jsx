
import { useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "../context/AuthContext";

import TaskCard from "../components/TaskCard";
import Navbar from "../components/Navbar";
import TaskSkeleton from "../components/TaskSkeleton";

const Dashboard = () => {
  const { user } = useAuth();

  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [dueDate, setDueDate] = useState("");

  const [editingTask, setEditingTask] = useState(null);

  // Automatically clear notifications after 3 seconds
  const showNotification = (type, message) => {
    if (type === "success") {
      setSuccess(message);
      setError("");
    } else {
      setError(message);
      setSuccess("");
    }

    setTimeout(() => {
      setSuccess("");
      setError("");
    }, 3000);
  };

  // Fetch tasks
  const fetchTasks = async () => {
    try {
      setLoading(true);

      const response = await API.get("/tasks");

      setTasks(response.data);
      setError("");
    } catch (err) {
      showNotification(
        "error",
        err.response?.data?.message || "Unable to load tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Reset form
  const resetForm = () => {
    setTitle("");
    setDescription("");
    setDueDate("");
    setEditingTask(null);
  };

  // Create or update task
  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    try {
      if (editingTask) {
        const response = await API.put(
          `/tasks/${editingTask._id}`,
          {
            title,
            description,
            dueDate: dueDate || undefined,
          }
        );

        setTasks((prevTasks) =>
          prevTasks.map((task) =>
            task._id === editingTask._id
              ? response.data
              : task
          )
        );

        showNotification(
          "success",
          "Task updated successfully!"
        );
      } else {
        const response = await API.post("/tasks", {
          title,
          description,
          dueDate: dueDate || undefined,
        });

        setTasks((prevTasks) => [
          response.data,
          ...prevTasks,
        ]);

        showNotification(
          "success",
          "Task created successfully!"
        );
      }

      resetForm();
    } catch (err) {
      showNotification(
        "error",
        err.response?.data?.message || "Unable to save task."
      );
    }
  };

  // Edit task
  const handleEditTask = (task) => {
    setEditingTask(task);
    setTitle(task.title);
    setDescription(task.description || "");

    setDueDate(
      task.dueDate
        ? new Date(task.dueDate).toISOString().split("T")[0]
        : ""
    );

    setError("");
    setSuccess("");

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // Toggle task completion
  const handleToggleComplete = async (task) => {
    setError("");
    setSuccess("");

    try {
      const response = await API.patch(
        `/tasks/${task._id}`,
        {
          isCompleted: !task.isCompleted,
        }
      );

      setTasks((prevTasks) =>
        prevTasks.map((item) =>
          item._id === task._id
            ? response.data
            : item
        )
      );

      showNotification(
        "success",
        "Task status updated successfully!"
      );
    } catch (err) {
      showNotification(
        "error",
        err.response?.data?.message || "Unable to update task."
      );
    }
  };

  // Delete task
  const handleDeleteTask = async (id) => {
    setError("");
    setSuccess("");

    try {
      await API.delete(`/tasks/${id}`);

      setTasks((prevTasks) =>
        prevTasks.filter((task) => task._id !== id)
      );

      showNotification(
        "success",
        "Task deleted successfully!"
      );
    } catch (err) {
      showNotification(
        "error",
        err.response?.data?.message || "Unable to delete task."
      );
    }
  };

  return (
    <div className="dashboard-container">

      {/* Navigation bar */}
      <Navbar />

      <main className="dashboard-content">

        {/* Task creation and editing form */}
        <section className="task-form-section">
          <h2>
            {editingTask
              ? "Edit Task"
              : "Create a New Task"}
          </h2>

          <form onSubmit={handleSubmit}>
            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={100}
              required
            />

            <textarea
              placeholder="Task description"
              value={description}
              onChange={(e) =>
                setDescription(e.target.value)
              }
            />

            <label>Due date</label>

            <input
              type="date"
              value={dueDate}
              onChange={(e) =>
                setDueDate(e.target.value)
              }
            />

            <button type="submit">
              {editingTask
                ? "Update Task"
                : "Add Task"}
            </button>

            {editingTask && (
              <button
                type="button"
                onClick={resetForm}
              >
                Cancel Editing
              </button>
            )}
          </form>
        </section>

        {/* Task list */}
        <section className="tasks-section">
          <h2>My Tasks</h2>

          {/* Notifications */}
          {error && (
            <p className="error-message">
              {error}
            </p>
          )}

          {success && (
            <p className="success-message">
              {success}
            </p>
          )}

          {/* Loading skeletons */}
          {loading ? (
            <div className="tasks-list">
              {[1, 2, 3].map((item) => (
                <TaskSkeleton key={item} />
              ))}
            </div>
          ) : tasks.length === 0 ? (
            <p>
              No tasks found. Create your first task!
            </p>
          ) : (
            <div className="tasks-list">
              {tasks.map((task) => (
                <TaskCard
                  key={task._id}
                  task={task}
                  onToggleComplete={handleToggleComplete}
                  onDelete={handleDeleteTask}
                  onEdit={handleEditTask}
                />
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
