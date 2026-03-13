import { useEffect, useMemo, useState } from 'react';
import ThreeProgressRing from '../components/ThreeProgressRing';
import TaskForm from '../components/TaskForm';
import TaskTable from '../components/TaskTable';
import ThemeToggle from '../components/ThemeToggle';
import { useAuth } from '../context/AuthContext';
import api from '../services/api';

const StatCard = ({ title, value }) => (
  <div className="card">
    <p className="text-slate-500 text-sm">{title}</p>
    <p className="text-3xl font-bold mt-2">{value}</p>
  </div>
);

const MiniBarChart = ({ data, keyName }) => (
  <div className="h-40 flex items-end gap-2">
    {data.map((row, index) => (
      <div key={index} className="flex-1 bg-brand-500/20 rounded-lg relative" style={{ height: `${(Number(row[keyName]) || 0) * 12 + 20}px` }}>
        <span className="absolute -top-5 text-xs">{row[keyName]}</span>
      </div>
    ))}
  </div>
);

const DashboardPage = () => {
  const { user, logout } = useAuth();
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [weeklyReport, setWeeklyReport] = useState([]);
  const [monthlyReport, setMonthlyReport] = useState([]);
  const [dark, setDark] = useState(false);

  const loadData = async () => {
    const [taskRes, weekRes, monthRes] = await Promise.all([
      api.get('/tasks'),
      api.get('/reports/weekly'),
      api.get('/reports/monthly')
    ]);
    setTasks(taskRes.data);
    setWeeklyReport(weekRes.data);
    setMonthlyReport(monthRes.data.slice(0, 6));
  };

  useEffect(() => {
    loadData();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  const metrics = useMemo(() => {
    const today = new Date().toISOString().slice(0, 10);
    const todayTasks = tasks.filter((task) => task.task_date?.slice(0, 10) === today);
    const completed = todayTasks.filter((task) => task.status === 'Completed').length;
    return {
      today: todayTasks.length,
      completed,
      pending: todayTasks.length - completed,
      progress: todayTasks.length ? Math.round((completed / todayTasks.length) * 100) : 0
    };
  }, [tasks]);

  const saveTask = async (payload) => {
    if (editingTask) {
      await api.put(`/tasks/${editingTask.id}`, payload);
      setEditingTask(null);
    } else {
      await api.post('/tasks', payload);
    }
    loadData();
  };

  return (
    <div className="min-h-screen p-4 md:p-6 space-y-4">
      <header className="flex flex-wrap justify-between items-center gap-3">
        <div>
          <h1 className="text-2xl font-bold">Modern Task Dashboard</h1>
          <p className="text-sm text-slate-500">Welcome, {user.name} ({user.role})</p>
        </div>
        <div className="flex gap-2">
          <ThemeToggle dark={dark} onToggle={() => setDark(!dark)} />
          <button className="px-3 py-2 rounded-lg border" onClick={logout}>Logout</button>
        </div>
      </header>

      <section className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <StatCard title="Total tasks today" value={metrics.today} />
        <StatCard title="Completed tasks" value={metrics.completed} />
        <StatCard title="Pending tasks" value={metrics.pending} />
        <StatCard title="Progress" value={`${metrics.progress}%`} />
      </section>

      <section className="grid lg:grid-cols-3 gap-3">
        <div className="card lg:col-span-2">
          <h2 className="font-semibold mb-2">Weekly Productivity</h2>
          <MiniBarChart data={weeklyReport} keyName="completed" />
        </div>
        <div className="card">
          <h2 className="font-semibold mb-2">3D Progress Ring</h2>
          <ThreeProgressRing progress={metrics.progress} />
        </div>
      </section>

      <section className="card">
        <h2 className="font-semibold mb-2">Team Performance (monthly completed by department)</h2>
        <MiniBarChart data={monthlyReport} keyName="completed" />
      </section>

      <TaskForm onSave={saveTask} editingTask={editingTask} onCancel={() => setEditingTask(null)} />

      <TaskTable
        tasks={tasks}
        onEdit={setEditingTask}
        onDelete={async (id) => {
          await api.delete(`/tasks/${id}`);
          loadData();
        }}
        onComplete={async (id) => {
          await api.patch(`/tasks/${id}/complete`);
          loadData();
        }}
        canDelete={['admin', 'manager'].includes(user.role)}
      />
    </div>
  );
};

export default DashboardPage;
