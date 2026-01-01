import React from 'react';
import { Link } from 'react-router-dom';
import { FaSchool, FaBookOpen, FaChild, FaChalkboardTeacher } from 'react-icons/fa';

export default function Home() {
  return (
    <div style={styles.container}>
      {/* Section de bienvenue */}
      <header style={styles.header}>
        <h1 style={styles.title}>Bienvenue sur <span style={{ color: '#1976d2' }}>EduKids</span></h1>
        <p style={styles.subtitle}>
          Une plateforme moderne pour simplifier la gestion scolaire de votre école primaire.
        </p>
        <div style={styles.buttons}>
          <Link to="/login" style={styles.btnPrimary}>Se connecter</Link>
          <Link to="/register" style={styles.btnSecondary}>Créer un compte</Link>
        </div>
      </header>

      {/* Section des fonctionnalités */}
      <section style={styles.features}>
        <div style={styles.featureCard}>
          <FaSchool style={styles.icon} />
          <h3 style={styles.featureTitle}>Espace Administrateur</h3>
          <p style={styles.featureText}>Gérez les enseignants, les classes et les présences facilement.</p>
        </div>
        <div style={styles.featureCard}>
          <FaChalkboardTeacher style={styles.icon} />
          <h3 style={styles.featureTitle}>Espace Enseignant</h3>
          <p style={styles.featureText}>Suivez les élèves, notez leurs présences et partagez les devoirs.</p>
        </div>
        <div style={styles.featureCard}>
          <FaChild style={styles.icon} />
          <h3 style={styles.featureTitle}>Espace Parent</h3>
          <p style={styles.featureText}>Consultez les notes, absences et messages des enseignants.</p>
        </div>
        <div style={styles.featureCard}>
          <FaBookOpen style={styles.icon} />
          <h3 style={styles.featureTitle}>Apprentissage Simplifié</h3>
          <p style={styles.featureText}>Favorisez le suivi pédagogique grâce à des outils interactifs.</p>
        </div>
      </section>

      {/* Pied de page */}
      <footer style={styles.footer}>
        <p>© 2025 EduKids — Tous droits réservés</p>
      </footer>
    </div>
  );
}

const styles = {
  container: {
    fontFamily: 'Poppins, sans-serif',
    textAlign: 'center',
    color: '#333',
  },
  header: {
    background: 'linear-gradient(135deg, #1976d2, #42a5f5)',
    color: 'white',
    padding: '100px 20px 80px',
  },
  title: {
    fontSize: '42px',
    fontWeight: '700',
    marginBottom: '15px',
  },
  subtitle: {
    fontSize: '18px',
    marginBottom: '25px',
  },
  buttons: {
    display: 'flex',
    justifyContent: 'center',
    gap: '15px',
  },
  btnPrimary: {
    backgroundColor: 'white',
    color: '#1976d2',
    padding: '10px 18px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
    boxShadow: '0 2px 8px rgba(0,0,0,0.2)',
  },
  btnSecondary: {
    border: '2px solid white',
    color: 'white',
    padding: '10px 18px',
    borderRadius: '8px',
    textDecoration: 'none',
    fontWeight: '600',
  },
  features: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
    gap: '20px',
    padding: '60px 20px',
    backgroundColor: '#f5f5f5',
  },
  featureCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '25px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s ease',
  },
  icon: {
    fontSize: '40px',
    color: '#1976d2',
    marginBottom: '10px',
  },
  featureTitle: {
    fontSize: '20px',
    fontWeight: '600',
    marginBottom: '8px',
  },
  featureText: {
    fontSize: '15px',
    color: '#555',
  },
  footer: {
    backgroundColor: '#1976d2',
    color: 'white',
    padding: '15px',
    marginTop: '40px',
  },
};
