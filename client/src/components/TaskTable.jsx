const TaskTable = ({ tasks, onEdit, onDelete, onComplete, canDelete }) => (
  <div className="card overflow-auto">
    <table className="w-full text-sm">
      <thead>
        <tr className="text-left border-b">
          <th className="p-2">Date</th>
          <th className="p-2">Employee</th>
          <th className="p-2">Title</th>
          <th className="p-2">Department</th>
          <th className="p-2">Status</th>
          <th className="p-2">Actions</th>
        </tr>
      </thead>
      <tbody>
        {tasks.map((task) => (
          <tr key={task.id} className="border-b border-slate-200 dark:border-slate-800">
            <td className="p-2">{task.task_date?.slice(0, 10)}</td>
            <td className="p-2">{task.employee_name}</td>
            <td className="p-2">{task.title}</td>
            <td className="p-2">{task.department}</td>
            <td className="p-2">{task.status}</td>
            <td className="p-2 flex gap-2">
              <button onClick={() => onEdit(task)} className="text-blue-500">Edit</button>
              {task.status !== 'Completed' && <button onClick={() => onComplete(task.id)} className="text-green-500">Complete</button>}
              {canDelete && <button onClick={() => onDelete(task.id)} className="text-red-500">Delete</button>}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default TaskTable;
