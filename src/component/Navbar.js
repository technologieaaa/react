import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import Calendar from 'react-calendar';
import 'react-calendar/dist/Calendar.css';
import { useTranslation } from 'react-i18next';
import {
  FaUserShield,
  FaUserTie,
  FaUserFriends,
  FaSignOutAlt,
  FaMoon,
  FaSun,
  FaBars,
  FaTimes,
  FaHome,
  FaEnvelope,
  FaCalendarAlt,
  FaUser,
  FaCog,
  FaBell
} from "react-icons/fa";
import '../i18n';
import './Navbar.css';

// Import des nouvelles pages (pour liens seulement)
import Profil from './pages/Profil';
 // <-- corrigé
import Parametres from './pages/Parametres';
import Notifications from './pages/Notifications';

export default function Navbar() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem('user'));

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);
  const [showCalendar, setShowCalendar] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [darkMode, setDarkMode] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const calendarRef = useRef(null);

  // Fermer calendrier si clic à l’extérieur
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (calendarRef.current && !calendarRef.current.contains(event.target)) {
        setShowCalendar(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Responsive
  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
      if (window.innerWidth >= 768) setIsMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Effet de scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mode sombre global
  useEffect(() => {
    document.body.className = darkMode ? 'dark-mode' : '';
  }, [darkMode]);

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/login');
  };

  const toggleMobileMenu = () => setIsMobileMenuOpen(prev => !prev);
  const toggleCalendar = () => setShowCalendar(prev => !prev);
  const toggleDarkMode = () => setDarkMode(prev => !prev);
  const changeLanguage = (lang) => i18n.changeLanguage(lang);

  if (location.pathname === '/') return null;

  return (
    <nav
      style={{
        ...styles.nav,
        backgroundColor: scrolled
          ? (darkMode ? 'rgba(28,28,28,0.95)' : 'rgba(25,118,210,0.95)')
          : (darkMode ? 'rgba(28,28,28,0.85)' : 'rgba(25,118,210,0.85)'),
      }}
    >
      {/* Gauche : logo + menu burger */}
      <div style={styles.left}>
       
        <h2 style={{ ...styles.logoText, color: 'white' }}>EduKids</h2>
        {isMobile && (
          <button style={styles.burger} onClick={toggleMobileMenu}>
            {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
          </button>
        )}
      </div>

      {/* Menu principal */}
      <ul
        style={{
          ...styles.menu,
          ...(isMobile ? styles.menuMobile : {}),
          backgroundColor: darkMode ? '#2a2a2a' : '#1565c0',
          maxHeight: isMobileMenuOpen || !isMobile ? '800px' : '0',
          overflow: 'hidden',
          transition: 'max-height 0.4s ease-in-out',
        }}
      >
        <li><Link to="/home" className="nav-link" style={getLinkStyle(location, '/home')}><FaHome /> {t('Accueil')}</Link></li>
        <li><Link to="/about" className="nav-link" style={getLinkStyle(location, '/about')}>{t('À propos')}</Link></li>
        <li><Link to="/contact" className="nav-link" style={getLinkStyle(location, '/contact')}><FaEnvelope /> {t('Contact')}</Link></li>

        {user?.role === 'admin' && (
          <>
            <li><Link to="/admin" className="nav-link" style={getLinkStyle(location, '/admin')}><FaUserShield /> {t('Admin')}</Link></li>
            <li><Link to="/statistiques" className="nav-link" style={getLinkStyle(location, '/statistiques')}>{t('Statistiques')}</Link></li>
          </>
        )}

        {user?.role === 'enseignant' && (
          <>
            <li><Link to="/enseignant" className="nav-link" style={getLinkStyle(location, '/enseignant')}><FaUserTie /> {t('Enseignant')}</Link></li>
            <li><Link to="/presence" className="nav-link" style={getLinkStyle(location, '/presence')}>{t('Présence')}</Link></li>
          </>
        )}

        {user?.role === 'parent' && (
          <>
            <li><Link to="/parent" className="nav-link" style={getLinkStyle(location, '/parent')}><FaUserFriends /> {t('Espace Parent')}</Link></li>
            <li><Link to="/inscription" className="nav-link" style={getLinkStyle(location, '/inscription')}>{t('Inscription')}</Link></li>
            <li><Link to="/classes-emploi" className="nav-link" style={getLinkStyle(location, '/classes-emploi')}>{t('Emploi')}</Link></li>
          </>
        )}

        {user && (
          <>
            <li><Link to="/profil" className="nav-link" style={getLinkStyle(location, '/profil')}><FaUser /> {t('Profil')}</Link></li>
            <li><Link to="/parametres" className="nav-link" style={getLinkStyle(location, '/parametres')}><FaCog /> {t('Paramètres')}</Link></li>
            <li><Link to="/notifications" className="nav-link" style={getLinkStyle(location, '/notifications')}><FaBell /> {t('Notifications')}</Link></li>
            <li><Link to="/messagerie" className="nav-link" style={getLinkStyle(location, '/messagerie')}>{t('Messages')}</Link></li>
          </>
        )}

        <li><button onClick={toggleCalendar} style={styles.buttonSmall}><FaCalendarAlt /> {t('Calendrier')}</button></li>
        <li>
          <button onClick={toggleDarkMode} style={styles.buttonSmall}>
            {darkMode ? <FaSun /> : <FaMoon />} {darkMode ? 'Clair' : 'Sombre'}
          </button>
        </li>
      </ul>

      {/* Droite : utilisateur + langue */}
      <div style={styles.right}>
        {user ? (
          <div style={{ position: 'relative' }}>
            <button onClick={() => setUserMenuOpen(!userMenuOpen)} style={styles.userButton}>
              👤 {user.email}
            </button>
            {userMenuOpen && (
              <div style={styles.userDropdown}>
                <Link to="/profil" style={styles.dropdownItem}>{t('Profil')}</Link>
                <Link to="/parametres" style={styles.dropdownItem}>{t('Paramètres')}</Link>
                <Link to="/notifications" style={styles.dropdownItem}>{t('Notifications')}</Link>
                <button onClick={handleLogout} style={styles.dropdownItem}><FaSignOutAlt /> {t('Déconnexion')}</button>
              </div>
            )}
          </div>
        ) : (
          <>
            <Link to="/login" style={styles.button}>Login</Link>
            <Link to="/register" style={styles.button}>Register</Link>
          </>
        )}

        <select
          onChange={(e) => changeLanguage(e.target.value)}
          value={i18n.language}
          style={styles.languageSelect}
        >
          <option value="fr">FR</option>
          <option value="en">EN</option>
        </select>
      </div>

      {showCalendar && (
        <div ref={calendarRef} style={{ ...styles.calendarContainer, backgroundColor: darkMode ? '#444' : 'white' }}>
          <Calendar onChange={setSelectedDate} value={selectedDate} />
        </div>
      )}
    </nav>
  );
}

const getLinkStyle = (location, path) => ({
  ...styles.link,
  ...(location.pathname === path ? styles.activeLink : {}),
});

const styles = {
  nav: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 20px', position: 'sticky', top: 0, backdropFilter: 'blur(10px)', zIndex: 1000, flexWrap: 'wrap', transition: 'all 0.3s ease' },
  left: { display: 'flex', alignItems: 'center', gap: '10px' },
  logoImg: { height: '40px', borderRadius: '8px' },
  logoText: { fontSize: '22px', fontWeight: '700', margin: 0 },
  burger: { fontSize: '26px', background: 'transparent', color: 'white', border: 'none', cursor: 'pointer' },
  menu: { listStyle: 'none', display: 'flex', gap: '20px', margin: 0, padding: 0, alignItems: 'center' },
  menuMobile: { flexDirection: 'column', padding: '15px', position: 'absolute', top: '60px', left: 0, width: '100%' },
  link: { color: 'white', textDecoration: 'none', fontWeight: '500', fontSize: '16px', display: 'flex', alignItems: 'center', gap: '6px' },
  activeLink: { backgroundColor: 'rgba(255,255,255,0.2)', borderRadius: '6px', padding: '6px 10px' },
  button: { padding: '6px 12px', backgroundColor: 'white', color: '#1976d2', border: 'none', borderRadius: '6px', fontWeight: 'bold', cursor: 'pointer', textDecoration: 'none' },
  buttonSmall: { padding: '4px 10px', borderRadius: '6px', background: 'transparent', border: '1px solid white', color: 'white', cursor: 'pointer', fontSize: '14px' },
  right: { display: 'flex', alignItems: 'center', gap: '10px' },
  userButton: { background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', fontWeight: '500' },
  userDropdown: { position: 'absolute', right: 0, top: '30px', backgroundColor: 'white', borderRadius: '8px', boxShadow: '0 2px 8px rgba(0,0,0,0.2)', display: 'flex', flexDirection: 'column' },
  dropdownItem: { padding: '8px 12px', textDecoration: 'none', color: '#333', borderBottom: '1px solid #eee', cursor: 'pointer', background: 'white' },
  languageSelect: { marginLeft: '10px', padding: '2px 6px', borderRadius: '4px', border: 'none' },
  calendarContainer: { position: 'absolute', top: '70px', right: '20px', borderRadius: '8px', padding: '10px', boxShadow: '0 4px 15px rgba(0,0,0,0.2)', zIndex: 2000 },
};
