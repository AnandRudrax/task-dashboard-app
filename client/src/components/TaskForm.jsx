import { useEffect, useState } from 'react';

const initialState = {
  task_date: new Date().toISOString().slice(0, 10),
  employee_name: '',
  department: '',
  title: '',
  description: '',
  start_time: '09:00',
  end_time: '10:00',
  status: 'Pending',
  notes: ''
};

const TaskForm = ({ onSave, editingTask, onCancel }) => {
  const [form, setForm] = useState(initialState);

  useEffect(() => {
    setForm(editingTask || initialState);
  }, [editingTask]);

  const submit = (e) => {
    e.preventDefault();
    onSave(form);
    if (!editingTask) setForm(initialState);
  };

  return (
    <form className="card grid md:grid-cols-2 gap-3" onSubmit={submit}>
      {Object.entries(form).map(([key, val]) => (
        <label key={key} className="text-sm flex flex-col gap-1 capitalize">
          {key.replace('_', ' ')}
          {key === 'description' || key === 'notes' ? (
            <textarea className="p-2 rounded-lg border dark:bg-slate-950" value={val} onChange={(e) => setForm({ ...form, [key]: e.target.value })} />
          ) : (
            <input className="p-2 rounded-lg border dark:bg-slate-950" value={val} onChange={(e) => setForm({ ...form, [key]: e.target.value })} type={key.includes('time') ? 'time' : key.includes('date') ? 'date' : 'text'} />
          )}
        </label>
      ))}
      <div className="col-span-full flex gap-2">
        <button className="px-4 py-2 bg-brand-500 text-white rounded-lg">{editingTask ? 'Update Task' : 'Add Task'}</button>
        {editingTask && (
          <button type="button" className="px-4 py-2 border rounded-lg" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
};

export default TaskForm;
