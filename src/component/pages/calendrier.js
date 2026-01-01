import React, { useState, useEffect } from 'react';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';

export default function ParentDashboard() {
  const [eleves, setEleves] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [evenements, setEvenements] = useState([
    { date: '2025-10-12', titre: '📣 Réunion parents à 14h' },
    { date: '2025-10-15', titre: '🏫 Sortie scolaire CM1' },
    { date: '2025-10-20', titre: '🧮 Évaluation de maths CE2' },
  ]);

  // Charger les élèves et générer les notifications
  useEffect(() => {
    const inscriptions = JSON.parse(localStorage.getItem('inscriptions')) || [];
    setEleves(inscriptions);

    const notif = [];
    inscriptions.forEach(eleve => {
      if (eleve.absences && eleve.absences > 0) {
        notif.push({
          type: 'absence',
          message: `${eleve.prenom} ${eleve.nom} a ${eleve.absences} absence(s)`,
        });
      }
      if (eleve.remarque && eleve.remarque.trim() !== '') {
        notif.push({
          type: 'remarque',
          message: `Nouvelle remarque pour ${eleve.prenom} ${eleve.nom}`,
        });
      }
    });
    setNotifications(notif);
  }, []);

  // Filtrer les événements pour la date sélectionnée
  const eventsForDay = evenements.filter(
    ev => ev.date === selectedDate.toISOString().split('T')[0]
  );

  // Marquer les dates avec événements sur le calendrier
  const tileContent = ({ date, view }) => {
    if (view === 'month') {
      const hasEvent = evenements.some(ev => ev.date === date.toISOString().split('T')[0]);
      return hasEvent ? <div style={styles.eventDot}></div> : null;
    }
    return null;
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.title}>👨‍👩‍👧 Tableau de bord Parent</h2>

      <div style={styles.grid}>
        {/* Notifications */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🔔 Notifications</h3>
          {notifications.length === 0 ? (
            <p style={styles.empty}>Aucune notification pour le moment.</p>
          ) : (
            <ul style={styles.list}>
              {notifications.map((n, idx) => (
                <li key={idx} style={n.type === 'absence' ? styles.absenceItem : styles.remarqueItem}>
                  {n.message}
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Élèves */}
        <div style={styles.card}>
          <h3 style={styles.cardTitle}>🧒 Mes élèves</h3>
          {eleves.length === 0 ? (
            <p style={styles.empty}>Aucun élève trouvé.</p>
          ) : (
            <ul style={styles.list}>
              {eleves.map((e, idx) => (
                <li key={idx}>
                  <strong>{e.prenom} {e.nom}</strong> — Classe : <em>{e.classe}</em>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Calendrier */}
        <div style={styles.cardFull}>
          <h3 style={styles.cardTitle}>📅 Événements & Emploi du temps</h3>
          <Calendar
            onChange={setSelectedDate}
            value={selectedDate}
            tileContent={tileContent}
          />
          {eventsForDay.length > 0 && (
            <div style={styles.events}>
              <h4>📆 Événements du {selectedDate.toLocaleDateString()} :</h4>
              <ul>
                {eventsForDay.map((ev, idx) => (
                  <li key={idx}>{ev.titre}</li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// 🎨 Styles modernisés et responsive
const styles = {
  container: {
    padding: '30px',
    fontFamily: 'Segoe UI, sans-serif',
    backgroundColor: '#f3f7fb',
    minHeight: '100vh',
  },
  title: {
    textAlign: 'center',
    color: '#1976d2',
    marginBottom: '30px',
    fontSize: '2rem',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
    gap: '20px',
  },
  card: {
    background: 'white',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  },
  cardFull: {
    gridColumn: '1 / -1',
    background: 'white',
    borderRadius: '12px',
    padding: '20px',
    boxShadow: '0 4px 10px rgba(0,0,0,0.1)',
  },
  cardTitle: {
    color: '#1565c0',
    marginBottom: '10px',
  },
  list: {
    listStyle: 'none',
    padding: 0,
    margin: 0,
    lineHeight: '1.8',
  },
  empty: {
    color: '#666',
    fontStyle: 'italic',
  },
  absenceItem: {
    color: '#e53935',
    backgroundColor: '#fdecea',
    padding: '6px 10px',
    borderRadius: '6px',
    marginBottom: '6px',
  },
  remarqueItem: {
    color: '#1565c0',
    backgroundColor: '#e3f2fd',
    padding: '6px 10px',
    borderRadius: '6px',
    marginBottom: '6px',
  },
  events: {
    marginTop: '15px',
    backgroundColor: '#e3f2fd',
    padding: '10px 15px',
    borderRadius: '10px',
  },
  eventDot: {
    height: '6px',
    width: '6px',
    borderRadius: '50%',
    backgroundColor: '#1565c0',
    margin: '2px auto 0',
  },
};
