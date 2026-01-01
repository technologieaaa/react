import React, { useState } from "react";

export default function ClassesEmploi() {
  // Liste des classes avec leurs emplois du temps
  const [classes] = useState([
    {
      nom: "CE1",
      emploi: {
        Lundi: ["Français", "Maths", "Sport"],
        Mardi: ["Lecture", "Sciences", "Anglais"],
        Mercredi: ["Français", "Musique"],
        Jeudi: ["Maths", "Histoire", "Informatique"],
        Vendredi: ["Lecture", "Arts plastiques"],
      },
    },
    {
      nom: "CE2",
      emploi: {
        Lundi: ["Lecture", "Maths", "Sport"],
        Mardi: ["Français", "Histoire", "Sciences"],
        Mercredi: ["Français", "Musique"],
        Jeudi: ["Anglais", "Maths", "Informatique"],
        Vendredi: ["Lecture", "Arts plastiques"],
      },
    },
    {
      nom: "CM1",
      emploi: {
        Lundi: ["Maths", "Français", "Sport"],
        Mardi: ["Sciences", "Anglais", "Lecture"],
        Mercredi: ["Musique", "Lecture"],
        Jeudi: ["Histoire", "Maths", "Informatique"],
        Vendredi: ["Français", "Arts plastiques"],
      },
    },
  ]);

  const [classeSelectionnee, setClasseSelectionnee] = useState(classes[0]);

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>🏫 Liste des Classes et Emplois du Temps</h2>

      {/* Liste des classes */}
      <div style={styles.classList}>
        {classes.map((classe, index) => (
          <button
            key={index}
            style={{
              ...styles.classButton,
              backgroundColor:
                classe.nom === classeSelectionnee.nom ? "#1976d2" : "#e3f2fd",
              color:
                classe.nom === classeSelectionnee.nom ? "white" : "#0d47a1",
            }}
            onClick={() => setClasseSelectionnee(classe)}
          >
            {classe.nom}
          </button>
        ))}
      </div>

      {/* Emploi du temps */}
      <div style={styles.scheduleContainer}>
        <h3 style={styles.subtitle}>
          📅 Emploi du temps : {classeSelectionnee.nom}
        </h3>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Jour</th>
              <th style={styles.th}>Matières</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(classeSelectionnee.emploi).map(([jour, matieres]) => (
              <tr key={jour}>
                <td style={styles.tdJour}>{jour}</td>
                <td style={styles.tdMatieres}>{matieres.join(", ")}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// 🎨 Styles
const styles = {
  container: {
    padding: "30px",
    fontFamily: "Arial, sans-serif",
    backgroundColor: "#f0f4f8",
    minHeight: "100vh",
  },
  title: {
    textAlign: "center",
    color: "#1976d2",
    marginBottom: "30px",
    fontSize: "2rem",
  },
  classList: {
    display: "flex",
    justifyContent: "center",
    gap: "15px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },
  classButton: {
    padding: "10px 20px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    transition: "0.3s ease",
  },
  scheduleContainer: {
    backgroundColor: "#fff",
    borderRadius: "10px",
    padding: "20px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
    maxWidth: "700px",
    margin: "0 auto",
  },
  subtitle: {
    textAlign: "center",
    color: "#0d47a1",
    marginBottom: "15px",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
  },
  th: {
    backgroundColor: "#1976d2",
    color: "white",
    padding: "10px",
    borderRadius: "4px",
  },
  tdJour: {
    fontWeight: "bold",
    color: "#0d47a1",
    padding: "8px",
    borderBottom: "1px solid #ddd",
    textAlign: "center",
  },
  tdMatieres: {
    padding: "8px",
    borderBottom: "1px solid #ddd",
  },
};
