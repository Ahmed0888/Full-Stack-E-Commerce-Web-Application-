import { Routes, Route } from 'react-router-dom';
import SignupForm from '../SignUp/SignUp';
import LoginForm from '../login/login';
import Home from '../Home/Home';
import Dashboard from '../Dashboard/Dashboard';
import Profile from '../Profile/Profile';

function Router() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/login" element={<LoginForm />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
    </div>
  );
}

export default Router;
