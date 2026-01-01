import React, { useState } from 'react';

export default function ParentDashboard() {
  const [code, setCode] = useState('');
  const [eleve, setEleve] = useState(null);
  const [error, setError] = useState('');

  const handleLogin = () => {
    const eleves = JSON.parse(localStorage.getItem('inscriptions')) || [];
    const found = eleves.find(e => e.codeParent?.toUpperCase() === code.trim().toUpperCase());
    if (found) {
      setEleve(found);
      setError('');
    } else {
      setEleve(null);
      setError('Code incorrect !');
    }
  };

  const handleLogout = () => {
    setEleve(null);
    setCode('');
    setError('');
  };

  if (!eleve) {
    return (
      <div style={styles.container}>
        <div style={styles.card}>
          <h2 style={styles.title}>🔑 Accès Parent</h2>
          <input
            type="text"
            placeholder="Entrez le code de votre enfant"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            style={styles.input}
          />
          <button onClick={handleLogin} style={styles.button}>Valider</button>
          {error && <p style={styles.error}>{error}</p>}
        </div>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>👨‍👩‍👧 Informations de {eleve.prenom} {eleve.nom}</h2>

        <div style={styles.infoRow}><strong>Classe :</strong> {eleve.classe}</div>
        <div style={styles.infoRow}><strong>Âge :</strong> {eleve.age}</div>
        <div style={styles.infoRow}><strong>Genre :</strong> {eleve.genre}</div>
        <div style={styles.infoRow}><strong>Absences :</strong> <span style={styles.absences}>{eleve.absences || 0}</span></div>

        <div style={styles.section}>
          <strong>Notes :</strong>
          <ul style={styles.list}>
            {(eleve.notes && eleve.notes.length > 0) ?
              eleve.notes.map((n, idx) => <li key={idx}>{n.matiere}: {n.valeur}/20</li>)
              : <li>Aucune note pour le moment</li>}
          </ul>
        </div>

        <div style={styles.section}>
          <strong>Remarques :</strong>
          <p>{eleve.remarques || 'Aucune'}</p>
        </div>

        <div style={styles.section}>
          <strong>Activités :</strong>
          <p>{(eleve.activites && eleve.activites.length > 0) ? eleve.activites.join(', ') : 'Aucune'}</p>
        </div>

        <div style={styles.section}>
          <strong>Code parent :</strong>
          <p>{eleve.codeParent}</p>
        </div>

        <button onClick={handleLogout} style={styles.buttonLogout}>🔄 Déconnexion</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    background: 'linear-gradient(135deg, #d9e7f7, #f0f4f8)',
    fontFamily: "'Poppins', sans-serif",
    padding: '20px'
  },
  card: {
    background: '#fff',
    borderRadius: '15px',
    padding: '30px',
    boxShadow: '0 12px 30px rgba(0,0,0,0.12)',
    width: '100%',
    maxWidth: '500px',
    transition: 'transform 0.3s, box-shadow 0.3s',
    cursor: 'default'
  },
  title: {
    textAlign: 'center',
    color: '#1976d2',
    marginBottom: '25px',
    fontSize: '1.9rem',
    fontWeight: '600'
  },
  input: {
    width: '100%',
    padding: '12px',
    marginBottom: '15px',
    borderRadius: '10px',
    border: '1px solid #ccc',
    fontSize: '1rem',
    outline: 'none',
    transition: 'all 0.3s'
  },
  button: {
    width: '100%',
    padding: '12px',
    borderRadius: '10px',
    border: 'none',
    backgroundColor: '#1976d2',
    color: '#fff',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    transition: 'background 0.3s',
    marginBottom: '10px'
  },
  buttonLogout: {
    width: '100%',
    padding: '12px',
    borderRadius: '10px',
    border: 'none',
    backgroundColor: '#28a745',
    color: '#fff',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    marginTop: '20px',
    transition: 'background 0.3s'
  },
  error: {
    color: '#e53935',
    marginTop: '10px',
    textAlign: 'center'
  },
  infoRow: {
    padding: '8px 0',
    fontSize: '1rem',
    borderBottom: '1px solid #eee'
  },
  section: {
    marginTop: '15px'
  },
  list: {
    marginTop: '5px',
    paddingLeft: '20px'
  },
  absences: {
    fontWeight: '600',
    color: '#e53935'
  }
};
