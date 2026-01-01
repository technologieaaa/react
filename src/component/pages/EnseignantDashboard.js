import React, { useEffect, useState } from 'react';

export default function EnseignantDashboard() {
  const [eleves, setEleves] = useState([]);
  const [remarqueInput, setRemarqueInput] = useState({});
  const [noteInput, setNoteInput] = useState({});

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem('inscriptions')) || [];
    setEleves(data);
  }, []);

  const saveEleves = (updatedEleves) => {
    setEleves(updatedEleves);
    localStorage.setItem('inscriptions', JSON.stringify(updatedEleves));
  };

  const handleAjouterRemarque = (index) => {
    const texte = remarqueInput[index]?.trim();
    if (!texte) return alert("Veuillez saisir une remarque !");
    const updatedEleves = [...eleves];
    updatedEleves[index].remarques = texte;
    saveEleves(updatedEleves);
    setRemarqueInput({ ...remarqueInput, [index]: '' });
    alert("Remarque ajoutée !");
  };

  const handleAjouterNote = (index) => {
    const matiere = noteInput[`${index}-matiere`]?.trim();
    const valeur = parseFloat(noteInput[`${index}-valeur`]);
    if (!matiere) return alert("Veuillez saisir la matière !");
    if (isNaN(valeur) || valeur < 0 || valeur > 20) return alert("Entrez une note valide entre 0 et 20 !");
    const updatedEleves = [...eleves];
    updatedEleves[index].notes = updatedEleves[index].notes || [];
    const existingIndex = updatedEleves[index].notes.findIndex(n => n.matiere === matiere);
    if (existingIndex >= 0) updatedEleves[index].notes[existingIndex].valeur = valeur;
    else updatedEleves[index].notes.push({ matiere, valeur });
    saveEleves(updatedEleves);
    setNoteInput({ ...noteInput, [`${index}-matiere`]: '', [`${index}-valeur`]: '' });
    alert(`Note pour ${matiere} ajoutée !`);
  };

  const handleMarquerAbsence = (index) => {
    const updatedEleves = [...eleves];
    updatedEleves[index].absences = (updatedEleves[index].absences || 0) + 1;
    saveEleves(updatedEleves);
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>👩‍🏫 Espace Enseignant</h2>

      {eleves.length === 0 ? (
        <p style={styles.empty}>Aucun élève inscrit.</p>
      ) : (
        <div style={styles.list}>
          {eleves.map((eleve, idx) => (
            <div key={idx} style={styles.card}>
              <div style={styles.cardHeader}>
                <h3 style={styles.cardTitle}>{eleve.prenom} {eleve.nom}</h3>
                <span style={styles.badge}>Classe: {eleve.classe}</span>
              </div>
              <p><strong>Âge :</strong> {eleve.age}</p>
              <p><strong>Absences :</strong> <span style={styles.absences}>{eleve.absences || 0}</span></p>

              {/* Remarques */}
              <div style={styles.section}>
                <input
                  type="text"
                  placeholder="Ajouter remarque"
                  value={remarqueInput[idx] || ''}
                  onChange={(e) => setRemarqueInput({ ...remarqueInput, [idx]: e.target.value })}
                  style={styles.input}
                />
                <button onClick={() => handleAjouterRemarque(idx)} style={{...styles.button, backgroundColor:'#6c63ff'}}>
                  💬 Ajouter Remarque
                </button>
              </div>

              {/* Notes */}
              <div style={styles.section}>
                <input
                  type="text"
                  placeholder="Matière"
                  value={noteInput[`${idx}-matiere`] || ''}
                  onChange={(e) => setNoteInput({ ...noteInput, [`${idx}-matiere`]: e.target.value })}
                  style={styles.input}
                />
                <input
                  type="number"
                  placeholder="Note"
                  value={noteInput[`${idx}-valeur`] || ''}
                  onChange={(e) => setNoteInput({ ...noteInput, [`${idx}-valeur`]: e.target.value })}
                  style={styles.input}
                />
                <button onClick={() => handleAjouterNote(idx)} style={{...styles.button, backgroundColor:'#00b894'}}>
                  📝 Ajouter Note
                </button>
              </div>

              {/* Absences */}
              <button onClick={() => handleMarquerAbsence(idx)} style={{...styles.button, backgroundColor:'#fd6e6e'}}>
                📌 Marquer Absence
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

const styles = {
  container: { padding: '30px', fontFamily: 'Poppins, sans-serif', backgroundColor: '#f9f9fb', minHeight: '100vh' },
  title: { textAlign: 'center', color: '#333', marginBottom: '30px', fontSize: '2rem', fontWeight: '600' },
  list: { display: 'flex', flexWrap: 'wrap', gap: '25px', justifyContent: 'center' },
  card: {
    background: 'white',
    padding: '20px',
    borderRadius: '15px',
    boxShadow: '0 8px 20px rgba(0,0,0,0.1)',
    width: '320px',
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
    transition: 'transform 0.2s, box-shadow 0.2s',
    cursor: 'default'
  },
  cardHeader: { display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
  cardTitle: { color: '#6c63ff', fontSize: '1.4rem', margin: 0 },
  badge: { backgroundColor: '#e0e0ff', padding: '3px 8px', borderRadius: '8px', fontSize: '0.85rem', color:'#333' },
  section: { display: 'flex', flexDirection: 'column', gap: '6px', marginTop: '5px' },
  input: { padding: '8px', borderRadius: '8px', border: '1px solid #ccc', width: '100%' },
  button: { padding: '10px', border: 'none', borderRadius: '10px', color: 'white', cursor: 'pointer', fontWeight: '600', transition: 'all 0.2s', marginTop: '4px' },
  absences: { fontWeight: '600', color: '#fd6e6e' },
  empty: { textAlign: 'center', color: '#777', fontSize: '1.1rem' },
};
