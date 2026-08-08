import React from 'react';
import { CLUBS } from '../data/mock';
import { Users, Calendar } from 'lucide-react';
import styles from './Clubs.module.css';

const Clubs: React.FC = () => {
  return (
    <div className="container">
      <header className={styles.pageHeader}>
        <h1 className={styles.title}>Campus Clubs & Societies</h1>
        <p className={styles.subtitle}>Discover communities, join events, and build your network.</p>
      </header>

      <div className={styles.clubsGrid}>
        {CLUBS.map(club => (
          <div key={club.id} className={styles.clubCard}>
            <div className={styles.clubHeader}>
              <div className={styles.logoPlaceholder} data-category={club.category}>
                {club.name.charAt(0)}
              </div>
              <div className={styles.clubTitleInfo}>
                <h3 className={styles.clubName}>{club.name}</h3>
                <span className={styles.categoryBadge} data-category={club.category}>{club.category}</span>
              </div>
            </div>
            
            <p className={styles.clubDescription}>{club.shortDescription}</p>
            
            <div className={styles.clubStats}>
              <div className={styles.stat}>
                <Users size={16} />
                <span>{club.memberCount} members</span>
              </div>
              <div className={styles.stat}>
                <Calendar size={16} />
                <span>Est. {club.foundedYear}</span>
              </div>
            </div>
            
            <button className={styles.viewButton}>View Club Profile</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Clubs;
