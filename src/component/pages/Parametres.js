// src/component/pages/Parametres.js
import React, { useState, useEffect } from 'react';
import { FaUserCog, FaLock, FaBell, FaUser, FaGlobe } from 'react-icons/fa';
import './Parametres.css';

export default function Parametres() {
  const [user, setUser] = useState(null);
  const [theme, setTheme] = useState('clair');
  const [notifications, setNotifications] = useState(true);
  const [avatar, setAvatar] = useState(null);
  const [newPassword, setNewPassword] = useState('');
  const [language, setLanguage] = useState('fr');

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) setUser(storedUser);

    const storedTheme = localStorage.getItem('theme');
    if (storedTheme) setTheme(storedTheme);

    const storedNotif = localStorage.getItem('notifications');
    if (storedNotif !== null) setNotifications(storedNotif === 'true');

    const storedAvatar = localStorage.getItem('avatar');
    if (storedAvatar) setAvatar(storedAvatar);

    const storedLang = localStorage.getItem('language');
    if (storedLang) setLanguage(storedLang);
  }, []);

  const handleThemeChange = (e) => {
    setTheme(e.target.value);
    localStorage.setItem('theme', e.target.value);
    document.body.className = e.target.value === 'sombre' ? 'dark-mode' : '';
  };

  const handleNotificationsChange = () => {
    setNotifications(!notifications);
    localStorage.setItem('notifications', !notifications);
  };

  const handleAvatarChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setAvatar(reader.result);
        localStorage.setItem('avatar', reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handlePasswordChange = () => {
    if (newPassword.length < 6) {
      alert('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }
    alert('Mot de passe changé avec succès !');
    setNewPassword('');
  };

  const handleLanguageChange = (e) => {
    setLanguage(e.target.value);
    localStorage.setItem('language', e.target.value);
  };

  if (!user) {
    return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Aucun utilisateur connecté</h2>;
  }

  return (
    <div className={`param-container ${theme}`}>
      <h2><FaUserCog /> Paramètres</h2>

      <div className="param-card">
        {/* Profil et avatar */}
        <div className="param-item avatar-section">
          <label>Photo de profil :</label>
          <div className="avatar-preview">
            {avatar ? <img src={avatar} alt="avatar" /> : <FaUser size={60} />}
          </div>
          <input type="file" accept="image/*" onChange={handleAvatarChange} />
        </div>

        {/* Informations utilisateur */}
        <div className="param-item">
          <label>Nom :</label>
          <span>{user.nom || 'Non défini'}</span>
        </div>
        <div className="param-item">
          <label>Email :</label>
          <span>{user.email || 'Non défini'}</span>
        </div>
        <div className="param-item">
          <label>Rôle :</label>
          <span>{user.role || 'Utilisateur'}</span>
        </div>

        {/* Changement de mot de passe */}
        <div className="param-item">
          <label>Modifier le mot de passe :</label>
          <input 
            type="password" 
            placeholder="Nouveau mot de passe" 
            value={newPassword} 
            onChange={(e) => setNewPassword(e.target.value)} 
          />
          <button className="btn-edit" onClick={handlePasswordChange}><FaLock /> Changer</button>
        </div>

        {/* Thème */}
        <div className="param-item">
          <label>Thème :</label>
          <select value={theme} onChange={handleThemeChange}>
            <option value="clair">Clair</option>
            <option value="sombre">Sombre</option>
          </select>
        </div>

        {/* Notifications */}
        <div className="param-item">
          <label>Notifications :</label>
          <button className={`btn-toggle ${notifications ? 'active' : ''}`} onClick={handleNotificationsChange}>
            {notifications ? 'Activées' : 'Désactivées'}
          </button>
        </div>

        {/* Langue */}
        <div className="param-item">
          <label><FaGlobe /> Langue :</label>
          <select value={language} onChange={handleLanguageChange}>
            <option value="fr">FR</option>
            <option value="en">EN</option>
          </select>
        </div>
      </div>
    </div>
  );
}
