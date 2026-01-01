// src/component/pages/AdminDashboard.js
import React, { useState, useEffect } from "react";

export default function AdminDashboard() {
  // Données élèves
  const [inscriptions, setInscriptions] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [filters, setFilters] = useState({ classe: "all", genre: "all" });
  const [sortBy, setSortBy] = useState("");

  // Données enseignants
  const [enseignants, setEnseignants] = useState([
    { nom: "Mansouri", prenom: "Hatem", matiere: "Mathématiques", classe: "CM1" },
    { nom: "Ben Saad", prenom: "Sarra", matiere: "Français", classe: "CM2" },
    { nom: "Trabelsi", prenom: "Omar", matiere: "Informatique", classe: "CE2" },
  ]);

  const [newEnseignant, setNewEnseignant] = useState({
    nom: "",
    prenom: "",
    matiere: "",
    classe: "",
  });

  // Charger élèves depuis localStorage
  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("inscriptions")) || [];
    setInscriptions(data);
  }, []);

  // Filtrer et trier les élèves à chaque modification
  useEffect(() => {
    let result = [...inscriptions];
    if (filters.classe !== "all") result = result.filter((e) => e.classe === filters.classe);
    if (filters.genre !== "all") result = result.filter((e) => e.genre === filters.genre);

    if (sortBy === "nom") result.sort((a, b) => a.nom.localeCompare(b.nom));
    else if (sortBy === "age") result.sort((a, b) => a.age - b.age);

    setFiltered(result);
  }, [inscriptions, filters, sortBy]);

  // Gestion élèves
  const handleDeleteEleve = (index) => {
    if (!window.confirm("Voulez-vous vraiment supprimer cet élève ?")) return;
    const updated = inscriptions.filter((_, i) => i !== index);
    setInscriptions(updated);
    localStorage.setItem("inscriptions", JSON.stringify(updated));
  };

  // Gestion enseignants
  const handleAddEnseignant = () => {
    if (!newEnseignant.nom || !newEnseignant.prenom || !newEnseignant.matiere || !newEnseignant.classe) {
      alert("Veuillez remplir tous les champs !");
      return;
    }
    setEnseignants([...enseignants, newEnseignant]);
    setNewEnseignant({ nom: "", prenom: "", matiere: "", classe: "" });
  };

  const handleDeleteEnseignant = (index) => {
    if (!window.confirm("Supprimer cet enseignant ?")) return;
    setEnseignants(enseignants.filter((_, i) => i !== index));
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h2 style={styles.title}>📊 Tableau de bord Administrateur</h2>
      </div>

      {/* === STATISTIQUES === */}
      <div style={styles.cardContainer}>
        <div style={{ ...styles.card, background: "#2196f3", color: "white" }}>
          <h3>👨‍🎓 Total élèves</h3>
          <p style={styles.statNumber}>{filtered.length}</p>
        </div>
        <div style={{ ...styles.card, background: "#4caf50", color: "white" }}>
          <h3>👩‍🏫 Enseignants</h3>
          <p style={styles.statNumber}>{enseignants.length}</p>
        </div>
        <div style={{ ...styles.card, background: "#ff9800", color: "white" }}>
          <h3>🏫 Classes actives</h3>
          <p style={styles.statNumber}>{new Set(filtered.map((e) => e.classe)).size || 0}</p>
        </div>
      </div>

      {/* === GESTION DES ÉLÈVES === */}
      <h3 style={styles.sectionTitle}>🎓 Gestion des élèves</h3>
      <div style={styles.filterBar}>
        <label>
          Classe :
          <select
            value={filters.classe}
            onChange={(e) => setFilters({ ...filters, classe: e.target.value })}
            style={styles.select}
          >
            <option value="all">Toutes</option>
            <option value="CP">CP</option>
            <option value="CE1">CE1</option>
            <option value="CE2">CE2</option>
            <option value="CM1">CM1</option>
            <option value="CM2">CM2</option>
          </select>
        </label>

        <label>
          Genre :
          <select
            value={filters.genre}
            onChange={(e) => setFilters({ ...filters, genre: e.target.value })}
            style={styles.select}
          >
            <option value="all">Tous</option>
            <option value="Fille">Fille</option>
            <option value="Garçon">Garçon</option>
          </select>
        </label>

        <label>
          Trier par :
          <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} style={styles.select}>
            <option value="">---</option>
            <option value="nom">Nom</option>
            <option value="age">Âge</option>
          </select>
        </label>
      </div>

      {filtered.length === 0 ? (
        <p style={styles.noData}>Aucun élève trouvé.</p>
      ) : (
        <div style={styles.tableContainer}>
          <table style={styles.table}>
            <thead>
              <tr style={styles.tableHeader}>
                <th>Nom</th>
                <th>Prénom</th>
                <th>Âge</th>
                <th>Genre</th>
                <th>Classe</th>
                <th>Code parent</th> {/* ✅ Nouvelle colonne */}
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((eleve, idx) => (
                <tr key={idx} style={styles.tableRow}>
                  <td>{eleve.nom}</td>
                  <td>{eleve.prenom}</td>
                  <td>{eleve.age}</td>
                  <td>{eleve.genre}</td>
                  <td>{eleve.classe}</td>
                  <td>{eleve.codeParent}</td> {/* ✅ Affiche le code */}
                  <td>
                    <button onClick={() => handleDeleteEleve(idx)} style={styles.deleteBtn}>
                      ❌ Supprimer
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {/* === GESTION DES ENSEIGNANTS === */}
      <h3 style={styles.sectionTitle}>👩‍🏫 Gestion des enseignants</h3>

      {/* Formulaire ajout enseignant */}
      <div style={{ ...styles.filterBar, justifyContent: "flex-start", flexWrap: "wrap" }}>
        <input
          type="text"
          placeholder="Nom"
          value={newEnseignant.nom}
          onChange={(e) => setNewEnseignant({ ...newEnseignant, nom: e.target.value })}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Prénom"
          value={newEnseignant.prenom}
          onChange={(e) => setNewEnseignant({ ...newEnseignant, prenom: e.target.value })}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Matière"
          value={newEnseignant.matiere}
          onChange={(e) => setNewEnseignant({ ...newEnseignant, matiere: e.target.value })}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Classe"
          value={newEnseignant.classe}
          onChange={(e) => setNewEnseignant({ ...newEnseignant, classe: e.target.value })}
          style={styles.input}
        />
        <button onClick={handleAddEnseignant} style={styles.addBtn}>
          ➕ Ajouter
        </button>
      </div>

      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr style={styles.tableHeader}>
              <th>Nom</th>
              <th>Prénom</th>
              <th>Matière</th>
              <th>Classe assignée</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {enseignants.map((ens, index) => (
              <tr key={index} style={styles.tableRow}>
                <td>{ens.nom}</td>
                <td>{ens.prenom}</td>
                <td>{ens.matiere}</td>
                <td>{ens.classe}</td>
                <td>
                  <button onClick={() => handleDeleteEnseignant(index)} style={styles.deleteBtn}>
                    ❌ Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// Styles identiques à ton code précédent
const styles = {
  page: {
    background: "linear-gradient(135deg, #f0f4f8, #d9e7f7)",
    minHeight: "100vh",
    padding: "30px",
    fontFamily: "'Poppins', sans-serif",
  },
  header: { textAlign: "center", marginBottom: "25px" },
  title: {
    color: "#0d47a1",
    fontSize: "30px",
    fontWeight: "700",
    textTransform: "uppercase",
    letterSpacing: "1px",
    textShadow: "1px 1px 3px rgba(0,0,0,0.2)",
  },
  sectionTitle: {
    marginTop: "40px",
    color: "#0d47a1",
    fontSize: "24px",
    fontWeight: "600",
    textAlign: "left",
    borderBottom: "2px solid #1976d2",
    paddingBottom: "5px",
  },
  cardContainer: { display: "flex", justifyContent: "space-around", flexWrap: "wrap", gap: "25px", marginBottom: "30px" },
  card: {
    padding: "25px",
    borderRadius: "15px",
    width: "250px",
    textAlign: "center",
    boxShadow: "0 8px 20px rgba(0,0,0,0.15)",
    transition: "transform 0.2s",
  },
  statNumber: { fontSize: "28px", fontWeight: "700", marginTop: "10px" },
  filterBar: {
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    gap: "20px",
    flexWrap: "wrap",
    background: "#ffffffdd",
    padding: "15px 20px",
    borderRadius: "12px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    marginBottom: "25px",
  },
  select: { marginLeft: "5px", padding: "8px 10px", borderRadius: "8px", border: "1px solid #1976d2", outline: "none", fontWeight: "500" },
  input: { padding: "8px 10px", borderRadius: "8px", border: "1px solid #1976d2", outline: "none", marginRight: "10px", marginBottom: "5px", fontWeight: "500" },
  addBtn: {
    backgroundColor: "#1976d2",
    color: "white",
    border: "none",
    padding: "9px 16px",
    borderRadius: "10px",
    cursor: "pointer",
    fontWeight: "600",
    transition: "background 0.2s",
  },
  tableContainer: {
    background: "white",
    borderRadius: "12px",
    boxShadow: "0 6px 18px rgba(0,0,0,0.1)",
    overflowX: "auto",
    marginTop: "10px",
  },
  table: { width: "100%", borderCollapse: "collapse", minWidth: "600px" },
  tableHeader: { background: "#1976d2", color: "white", fontWeight: "600" },
  tableRow: { transition: "background 0.2s", cursor: "default" },
  deleteBtn: {
    backgroundColor: "#e53935",
    color: "white",
    border: "none",
    padding: "6px 12px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "500",
    transition: "background 0.2s",
  },
  noData: { textAlign: "center", color: "#555", fontSize: "18px", marginTop: "40px", fontStyle: "italic" },
};
