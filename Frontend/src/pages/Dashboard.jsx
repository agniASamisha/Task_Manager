import { useEffect, useState } from "react";
import { createTask, getTasks, deleteTask } from "../services/taskService";
import { IoIosAdd } from "react-icons/io";
import { IoMdTrash } from "react-icons/io";

const Dashboard = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);

  const fetchTasks = async () => {
    try {
      const data = await getTasks();
      setTasks(data);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const handleCreate = async () => {
    if (!title.trim()) return;

    try {
      setLoading(true);
      await createTask({ title, description });
      setTitle("");
      setDescription("");
      fetchTasks();
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      await deleteTask(id);
      fetchTasks();
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white shadow-sm border-b">
        <div className="max-w-4xl mx-auto px-6 py-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Task Manager
          </h1>
          <p className="text-gray-500 text-sm mt-1">
            Organize your work efficiently
          </p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-6 py-8">

        {/* Create Task Card */}
        <div className="bg-white rounded-xl shadow-md p-6 space-y-4">
          <h2 className="text-lg font-semibold text-gray-700">
            Create New Task
          </h2>

          <input
            type="text"
            placeholder="Task title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />

          <input
            type="text"
            placeholder="Task description..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-400 focus:outline-none"
          />

          <button
            onClick={handleCreate}
            disabled={loading}
            className="flex items-center justify-center gap-2 w-full bg-blue-500 hover:bg-blue-600 text-white py-2 rounded-lg transition duration-200 disabled:opacity-50"
          >
            <IoIosAdd className="text-xl" />
            {loading ? "Creating..." : "Add Task"}
          </button>
        </div>

        {/* Tasks List */}
        <div className="mt-8">
          <h2 className="text-lg font-semibold text-gray-700 mb-4">
            Tasks ({tasks.length})
          </h2>

          {tasks.length === 0 ? (
            <div className="bg-white rounded-xl shadow-md p-8 text-center text-gray-500">
              No tasks yet. Start by creating one!
            </div>
          ) : (
            <div className="space-y-3">
              {tasks.map((task) => (
                <div
                  key={task.id}
                  className="flex justify-between items-center bg-white rounded-xl shadow-sm p-4 hover:shadow-md transition"
                >
                  <div>
                    <h3 className="font-medium text-gray-800">
                      {task.title}
                    </h3>
                    {task.description && (
                      <p className="text-sm text-gray-500 mt-1">
                        {task.description}
                      </p>
                    )}
                  </div>

                  <button
                    onClick={() => handleDelete(task.id)}
                    className="p-2 text-red-500 hover:bg-red-100 rounded-lg transition"
                  >
                    <IoMdTrash size={18} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};

export default Dashboard;
