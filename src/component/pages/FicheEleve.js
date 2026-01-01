// src/component/pages/FicheEleve.js
import React from 'react';
import { useParams } from 'react-router-dom';

export default function FicheEleve() {
  const { id } = useParams(); // identifiant de l'élève
  const eleves = JSON.parse(localStorage.getItem('inscriptions')) || [];
  const eleve = eleves[parseInt(id)];

  if (!eleve) return <p>Élève introuvable.</p>;

  return (
    <div style={{ padding: '20px' }}>
      <h2>Fiche de {eleve.nom} {eleve.prenom}</h2>
      <ul>
        <li><strong>Classe :</strong> {eleve.classe}</li>
        <li><strong>Âge :</strong> {eleve.age}</li>
        <li><strong>Genre :</strong> {eleve.genre}</li>
        <li><strong>Remarques :</strong> {eleve.remarque || 'Aucune'}</li>
      </ul>
      <button onClick={() => window.print()}>🖨️ Imprimer</button>
    </div>
  );
}
