// src/components/pages/Contact.js
import React from 'react';
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope } from 'react-icons/fa';

export default function Contact() {
  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h1 style={styles.title}>Contactez-nous</h1>
        <p style={styles.subtitle}>
          Nous serions ravis de vous entendre ! Retrouvez-nous via les informations ci-dessous.
        </p>

        <div style={styles.cards}>
          <div style={styles.card}>
            <FaMapMarkerAlt style={styles.icon} />
            <h2 style={styles.cardTitle}>Adresse</h2>
            <p>123 Rue de l'Éducation, Tunis, Tunisie</p>
          </div>

          <div style={styles.card}>
            <FaPhoneAlt style={styles.icon} />
            <h2 style={styles.cardTitle}>Téléphone</h2>
            <p>+216 12 345 678</p>
          </div>

          <div style={styles.card}>
            <FaEnvelope style={styles.icon} />
            <h2 style={styles.cardTitle}>Email</h2>
            <p>contact@edukids.com</p>
          </div>
        </div>

        <div style={styles.mapContainer}>
          <iframe
            title="map"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3192.123456789!2d10.123456!3d36.123456!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd123456789abc%3A0x123456789abcdef!2sTunis!5e0!3m2!1sfr!2stn!4v1699999999999"
            style={styles.map}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    fontFamily: "'Poppins', sans-serif",
    background: 'linear-gradient(135deg, #fdfbfb, #ebedee)',
    padding: '60px 20px',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    maxWidth: '1000px',
    width: '100%',
    textAlign: 'center',
  },
  title: {
    fontSize: '3rem',
    fontWeight: '700',
    color: '#1e88e5',
    marginBottom: '10px',
  },
  subtitle: {
    fontSize: '1.2rem',
    color: '#555',
    marginBottom: '40px',
  },
  cards: {
    display: 'flex',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
    gap: '20px',
    marginBottom: '50px',
  },
  card: {
    background: '#fff',
    borderRadius: '20px',
    padding: '30px 20px',
    width: '250px',
    boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
    transition: 'all 0.3s ease',
  },
  cardTitle: {
    fontSize: '1.3rem',
    margin: '15px 0 10px',
    color: '#1e88e5',
  },
  icon: {
    fontSize: '2.5rem',
    color: '#1e88e5',
  },
  mapContainer: {
    width: '100%',
    height: '400px',
    borderRadius: '20px',
    overflow: 'hidden',
    boxShadow: '0 15px 35px rgba(0,0,0,0.1)',
  },
  map: {
    width: '100%',
    height: '100%',
    border: 0,
  },
};
