// src/component/pages/Register.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiMail, FiLock, FiHome, FiUserPlus } from 'react-icons/fi';

export default function Register() {
  const [form, setForm] = useState({ email: '', password: '', role: 'parent' });
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const users = JSON.parse(localStorage.getItem('users')) || [];
    const exists = users.find(u => u.email === form.email);

    if (exists) {
      setMessage('❌ Cet utilisateur existe déjà.');
      return;
    }

    users.push(form);
    localStorage.setItem('users', JSON.stringify(users));
    setMessage('✅ Compte créé avec succès !');

    setTimeout(() => {
      navigate('/login');
    }, 1500);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>Créer un compte</h2>
      {message && <p style={styles.message}>{message}</p>}

      <form onSubmit={handleSubmit} style={styles.form}>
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
            type="password"
            name="password"
            placeholder="Mot de passe"
            required
            value={form.password}
            onChange={handleChange}
            style={styles.input}
          />
        </div>

        <div style={styles.inputGroup}>
          <FiUserPlus style={styles.icon} />
          <select name="role" value={form.role} onChange={handleChange} style={styles.select}>
            <option value="parent">Parent</option>
            <option value="enseignant">Enseignant</option>
          </select>
        </div>

        <button type="submit" style={styles.button}>S'inscrire</button>
      </form>

      {/* ✅ Bouton Retour à l'accueil */}
      <button onClick={() => navigate('/')} style={styles.homeButton}>
        <FiHome style={{ marginRight: '6px' }} /> Retour à l'accueil
      </button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '420px',
    margin: '50px auto',
    padding: '30px',
    borderRadius: '12px',
    boxShadow: '0 6px 20px rgba(0,0,0,0.1)',
    fontFamily: 'Arial, sans-serif',
    backgroundColor: '#fff',
  },
  title: {
    textAlign: 'center',
    marginBottom: '20px',
    color: '#1e88e5',
  },
  message: {
    textAlign: 'center',
    marginBottom: '10px',
    fontWeight: 'bold',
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
  input: {
    width: '100%',
    padding: '10px 40px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    outline: 'none',
  },
  select: {
    width: '100%',
    padding: '10px 40px',
    fontSize: '16px',
    borderRadius: '8px',
    border: '1px solid #ccc',
    backgroundColor: 'white',
    outline: 'none',
  },
  button: {
    padding: '12px',
    fontSize: '16px',
    borderRadius: '8px',
    border: 'none',
    backgroundColor: '#1e88e5',
    color: 'white',
    cursor: 'pointer',
    fontWeight: 'bold',
    transition: 'background 0.3s',
  },
  homeButton: {
    marginTop: '15px',
    width: '100%',
    padding: '10px',
    backgroundColor: '#f5f5f5',
    color: '#333',
    border: '1px solid #ddd',
    borderRadius: '8px',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
    transition: 'all 0.3s ease',
  },
};
