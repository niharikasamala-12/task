import React, { useState, FormEvent } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import { notify } from '../../services/notificationService';

export const RegisterForm: React.FC = () => {
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [password2, setPassword2] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (password !== password2) {
      notify("Passwords don't match.", 'error');
      return;
    }
    setSubmitting(true);
    try {
      await register({ username, email, password, password2 });
      navigate('/login');
    } catch (err) {
      notify('Registration failed. Try a different username.', 'error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="auth-form" data-testid="register-form">
      <h2>Create an account</h2>
      <label htmlFor="reg-username">Username</label>
      <input
        id="reg-username"
        data-testid="register-username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
        required
      />

      <label htmlFor="reg-email">Email</label>
      <input
        id="reg-email"
        type="email"
        data-testid="register-email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />

      <label htmlFor="reg-password">Password</label>
      <input
        id="reg-password"
        type="password"
        data-testid="register-password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />

      <label htmlFor="reg-password2">Confirm Password</label>
      <input
        id="reg-password2"
        type="password"
        data-testid="register-password2"
        value={password2}
        onChange={(e) => setPassword2(e.target.value)}
        required
      />

      <button type="submit" disabled={submitting} data-testid="register-submit">
        {submitting ? 'Creating...' : 'Register'}
      </button>
    </form>
  );
};
