import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import Login from './pages/Login';
import Register from './pages/Register';
import Chat from './pages/Chat';
import './index.css'; // Make sure Tailwind is loaded

function App() {
  // Simple check to see if user is logged in
  const user = localStorage.getItem('userInfo');

  return (
    <BrowserRouter>
      <div className="min-h-screen bg-gray-900 text-white font-sans selection:bg-indigo-500 selection:text-white">
        <Routes>
          {/* If user is logged in, show chat. Otherwise, redirect to login */}
          <Route path="/" element={user ? <Chat /> : <Navigate to="/login" />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Routes>
      </div>
    </BrowserRouter>
  )
}

export default App;
