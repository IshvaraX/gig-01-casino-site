import { useState } from 'react';
import './login.css';

const Login = ({ onLogin }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    if (username.trim() && password.trim()) {
      onLogin();
    }
  };

  const handleDemoLogin = () => {
    setUsername('demo_user');
    setPassword('demo_pass');
    onLogin();
  };

  return (
    <div className="login-page">
      <div className="login-container">
        <p className="login-eyebrow">Placeholder Casino</p>
        <h2>Welcome back, player</h2>
        <p className="login-text">Log in to access your wallet, rewards, and the full casino lobby.</p>
        <form onSubmit={handleSubmit}>
          <div>
            <label htmlFor="username">Username</label>
            <input
              type="text"
              id="username"
              name="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Enter username"
            />
          </div>
          <div>
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
            />
          </div>
          <button type="submit">Login</button>
        </form>
        <button type="button" className="demo-button" onClick={handleDemoLogin}>
          Login with demo ID
        </button>
      </div>
    </div>
  );
};

export default Login;
