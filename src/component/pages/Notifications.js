// src/component/pages/Notifications.js
import React, { useEffect, useState } from 'react';
import { FaBell, FaTimes, FaCheck } from 'react-icons/fa';
import './Notifications.css';

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const storedNotif = JSON.parse(localStorage.getItem('notificationsList'));
    if (storedNotif) {
      setNotifications(storedNotif);
    } else {
      const initial = [
        { id: 1, text: 'Bienvenue sur votre tableau de bord !', date: '2025-10-12', read: false },
        { id: 2, text: 'Votre emploi du temps a été mis à jour.', date: '2025-10-11', read: false }
      ];
      setNotifications(initial);
      localStorage.setItem('notificationsList', JSON.stringify(initial));
    }
  }, []);

  // Marquer notification comme lue/non lue
  const toggleRead = (id) => {
    const updated = notifications.map(n => 
      n.id === id ? { ...n, read: !n.read } : n
    );
    setNotifications(updated);
    localStorage.setItem('notificationsList', JSON.stringify(updated));
  };

  // Supprimer une notification
  const deleteNotification = (id) => {
    const updated = notifications.filter(n => n.id !== id);
    setNotifications(updated);
    localStorage.setItem('notificationsList', JSON.stringify(updated));
  };

  // Supprimer toutes les notifications
  const clearNotifications = () => {
    setNotifications([]);
    localStorage.removeItem('notificationsList');
  };

  // Trier par date décroissante
  const sortedNotifications = [...notifications].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="notif-container">
      <h2><FaBell /> Notifications</h2>

      {notifications.length === 0 ? (
        <p className="no-notif">Aucune notification.</p>
      ) : (
        <>
          <ul className="notif-list">
            {sortedNotifications.map(n => (
              <li key={n.id} className={`notif-item ${n.read ? 'read' : 'unread'}`}>
                <span className="notif-text">{n.text}</span>
                <span className="notif-date">{n.date}</span>
                <div className="notif-actions">
                  <button className="btn-read" onClick={() => toggleRead(n.id)}>
                    {n.read ? <FaCheck /> : <FaBell />}
                  </button>
                  <button className="btn-delete" onClick={() => deleteNotification(n.id)}><FaTimes /></button>
                </div>
              </li>
            ))}
          </ul>
          <button className="btn-clear" onClick={clearNotifications}>Tout effacer</button>
        </>
      )}
    </div>
  );
}
