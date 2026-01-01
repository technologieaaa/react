// src/component/pages/StatistiquesEleves.js

import React, { useEffect, useState } from 'react';
import { Bar, Pie } from 'react-chartjs-2';
import { Chart, registerables } from 'chart.js';
Chart.register(...registerables);

export default function StatistiquesEleves() {
  const [data, setData] = useState([]);

  useEffect(() => {
    const inscriptions = JSON.parse(localStorage.getItem('inscriptions')) || [];
    setData(inscriptions);
  }, []);

  const countByGenre = () => {
    const genres = { Fille: 0, Garçon: 0 };
    data.forEach(e => {
      if (e.genre) genres[e.genre]++;
    });
    return genres;
  };

  const countByClasse = () => {
    const classes = {};
    data.forEach(e => {
      classes[e.classe] = (classes[e.classe] || 0) + 1;
    });
    return classes;
  };

  const genreStats = countByGenre();
  const classeStats = countByClasse();

  return (
    <div style={{ maxWidth: '900px', margin: '40px auto' }}>
      <h2 style={{ textAlign: 'center' }}>📊 Statistiques des élèves</h2>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '40px', justifyContent: 'center' }}>
        <div style={{ width: '300px' }}>
          <h4>Par Genre</h4>
          <Pie
            data={{
              labels: Object.keys(genreStats),
              datasets: [
                {
                  data: Object.values(genreStats),
                  backgroundColor: ['#42a5f5', '#ef5350'],
                },
              ],
            }}
          />
        </div>

        <div style={{ width: '400px' }}>
          <h4>Par Classe</h4>
          <Bar
            data={{
              labels: Object.keys(classeStats),
              datasets: [
                {
                  label: 'Nombre d’élèves',
                  data: Object.values(classeStats),
                  backgroundColor: '#66bb6a',
                },
              ],
            }}
            options={{
              responsive: true,
              plugins: {
                legend: {
                  display: false,
                },
              },
            }}
          />
        </div>
      </div>
    </div>
  );
}
