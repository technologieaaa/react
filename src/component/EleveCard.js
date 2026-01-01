// src/component/eleve/EleveCard.js
import React from 'react';

export default function EleveCard({ eleve }) {
  const { nom, prenom, age, classe, genre } = eleve;

  return (
    <div style={styles.card}>
      <div style={styles.header}>
        <h3>{prenom} {nom}</h3>
        <span style={styles.genre}>{genre}</span>
      </div>
      <div style={styles.info}>
        <p><strong>Âge:</strong> {age} ans</p>
        <p><strong>Classe:</strong> {classe}</p>
      </div>
    </div>
  );
}

const styles = {
  card: {
    boxShadow: '0 4px 8px rgba(0,0,0,0.1)',
    borderRadius: '10px',
    padding: '20px',
    margin: '15px',
    backgroundColor: '#fff',
    maxWidth: '280px',
    transition: 'transform 0.2s',
    cursor: 'pointer',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '15px',
  },
  genre: {
    padding: '5px 10px',
    borderRadius: '20px',
    backgroundColor: '#007bff',
    color: 'white',
    fontSize: '0.8rem',
    fontWeight: 'bold',
  },
  info: {
    color: '#555',
  }
};
