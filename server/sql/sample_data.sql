INSERT INTO users (name, email, password_hash, role) VALUES
('Admin User', 'admin@example.com', '$2a$10$5WJ7Jf0rNqzNBmB03Q6mVeQnXTUkfZ6s2f4mRDFo63eFUsVTNff7u', 'admin'),
('Manager User', 'manager@example.com', '$2a$10$5WJ7Jf0rNqzNBmB03Q6mVeQnXTUkfZ6s2f4mRDFo63eFUsVTNff7u', 'manager'),
('Worker User', 'worker@example.com', '$2a$10$5WJ7Jf0rNqzNBmB03Q6mVeQnXTUkfZ6s2f4mRDFo63eFUsVTNff7u', 'worker')
ON CONFLICT (email) DO NOTHING;

INSERT INTO tasks (task_date, employee_name, department, title, description, start_time, end_time, status, notes, created_by)
VALUES
(CURRENT_DATE, 'Alice Smith', 'Engineering', 'Implement API auth', 'Develop JWT auth middleware and routes.', '09:00', '11:00', 'Completed', 'Reviewed by lead', 1),
(CURRENT_DATE, 'Bob Lee', 'Design', 'Create dashboard UI', 'Design responsive dashboard cards and charts.', '10:00', '13:00', 'Pending', 'Waiting for feedback', 2),
(CURRENT_DATE - INTERVAL '1 day', 'Cara Kim', 'Operations', 'Compile weekly report', 'Prepare productivity summary.', '08:30', '10:30', 'Completed', 'Sent to manager', 2);
