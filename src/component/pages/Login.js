// src/component/pages/Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiEye, FiEyeOff, FiMail, FiLock, FiHome } from 'react-icons/fi';

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = JSON.parse(localStorage.getItem('users')) || [];

    const user = users.find(
      (u) => u.email === form.email && u.password === form.password
    );

    if (!user) {
      setError('Email ou mot de passe incorrect.');
      return;
    }

    localStorage.setItem('user', JSON.stringify(user));

    if (user.role === 'admin') navigate('/admin');
    else if (user.role === 'parent') navigate('/parent');
    else if (user.role === 'enseignant') navigate('/enseignant');
    else navigate('/');
  };

  const handleGoHome = () => {
    navigate('/');
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Connexion</h2>

      <form onSubmit={handleSubmit} style={styles.form}>
        {error && <p style={styles.error}>{error}</p>}

        <div style={styles.inputGroup}>
          <FiMail style={styles.icon} />
          <input
            type="email"
            name="email"
            placeholder="Email"
            required
            value={form.email}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <FiLock style={styles.icon} />
          <input
            type={showPassword ? 'text' : 'password'}
            name="password"
            placeholder="Mot de passe"
            required
            value={form.password}
            onChange={handleChange}
            style={styles.input}
          />
          <span
            style={styles.eyeIcon}
            onClick={() => setShowPassword((prev) => !prev)}
          >
            {showPassword ? <FiEyeOff /> : <FiEye />}
          </span>
        </div>

        <button type="submit" style={styles.button}>
          Se connecter
        </button>
      </form>

      {/* 🏠 Bouton retour à l'accueil */}
      <button onClick={handleGoHome} style={styles.homeButton}>
        <FiHome style={{ marginRight: '8px' }} /> Retour à l'accueil
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '400px',
    margin: '60px auto',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: 'white',
    transition: 'all 0.3s ease',
    textAlign: 'center',
  },
  title: {
    marginBottom: '20px',
    color: '#00796b',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '15px',
  },
  inputGroup: {
    position: 'relative',
    display: 'flex',
    alignItems: 'center',
  },
  icon: {
    position: 'absolute',
    left: '10px',
    color: '#888',
    fontSize: '18px',
  },
  eyeIcon: {
    position: 'absolute',
    right: '10px',
    cursor: 'pointer',
    color: '#888',
    fontSize: '18px',
  },
  input: {
    width: '100%',
    padding: '10px 40px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    outline: 'none',
    transition: 'border 0.3s ease',
  },
  button: {
    backgroundColor: '#00796b',
    color: 'white',
    border: 'none',
    padding: '12px',
    borderRadius: '8px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background 0.3s ease',
  },
  homeButton: {
    marginTop: '20px',
    backgroundColor: '#004d40',
    color: 'white',
    border: 'none',
    padding: '10px 20px',
    borderRadius: '25px',
    fontSize: '15px',
    cursor: 'pointer',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
    transition: 'background 0.3s ease',
  },
  error: {
    color: 'red',
    fontSize: '14px',
    textAlign: 'center',
  },
};
