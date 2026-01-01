// src/App.js
import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './component/Navbar';

// Pages publiques
import Home from './component/pages/Home';
import FormulaireInscription from './component/pages/FormulaireInscription';
import Register from './component/pages/Register';
import Login from './component/pages/Login';
import Contact from './component/pages/Contact';
import About from './component/pages/About';
import ClassesEmploi from './component/pages/ClassesEmploi';
import Parametres from './component/pages/Parametres';
import Notifications from './component/pages/Notifications';

// Pages protégées
import AdminDashboard from './component/pages/AdminDashboard';
import DossierEleve from './component/pages/DossierEleve';
import EnseignantDashboard from './component/pages/EnseignantDashboard';
import ParentDashboard from './component/pages/ParentDashboard';
import FicheEleve from './component/pages/FicheEleve';
import StatistiquesEleves from './component/StatistiquesEleves';
import Messagerie from './component/pages/Messagerie';
import Presence from './component/pages/Presence';
import ProfilePage from './component/pages/Profil'; // <-- Import du profil

// Composant de sécurité pour routes protégées
import ProtectedRoute from './component/ProtectedRoute';

export default function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* ========== ROUTES PUBLIQUES ========== */}
        <Route path="/" element={<Home />} />
        <Route path="/inscription" element={<FormulaireInscription />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/about" element={<About />} />
        <Route path="/classes-emploi" element={<ClassesEmploi />} />

        {/* ========== ROUTES PROTÉGÉES ========== */}

        {/* 🔐 Admin uniquement */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* 🔐 Enseignant uniquement */}
        <Route
          path="/enseignant"
          element={
            <ProtectedRoute allowedRoles={['enseignant']}>
              <EnseignantDashboard />
            </ProtectedRoute>
          }
        />

        {/* 🔐 Enseignant : page présence */}
        <Route
          path="/presence"
          element={
            <ProtectedRoute allowedRoles={['enseignant']}>
              <Presence />
            </ProtectedRoute>
          }
        />

        {/* 🔐 Parent uniquement */}
        <Route
          path="/parent"
          element={
            <ProtectedRoute allowedRoles={['parent']}>
              <ParentDashboard />
            </ProtectedRoute>
          }
        />

        {/* 🔐 Admin & Parent : voir le dossier élève */}
        <Route
          path="/dossier"
          element={
            <ProtectedRoute allowedRoles={['admin', 'parent']}>
              <DossierEleve />
            </ProtectedRoute>
          }
        />

        {/* 🔐 Admin & Enseignant : accéder à une fiche élève */}
        <Route
          path="/eleve/:id"
          element={
            <ProtectedRoute allowedRoles={['admin', 'enseignant']}>
              <FicheEleve />
            </ProtectedRoute>
          }
        />

        {/* 🔐 Statistiques accessibles à l’admin */}
        <Route
          path="/statistiques"
          element={
            <ProtectedRoute allowedRoles={['admin']}>
              <StatistiquesEleves />
            </ProtectedRoute>
          }
        />






<Route
  path="/parametres"
  element={
    <ProtectedRoute allowedRoles={['admin','enseignant','parent','etudiant']}>
      <Parametres />
    </ProtectedRoute>
  }
/>

<Route
  path="/notifications"
  element={
    <ProtectedRoute allowedRoles={['admin','enseignant','parent','etudiant']}>
      <Notifications />
    </ProtectedRoute>
  }
/>





        {/* 🔐 Messagerie visible par Admin, Enseignant, Parent */}
        <Route
          path="/messagerie"
          element={
            <ProtectedRoute allowedRoles={['admin', 'enseignant', 'parent']}>
              <Messagerie />
            </ProtectedRoute>
          }
        />

        {/* 🔐 Profil accessible à tous les rôles */}
        <Route
          path="/profil"
          element={
            <ProtectedRoute allowedRoles={['admin', 'enseignant', 'parent', 'etudiant']}>
              <ProfilePage />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
