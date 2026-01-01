// src/pages/Presence.js
import React, { useState } from "react";
import { motion } from "framer-motion";

export default function Presence() {
  const [eleves, setEleves] = useState([
    { id: 1, nom: "Ben Ali", prenom: "Sami", classe: "4", present: false },
    { id: 2, nom: "Trabelsi", prenom: "Amira", classe: "4", present: true },
    { id: 3, nom: "Hachicha", prenom: "Mouna", classe: "3", present: false },
  ]);

  const [search, setSearch] = useState("");
  const [nouveau, setNouveau] = useState({ nom: "", prenom: "", classe: "" });

  const ajouterEleve = (e) => {
    e.preventDefault();
    if (!nouveau.nom || !nouveau.prenom || !nouveau.classe) {
      alert("⚠️ Veuillez remplir tous les champs !");
      return;
    }
    setEleves((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        nom: nouveau.nom,
        prenom: nouveau.prenom,
        classe: nouveau.classe,
        present: false,
      },
    ]);
    setNouveau({ nom: "", prenom: "", classe: "" });
  };

  const togglePresence = (id) => {
    setEleves((prev) =>
      prev.map((e) => (e.id === id ? { ...e, present: !e.present } : e))
    );
  };

  const filteredEleves = eleves.filter(
    (e) =>
      e.nom.toLowerCase().includes(search.toLowerCase()) ||
      e.prenom.toLowerCase().includes(search.toLowerCase()) ||
      e.classe.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={styles.page}>
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5 }}
        style={styles.title}
      >
        📋 Gestion de la Présence des Étudiants
      </motion.h2>

      {/* 🔍 Recherche */}
      <input
        type="text"
        placeholder="🔍 Rechercher par nom, prénom ou classe..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        style={styles.search}
      />

      {/* ➕ Ajout d’un élève */}
      <form onSubmit={ajouterEleve} style={styles.form}>
        <input
          type="text"
          placeholder="Nom"
          value={nouveau.nom}
          onChange={(e) => setNouveau({ ...nouveau, nom: e.target.value })}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Prénom"
          value={nouveau.prenom}
          onChange={(e) => setNouveau({ ...nouveau, prenom: e.target.value })}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Classe"
          value={nouveau.classe}
          onChange={(e) => setNouveau({ ...nouveau, classe: e.target.value })}
          style={styles.input}
        />
        <button type="submit" style={styles.btnAdd}>
          ➕ Ajouter
        </button>
      </form>

      {/* 🧾 Tableau */}
      <motion.table
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
        style={styles.table}
      >
        <thead>
          <tr>
            <th>Nom</th>
            <th>Prénom</th>
            <th>Classe</th>
            <th>Statut</th>
          </tr>
        </thead>
        <tbody>
          {filteredEleves.map((eleve) => (
            <motion.tr
              key={eleve.id}
              whileHover={{ scale: 1.02 }}
              style={{
                backgroundColor: eleve.present ? "#d1f7c4" : "#ffd7d7",
                transition: "0.3s",
              }}
            >
              <td>{eleve.nom}</td>
              <td>{eleve.prenom}</td>
              <td>{eleve.classe}</td>
              <td>
                <button
                  onClick={() => togglePresence(eleve.id)}
                  style={{
                    ...styles.btnPresence,
                    backgroundColor: eleve.present ? "#4caf50" : "#f44336",
                  }}
                >
                  {eleve.present ? "Présent ✅" : "Absent ❌"}
                </button>
              </td>
            </motion.tr>
          ))}
        </tbody>
      </motion.table>

      {/* ✅ Résumé */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        style={styles.summary}
      >
        <strong>✅ Présents :</strong> {eleves.filter((e) => e.present).length} / {eleves.length}
        <br />
        <strong>❌ Absents :</strong> {eleves.filter((e) => !e.present).length}
      </motion.div>
    </div>
  );
}

// 🎨 Styles modernes
const styles = {
  page: {
    padding: "30px",
    background: "linear-gradient(to bottom right, #f0f4ff, #f9fbfd)",
    minHeight: "100vh",
    fontFamily: "'Poppins', sans-serif",
  },
  title: {
    color: "#0d47a1",
    textAlign: "center",
    marginBottom: "30px",
    fontSize: "28px",
  },
  search: {
    width: "100%",
    padding: "12px",
    borderRadius: "10px",
    border: "1px solid #ccc",
    marginBottom: "25px",
    fontSize: "16px",
  },
  form: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    flex: 1,
    padding: "10px",
    border: "1px solid #ccc",
    borderRadius: "8px",
    fontSize: "14px",
  },
  btnAdd: {
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    borderRadius: "8px",
    padding: "10px 14px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    backgroundColor: "white",
    borderRadius: "10px",
    overflow: "hidden",
    boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  },
  btnPresence: {
    color: "white",
    border: "none",
    borderRadius: "6px",
    padding: "6px 12px",
    cursor: "pointer",
    fontWeight: "bold",
    transition: "0.3s",
  },
  summary: {
    marginTop: "30px",
    textAlign: "center",
    fontSize: "18px",
    background: "#e3f2fd",
    borderRadius: "10px",
    padding: "10px",
    fontWeight: "500",
    color: "#0d47a1",
  },
};
