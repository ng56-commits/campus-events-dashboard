import React from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Search, Bell, User, Library } from 'lucide-react';
import clsx from 'clsx';
import styles from './TopNav.module.css';

const TopNav: React.FC = () => {
  return (
    <header className={styles.header}>
      <div className={clsx('container', styles.headerInner)}>
        
        <div className={styles.leftSection}>
          <Link to="/" className={styles.logo}>
            <div className={styles.logoIcon}>
              <Library size={20} />
            </div>
            <span className={styles.logoText}>CampusBoard</span>
          </Link>
          
          <nav className={styles.nav}>
            <NavLink 
              to="/" 
              className={({ isActive }) => clsx(styles.navLink, isActive && styles.active)}
              end
            >
              Discover
            </NavLink>
            <NavLink 
              to="/calendar" 
              className={({ isActive }) => clsx(styles.navLink, isActive && styles.active)}
            >
              Calendar
            </NavLink>
            <NavLink 
              to="/clubs" 
              className={({ isActive }) => clsx(styles.navLink, isActive && styles.active)}
            >
              Clubs
            </NavLink>
            <NavLink 
              to="/my-registrations" 
              className={({ isActive }) => clsx(styles.navLink, isActive && styles.active)}
            >
              My Registrations
            </NavLink>
            <NavLink 
              to="/past-events" 
              className={({ isActive }) => clsx(styles.navLink, isActive && styles.active)}
            >
              Past Events
            </NavLink>
          </nav>
        </div>

        <div className={styles.rightSection}>
          <button className={styles.iconButton} aria-label="Search">
            <Search size={20} />
          </button>
          <button className={styles.iconButton} aria-label="Notifications">
            <Bell size={20} />
            <span className={styles.notificationBadge}>3</span>
          </button>
          <button className={styles.profileButton}>
            <div className={styles.avatar}>
              <User size={18} />
            </div>
          </button>
        </div>

      </div>
    </header>
  );
};

export default TopNav;
