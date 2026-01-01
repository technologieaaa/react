import React, { useState } from 'react';

// Générer un code unique
function generateCode(length = 6) {
  return Math.random().toString(36).substring(2, 2 + length).toUpperCase();
}

// Initialisation du formulaire
function initialForm() {
  return {
    nom: '',
    prenom: '',
    age: '',
    classe: '',
    genre: '',
    email: '',
    nomPere: '',
    nomMere: '',
    telephone: '',
    emailParent: '',
    activites: [],
    remarques: '',
    codeParent: ''
  };
}

export default function FormulaireInscription() {
  const [form, setForm] = useState(initialForm());
  const [errors, setErrors] = useState({});

  const classesOptions = ['CP', 'CE1', 'CE2', 'CM1', 'CM2'];
  const activitesOptions = ['Sport', 'Musique', 'Dessin', 'Théâtre', 'Danse'];

  // Validation des champs
  const validate = () => {
    const newErrors = {};
    if (!form.nom.trim()) newErrors.nom = 'Le nom est requis.';
    if (!form.prenom.trim()) newErrors.prenom = 'Le prénom est requis.';
    if (!form.age || form.age < 3 || form.age > 12) newErrors.age = "L'âge doit être entre 3 et 12 ans.";
    if (!form.classe) newErrors.classe = 'La classe est requise.';
    if (!form.genre) newErrors.genre = 'Le genre est requis.';
    if (!form.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.email = "L'email de l’élève n’est pas valide.";
    if (!form.nomPere.trim()) newErrors.nomPere = 'Le nom du père est requis.';
    if (!form.nomMere.trim()) newErrors.nomMere = 'Le nom de la mère est requis.';
    if (!form.telephone.match(/^[0-9]{8,}$/)) newErrors.telephone = 'Le numéro de téléphone doit contenir au moins 8 chiffres.';
    if (!form.emailParent.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) newErrors.emailParent = "L'email du parent n’est pas valide.";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Changement des champs
  const handleChange = e => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox') {
      setForm(prev => ({
        ...prev,
        activites: checked
          ? [...prev.activites, value]
          : prev.activites.filter(a => a !== value),
      }));
    } else {
      setForm(prev => ({ ...prev, [name]: value }));
    }
  };

  // Soumission du formulaire
  const handleSubmit = e => {
    e.preventDefault();
    if (!validate()) return;
    if (!window.confirm('Confirmez-vous l’inscription ?')) return;

    const formWithCode = { ...form, codeParent: generateCode() };
    const inscriptions = JSON.parse(localStorage.getItem('inscriptions')) || [];
    inscriptions.push(formWithCode);
    localStorage.setItem('inscriptions', JSON.stringify(inscriptions));

    alert(`Inscription enregistrée !\nCode parent : ${formWithCode.codeParent}`);
    setForm(formWithCode); // garder le code affiché pour que le parent le voie
  };

  return (
    <form onSubmit={handleSubmit} style={styles.form}>
      <h2>🧒 Formulaire d’inscription</h2>

      <label>Nom :</label>
      <input name="nom" value={form.nom} onChange={handleChange} style={errors.nom ? styles.inputError : styles.input} />
      {errors.nom && <p style={styles.error}>{errors.nom}</p>}

      <label>Prénom :</label>
      <input name="prenom" value={form.prenom} onChange={handleChange} style={errors.prenom ? styles.inputError : styles.input} />
      {errors.prenom && <p style={styles.error}>{errors.prenom}</p>}

      <label>Âge :</label>
      <input name="age" type="number" value={form.age} onChange={handleChange} style={errors.age ? styles.inputError : styles.input} />
      {errors.age && <p style={styles.error}>{errors.age}</p>}

      <label>Classe :</label>
      <select name="classe" value={form.classe} onChange={handleChange} style={errors.classe ? styles.inputError : styles.input}>
        <option value="">-- Sélectionnez la classe --</option>
        {classesOptions.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      {errors.classe && <p style={styles.error}>{errors.classe}</p>}

      <fieldset style={styles.fieldset}>
        <legend>Genre :</legend>
        {['Garçon', 'Fille'].map(g => (
          <label key={g}>
            <input type="radio" name="genre" value={g} checked={form.genre === g} onChange={handleChange} /> {g}
          </label>
        ))}
      </fieldset>
      {errors.genre && <p style={styles.error}>{errors.genre}</p>}

      <label>Email élève :</label>
      <input type="email" name="email" value={form.email} onChange={handleChange} style={errors.email ? styles.inputError : styles.input} />
      {errors.email && <p style={styles.error}>{errors.email}</p>}

      <label>Nom du père :</label>
      <input name="nomPere" value={form.nomPere} onChange={handleChange} style={errors.nomPere ? styles.inputError : styles.input} />
      {errors.nomPere && <p style={styles.error}>{errors.nomPere}</p>}

      <label>Nom de la mère :</label>
      <input name="nomMere" value={form.nomMere} onChange={handleChange} style={errors.nomMere ? styles.inputError : styles.input} />
      {errors.nomMere && <p style={styles.error}>{errors.nomMere}</p>}

      <label>Téléphone :</label>
      <input type="tel" name="telephone" value={form.telephone} onChange={handleChange} style={errors.telephone ? styles.inputError : styles.input} />
      {errors.telephone && <p style={styles.error}>{errors.telephone}</p>}

      <label>Email parent :</label>
      <input type="email" name="emailParent" value={form.emailParent} onChange={handleChange} style={errors.emailParent ? styles.inputError : styles.input} />
      {errors.emailParent && <p style={styles.error}>{errors.emailParent}</p>}

      <fieldset style={styles.fieldset}>
        <legend>Activités :</legend>
        {['Sport', 'Musique', 'Dessin', 'Théâtre', 'Danse'].map(a => (
          <label key={a}>
            <input type="checkbox" name="activites" value={a} checked={form.activites.includes(a)} onChange={handleChange} /> {a}
          </label>
        ))}
      </fieldset>

      <label>Remarques :</label>
      <textarea name="remarques" value={form.remarques} onChange={handleChange} style={{...styles.input, height: '70px'}} />

      {/* Champ code parent */}
      {form.codeParent && (
        <>
          <label>Code parent :</label>
          <input type="text" value={form.codeParent} readOnly style={{ ...styles.input, backgroundColor: '#e0e0e0', cursor: 'not-allowed' }} />
          <p style={{ fontSize: '0.85rem', color: '#555' }}>Conservez ce code pour accéder aux informations de votre enfant.</p>
        </>
      )}

      <button type="submit" style={styles.button}>✅ S'inscrire</button>
    </form>
  );
}

// Styles
const styles = {
  form: {
    maxWidth: '520px',
    margin: 'auto',
    padding: '2rem',
    backgroundColor: '#f9f9f9',
    borderRadius: '12px',
    boxShadow: '0 4px 15px rgba(0,0,0,0.1)',
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
  },
  input: { width: '100%', padding: '10px', margin: '5px 0 12px', borderRadius: '6px', border: '1px solid #ccc' },
  inputError: { width: '100%', padding: '10px', margin: '5px 0 12px', borderRadius: '6px', border: '1.5px solid red' },
  fieldset: { border: '1px solid #ccc', borderRadius: '6px', marginBottom: '15px', padding: '10px' },
  error: { color: 'red', fontSize: '0.85rem', marginTop: '-5px', marginBottom: '10px' },
  button: { width: '100%', padding: '14px', fontSize: '1.1rem', backgroundColor: '#007bff', color: '#fff', border: 'none', borderRadius: '30px', cursor: 'pointer' },
};
