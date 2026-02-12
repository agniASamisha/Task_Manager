import db from "../config/db.js";


// CREATE TASK
export const createTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const userId = req.userId;

    await db.query(
      "INSERT INTO tasks (title, description, user_id) VALUES (?, ?, ?)",
      [title, description, userId]
    );

    res.status(201).json({ message: "Task created successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// GET USER TASKS
export const getTasks = async (req, res) => {
  try {
    const userId = req.userId;

    const [tasks] = await db.query(
      "SELECT * FROM tasks WHERE user_id = ?",
      [userId]
    );

    res.json(tasks);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// UPDATE TASK
export const updateTask = async (req, res) => {
  try {
    const { title, description } = req.body;
    const taskId = req.params.id;
    const userId = req.userId;

    await db.query(
      "UPDATE tasks SET title = ?, description = ? WHERE id = ? AND user_id = ?",
      [title, description, taskId, userId]
    );

    res.json({ message: "Task updated successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


// DELETE TASK
export const deleteTask = async (req, res) => {
  try {
    const taskId = req.params.id;
    const userId = req.userId;

    await db.query(
      "DELETE FROM tasks WHERE id = ? AND user_id = ?",
      [taskId, userId]
    );

    res.json({ message: "Task deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
