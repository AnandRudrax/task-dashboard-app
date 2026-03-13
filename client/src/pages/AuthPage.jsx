import { useState } from 'react';
import { useAuth } from '../context/AuthContext';

const AuthPage = () => {
  const { login, register } = useAuth();
  const [isLogin, setIsLogin] = useState(true);
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'worker' });
  const [error, setError] = useState('');

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await (isLogin ? login({ email: form.email, password: form.password }) : register(form));
    } catch (err) {
      setError(err.response?.data?.message || 'Authentication failed');
    }
  };

  return (
    <div className="min-h-screen grid place-items-center px-4">
      <form className="card max-w-md w-full space-y-3" onSubmit={submit}>
        <h1 className="text-2xl font-bold">{isLogin ? 'Login' : 'Register'} to Task Dashboard</h1>
        {!isLogin && (
          <input className="w-full p-2 rounded-lg border dark:bg-slate-950" placeholder="Name" onChange={(e) => setForm({ ...form, name: e.target.value })} />
        )}
        <input className="w-full p-2 rounded-lg border dark:bg-slate-950" placeholder="Email" onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input className="w-full p-2 rounded-lg border dark:bg-slate-950" placeholder="Password" type="password" onChange={(e) => setForm({ ...form, password: e.target.value })} />
        {!isLogin && (
          <select className="w-full p-2 rounded-lg border dark:bg-slate-950" onChange={(e) => setForm({ ...form, role: e.target.value })}>
            <option value="worker">Worker</option>
            <option value="manager">Manager</option>
            <option value="admin">Admin</option>
          </select>
        )}
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button className="w-full bg-brand-500 text-white p-2 rounded-lg">{isLogin ? 'Login' : 'Create account'}</button>
        <button type="button" onClick={() => setIsLogin(!isLogin)} className="text-sm text-brand-500">
          {isLogin ? 'Need an account? Register' : 'Already have an account? Login'}
        </button>
      </form>
    </div>
  );
};

export default AuthPage;
