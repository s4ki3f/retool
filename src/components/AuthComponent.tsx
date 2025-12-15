import React, { useState } from 'react';
import { User, LogIn, LogOut } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export function AuthComponent() {
  const { user, login, logout, isLoading } = useAuth();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password');
      return;
    }

    const success = await login(username, password);
    if (!success) {
      setError('Invalid credentials. Please try again.');
    } else {
      setUsername('');
      setPassword('');
    }
  };

  if (user) {
    return (
      <div className="auth-container authenticated">
        <div className="user-info">
          <User size={20} />
          <span>Welcome, {user.username}</span>
        </div>
        <button 
          onClick={logout}
          className="logout-btn"
          type="button"
        >
          <LogOut size={16} />
          Logout
        </button>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <form onSubmit={handleLogin} className="login-form">
        <h3>Login to manage dashboard</h3>
        {error && <div className="error-message">{error}</div>}
        
        <div className="form-group">
          <label htmlFor="username">Username:</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            disabled={isLoading}
            placeholder="Enter username"
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            id="password"
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
            placeholder="Enter password"
          />
        </div>
        
        <button 
          type="submit" 
          disabled={isLoading}
          className="login-btn"
        >
          <LogIn size={16} />
          {isLoading ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div>
  );
}