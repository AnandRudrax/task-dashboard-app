import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import { useAuth } from './context/AuthContext';

const App = () => {
  const { user } = useAuth();

  return user ? <DashboardPage /> : <AuthPage />;
};

export default App;
