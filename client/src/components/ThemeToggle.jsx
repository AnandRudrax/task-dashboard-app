const ThemeToggle = ({ dark, onToggle }) => (
  <button className="px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700" onClick={onToggle}>
    {dark ? '☀️ Light' : '🌙 Dark'}
  </button>
);

export default ThemeToggle;
