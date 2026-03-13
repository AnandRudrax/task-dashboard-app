import { pool } from '../config/db.js';

export const getTasks = async (_req, res) => {
  try {
    const result = await pool.query('SELECT * FROM tasks ORDER BY task_date DESC, start_time ASC');
    return res.json(result.rows);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to fetch tasks', error: error.message });
  }
};

export const createTask = async (req, res) => {
  try {
    const { task_date, employee_name, department, title, description, start_time, end_time, status, notes } = req.body;

    const result = await pool.query(
      `INSERT INTO tasks
      (task_date, employee_name, department, title, description, start_time, end_time, status, notes, created_by)
      VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
      RETURNING *`,
      [task_date, employee_name, department, title, description, start_time, end_time, status, notes, req.user.id]
    );

    return res.status(201).json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to create task', error: error.message });
  }
};

export const updateTask = async (req, res) => {
  try {
    const { id } = req.params;
    const { task_date, employee_name, department, title, description, start_time, end_time, status, notes } = req.body;

    const result = await pool.query(
      `UPDATE tasks SET
       task_date=$1, employee_name=$2, department=$3, title=$4, description=$5,
       start_time=$6, end_time=$7, status=$8, notes=$9, updated_at=NOW()
       WHERE id=$10 RETURNING *`,
      [task_date, employee_name, department, title, description, start_time, end_time, status, notes, id]
    );

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to update task', error: error.message });
  }
};

export const markCompleted = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('UPDATE tasks SET status = $1, updated_at=NOW() WHERE id = $2 RETURNING *', [
      'Completed',
      id
    ]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    return res.json(result.rows[0]);
  } catch (error) {
    return res.status(500).json({ message: 'Failed to mark complete', error: error.message });
  }
};

export const deleteTask = async (req, res) => {
  try {
    const { id } = req.params;
    const result = await pool.query('DELETE FROM tasks WHERE id = $1 RETURNING id', [id]);

    if (result.rowCount === 0) {
      return res.status(404).json({ message: 'Task not found' });
    }

    return res.status(204).send();
  } catch (error) {
    return res.status(500).json({ message: 'Failed to delete task', error: error.message });
  }
};
