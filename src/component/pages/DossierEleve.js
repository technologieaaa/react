import React from 'react';

export default function DossierEtudiant() {
  // Exemple de données (tu peux les récupérer depuis un backend ou localStorage)
  const eleve = {
    nom: 'Ben Salah',
    prenom: 'Aymen',
    age: 10,
    niveau: '5ème année',
    ecole: 'École Primaire El Wifak',
    adresse: 'Rue de la liberté, Tunis',
    dateInscription: '2025-09-01',
    tuteur: 'Salah Ben Salah',
    telephone: '+216 20 123 456',
    email: 'aymen.bensalah@example.com',
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>📁 Dossier de l’Étudiant</h2>

      <div style={styles.section}>
        <h3>Informations personnelles</h3>
        <p><strong>Nom :</strong> {eleve.nom}</p>
        <p><strong>Prénom :</strong> {eleve.prenom}</p>
        <p><strong>Âge :</strong> {eleve.age} ans</p>
        <p><strong>Niveau :</strong> {eleve.niveau}</p>
        <p><strong>École :</strong> {eleve.ecole}</p>
      </div>

      <div style={styles.section}>
        <h3>Détails de l’inscription</h3>
        <p><strong>Date d’inscription :</strong> {eleve.dateInscription}</p>
        <p><strong>Tuteur :</strong> {eleve.tuteur}</p>
        <p><strong>Téléphone :</strong> {eleve.telephone}</p>
        <p><strong>Email :</strong> {eleve.email}</p>
        <p><strong>Adresse :</strong> {eleve.adresse}</p>
      </div>

      <button onClick={handlePrint} style={styles.button}>🖨️ Imprimer le dossier</button>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: '800px',
    margin: '40px auto',
    padding: '30px',
    backgroundColor: '#fff',
    boxShadow: '0 0 20px rgba(0,0,0,0.1)',
    borderRadius: '8px',
    fontFamily: "'Segoe UI', sans-serif",
    color: '#333',
  },
  title: {
    textAlign: 'center',
    marginBottom: '30px',
    color: '#2c3e50',
  },
  section: {
    marginBottom: '25px',
    paddingBottom: '15px',
    borderBottom: '1px solid #ddd',
  },
  button: {
    marginTop: '20px',
    padding: '12px 20px',
    fontSize: '16px',
    backgroundColor: '#3498db',
    color: '#fff',
    border: 'none',
    borderRadius: '6px',
    cursor: 'pointer',
    display: 'block',
    marginLeft: 'auto',
    marginRight: 'auto',
  }
};
