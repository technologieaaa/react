// =============================
// 📘 BACKEND ÉCOLE - server.js
// =============================

import express from "express";
import mysql from "mysql2";
import cors from "cors";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

// =============================
// 💾 Connexion MySQL
// =============================
const db = mysql.createConnection({
  host: "localhost",
  user: "root",       // adapte selon ton XAMPP
  password: "",       // ton mot de passe phpMyAdmin
  database: "ecole_app"
});

db.connect((err) => {
  if (err) throw err;
  console.log("✅ Connecté à la base MySQL");
});

// =============================
// 🧱 TABLES AUTOMATIQUES (si non créées)
// =============================
db.query(`
CREATE TABLE IF NOT EXISTS utilisateurs (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100),
  email VARCHAR(100) UNIQUE,
  mot_de_passe VARCHAR(255),
  role ENUM('admin','enseignant','parent','etudiant') NOT NULL
)`);

db.query(`
CREATE TABLE IF NOT EXISTS eleves (
  id INT AUTO_INCREMENT PRIMARY KEY,
  nom VARCHAR(100),
  prenom VARCHAR(100),
  age INT,
  genre VARCHAR(10),
  classe VARCHAR(50),
  codeParent VARCHAR(50),
  absences INT DEFAULT 0,
  remarques TEXT
)`);

db.query(`
CREATE TABLE IF NOT EXISTS notes (
  id INT AUTO_INCREMENT PRIMARY KEY,
  id_eleve INT,
  matiere VARCHAR(100),
  valeur FLOAT,
  FOREIGN KEY (id_eleve) REFERENCES eleves(id) ON DELETE CASCADE
)`);

// =============================
// 🔐 AUTHENTIFICATION
// =============================

// Inscription utilisateur
app.post("/api/register", (req, res) => {
  const { nom, email, mot_de_passe, role } = req.body;
  const hash = bcrypt.hashSync(mot_de_passe, 10);
  const sql = "INSERT INTO utilisateurs (nom, email, mot_de_passe, role) VALUES (?, ?, ?, ?)";
  db.query(sql, [nom, email, hash, role], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: "✅ Utilisateur créé avec succès" });
  });
});

// Connexion utilisateur
app.post("/api/login", (req, res) => {
  const { email, mot_de_passe } = req.body;
  const sql = "SELECT * FROM utilisateurs WHERE email = ?";
  db.query(sql, [email], (err, result) => {
    if (err || result.length === 0) return res.status(400).json({ message: "Utilisateur non trouvé" });

    const user = result[0];
    const valid = bcrypt.compareSync(mot_de_passe, user.mot_de_passe);
    if (!valid) return res.status(401).json({ message: "Mot de passe incorrect" });

    const token = jwt.sign({ id: user.id, role: user.role }, "SECRET_KEY", { expiresIn: "2h" });
    res.json({ message: "Connexion réussie ✅", token, role: user.role });
  });
});

// =============================
// 👨‍🎓 GESTION DES ÉLÈVES
// =============================

// ➕ Ajouter un élève
app.post("/api/eleves", (req, res) => {
  const { nom, prenom, age, genre, classe, codeParent } = req.body;
  const sql = "INSERT INTO eleves (nom, prenom, age, genre, classe, codeParent) VALUES (?, ?, ?, ?, ?, ?)";
  db.query(sql, [nom, prenom, age, genre, classe, codeParent], (err) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json({ message: "Élève ajouté avec succès ✅" });
  });
});

// 📋 Lister tous les élèves
app.get("/api/eleves", (req, res) => {
  db.query("SELECT * FROM eleves", (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(result);
  });
});

// 🧾 Notes d’un élève
app.get("/api/eleves/:id/notes", (req, res) => {
  const { id } = req.params;
  db.query("SELECT * FROM notes WHERE id_eleve = ?", [id], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    res.json(result);
  });
});

// ➕ Ajouter une note à un élève
app.post("/api/eleves/:id/notes", (req, res) => {
  const { id } = req.params;
  const { matiere, valeur } = req.body;
  db.query(
    "INSERT INTO notes (id_eleve, matiere, valeur) VALUES (?, ?, ?)",
    [id, matiere, valeur],
    (err) => {
      if (err) return res.status(500).json({ message: err.message });
      res.json({ message: "Note ajoutée ✅" });
    }
  );
});

// =============================
// 🧑‍🤝‍🧑 ACCÈS PARENT (par codeParent)
// =============================
app.get("/api/parent/:codeParent", (req, res) => {
  const { codeParent } = req.params;
  db.query("SELECT * FROM eleves WHERE codeParent = ?", [codeParent], (err, result) => {
    if (err) return res.status(500).json({ message: err.message });
    if (result.length === 0) return res.status(404).json({ message: "Code parent introuvable" });

    // On récupère aussi les notes de l'élève
    const eleve = result[0];
    db.query("SELECT matiere, valeur FROM notes WHERE id_eleve = ?", [eleve.id], (err2, notes) => {
      if (err2) return res.status(500).json({ message: err2.message });
      eleve.notes = notes;
      res.json(eleve);
    });
  });
});

// =============================
// 🌐 ROUTE DE TEST
// =============================
app.get("/", (req, res) => {
  res.send("🚀 Serveur backend école en ligne !");
});

// =============================
// 🚀 LANCEMENT DU SERVEUR
// =============================
const PORT = 5000;
app.listen(PORT, () => console.log(`✅ Serveur en cours sur http://localhost:${PORT}`));
