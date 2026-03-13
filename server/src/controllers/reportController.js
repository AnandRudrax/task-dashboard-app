import { pool } from '../config/db.js';

export const dailyReport = async (req, res) => {
  const day = req.query.date;
  const result = await pool.query(
    `SELECT task_date, COUNT(*) AS total_tasks,
      SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END)::int AS completed,
      SUM(CASE WHEN status = 'Pending' THEN 1 ELSE 0 END)::int AS pending
     FROM tasks
     WHERE task_date = $1
     GROUP BY task_date`,
    [day]
  );

  return res.json(result.rows[0] || { task_date: day, total_tasks: 0, completed: 0, pending: 0 });
};

export const weeklyReport = async (_req, res) => {
  const result = await pool.query(
    `SELECT task_date,
      COUNT(*) AS total,
      SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END)::int AS completed
     FROM tasks
     WHERE task_date >= CURRENT_DATE - INTERVAL '6 day'
     GROUP BY task_date
     ORDER BY task_date`
  );

  return res.json(result.rows);
};

export const monthlyReport = async (_req, res) => {
  const result = await pool.query(
    `SELECT DATE_TRUNC('month', task_date)::date AS month,
      department,
      COUNT(*) AS total,
      SUM(CASE WHEN status = 'Completed' THEN 1 ELSE 0 END)::int AS completed
     FROM tasks
     WHERE task_date >= CURRENT_DATE - INTERVAL '12 month'
     GROUP BY month, department
     ORDER BY month DESC, department`
  );

  return res.json(result.rows);
};
