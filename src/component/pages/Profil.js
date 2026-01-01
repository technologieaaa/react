import React, { useState, useEffect } from 'react';
import {
  FaUserCircle,
  FaEnvelope,
  FaUserShield,
  FaUserTie,
  FaUserFriends,
  FaCalendarAlt,
  FaPhone,
  FaCamera
} from 'react-icons/fa';
import './Profil.css';

export default function Profil() {
  const [user, setUser] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({});
  const [photoPreview, setPhotoPreview] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem('user'));
    if (storedUser) {
      setUser(storedUser);
      setFormData(storedUser);
      setPhotoPreview(storedUser.photo || null);
    }
  }, []);

  if (!user) {
    return (
      <h2 style={{ textAlign: 'center', marginTop: '50px', color: '#555' }}>
        Aucun utilisateur connecté
      </h2>
    );
  }

  const roleInfo = {
    admin: { icon: <FaUserShield />, color: '#ff5252', label: 'Administrateur' },
    enseignant: { icon: <FaUserTie />, color: '#1976d2', label: 'Enseignant' },
    parent: { icon: <FaUserFriends />, color: '#2e7d32', label: 'Parent' },
    etudiant: { icon: <FaUserCircle />, color: '#f57c00', label: 'Étudiant' },
  };

  const currentRole = roleInfo[user.role] || { icon: <FaUserCircle />, color: '#555', label: 'Utilisateur' };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handlePhotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPhotoPreview(reader.result);
      reader.readAsDataURL(file);
      setFormData({ ...formData, photo: reader.result });
    }
  };

  const handleSave = () => {
    setUser(formData);
    localStorage.setItem('user', JSON.stringify(formData));
    setEditMode(false);
    alert('Profil mis à jour avec succès !');
  };

  return (
    <div className="profil-container">
      <div className="profil-card">
        <div className="profil-header" style={{ backgroundColor: currentRole.color }}>
          <div className="profil-icon">{currentRole.icon}</div>
          <h2>{currentRole.label}</h2>
        </div>

        <div className="profil-body">
          <div className="profil-photo-container">
            {photoPreview ? (
              <img src={photoPreview} alt="Profil" className="profil-photo-img" />
            ) : (
              <FaUserCircle size={100} color={currentRole.color} />
            )}

            {editMode && (
              <label className="photo-upload">
                <FaCamera /> Changer
                <input type="file" accept="image/*" onChange={handlePhotoChange} />
              </label>
            )}
          </div>

          {editMode ? (
            <>
              <input
                type="text"
                name="nom"
                value={formData.nom || ''}
                onChange={handleChange}
                placeholder="Nom complet"
                className="profil-input"
              />
              <input
                type="email"
                name="email"
                value={formData.email || ''}
                onChange={handleChange}
                placeholder="Email"
                className="profil-input"
              />
              <input
                type="text"
                name="telephone"
                value={formData.telephone || ''}
                onChange={handleChange}
                placeholder="Téléphone"
                className="profil-input"
              />
            </>
          ) : (
            <>
              <h3 className="profil-nom">{user.nom || 'Nom non défini'}</h3>
              <p className="profil-email"><FaEnvelope /> {user.email || 'Email non défini'}</p>
              {user.telephone && <p className="profil-email"><FaPhone /> {user.telephone}</p>}
            </>
          )}

          <div className="profil-info">
            <p><strong>Identifiant :</strong> {user.id || 'N/A'}</p>
            <p><strong>Rôle :</strong> {currentRole.label}</p>
            <p><FaCalendarAlt /> <strong>Date d’inscription :</strong> {user.dateInscription || '2025-01-01'}</p>
          </div>

          <div className="profil-actions">
            {editMode ? (
              <>
                <button className="btn-edit" onClick={handleSave}>Enregistrer</button>
                <button className="btn-logout" onClick={() => setEditMode(false)}>Annuler</button>
              </>
            ) : (
              <>
                <button className="btn-edit" onClick={() => setEditMode(true)}>Modifier le profil</button>
                <button className="btn-logout" onClick={() => {
                  localStorage.removeItem('user');
                  window.location.href = '/login';
                }}>Se déconnecter</button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
