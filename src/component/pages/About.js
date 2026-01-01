// src/components/pages/About.js
import React from 'react';
import { FiUsers, FiTarget, FiBookOpen } from 'react-icons/fi';

export default function About() {
  return (
    <div style={styles.container}>
      <div style={styles.content}>
        <h1 style={styles.title}>À propos de Petits Écoliers</h1>
        <p style={styles.intro}>
          <strong>Petits Écoliers</strong> est une plateforme éducative moderne dédiée aux écoles primaires.
          Elle facilite la communication entre enseignants, parents et élèves, tout en simplifiant la gestion scolaire.
        </p>

        <div style={styles.sections}>
          <div style={styles.section}>
            <FiTarget style={styles.icon} />
            <h3 style={styles.subtitle}>Notre Mission</h3>
            <p style={styles.text}>
              Offrir une expérience fluide et intuitive pour améliorer la communication et le suivi des élèves.
            </p>
          </div>

          <div style={styles.section}>
            <FiUsers style={styles.icon} />
            <h3 style={styles.subtitle}>Pour Qui ?</h3>
            <p style={styles.text}>
              Parents, enseignants et administrateurs — chacun dispose d’un espace adapté à ses besoins.
            </p>
          </div>

          <div style={styles.section}>
            <FiBookOpen style={styles.icon} />
            <h3 style={styles.subtitle}>Nos Valeurs</h3>
            <p style={styles.text}>
              Simplicité, transparence et sécurité. Nous croyons qu’un bon suivi scolaire favorise la réussite de chaque élève.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#f9fafc',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    fontFamily: "'Inter', sans-serif",
    padding: '50px 20px',
  },
  content: {
    backgroundColor: '#fff',
    borderRadius: '12px',
    padding: '40px 30px',
    maxWidth: '800px',
    width: '100%',
    boxShadow: '0 4px 15px rgba(0, 0, 0, 0.05)',
  },
  title: {
    textAlign: 'center',
    fontSize: '2rem',
    fontWeight: '700',
    color: '#1976d2',
    marginBottom: '20px',
  },
  intro: {
    textAlign: 'center',
    color: '#555',
    fontSize: '1.05rem',
    lineHeight: '1.6',
    marginBottom: '30px',
  },
  sections: {
    display: 'flex',
    flexDirection: 'column',
    gap: '25px',
  },
  section: {
    textAlign: 'center',
    backgroundColor: '#f4f6f8',
    borderRadius: '10px',
    padding: '20px',
    transition: 'transform 0.2s ease',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#1976d2',
    margin: '10px 0 8px',
  },
  text: {
    color: '#555',
    fontSize: '1rem',
    lineHeight: '1.5',
  },
  icon: {
    fontSize: '2rem',
    color: '#1976d2',
    marginBottom: '8px',
  },
};
