import React from 'react';
// No mock imports needed for this static demo page
import { Trophy, Medal, Award } from 'lucide-react';
import styles from './Archive.module.css';

const Archive: React.FC = () => {
  return (
    <div className="container">
      <header className={styles.pageHeader}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Hall of Fame</h1>
          <p className={styles.subtitle}>Celebrating institutional excellence and past achievements.</p>
        </div>
        
        <div className={styles.yearSelector}>
          <button className={styles.yearBtnActive}>2025</button>
          <button className={styles.yearBtn}>2024</button>
          <button className={styles.yearBtn}>2023</button>
        </div>
      </header>

      <div className={styles.archiveContent}>
        
        {/* Coding Club Section */}
        <section className={styles.clubSection}>
          <div className={styles.clubHeader}>
            <div className={styles.clubLine} data-category="Technology"></div>
            <h2 className={styles.clubTitle}>Coding Club</h2>
          </div>
          
          <div className={styles.winnersGrid}>
            <div className={styles.winnerCard}>
              <div className={styles.winnerIcon} data-category="Technology">
                <Trophy size={24} />
              </div>
              <div className={styles.winnerInfo}>
                <span className={styles.eventName}>HackSprint 2025</span>
                <h3 className={styles.winnerName}>Team Binary</h3>
                <span className={styles.winnerType}>1st Place &middot; Team Category</span>
              </div>
            </div>
            
            <div className={styles.winnerCard}>
              <div className={styles.winnerIcon} data-category="Technology" style={{opacity: 0.8}}>
                <Medal size={24} />
              </div>
              <div className={styles.winnerInfo}>
                <span className={styles.eventName}>HackSprint 2025</span>
                <h3 className={styles.winnerName}>Runtime Terrors</h3>
                <span className={styles.winnerType}>2nd Place &middot; Team Category</span>
              </div>
            </div>
          </div>
        </section>

        {/* Literature Club Section */}
        <section className={styles.clubSection}>
          <div className={styles.clubHeader}>
            <div className={styles.clubLine} data-category="Literary"></div>
            <h2 className={styles.clubTitle}>Literature Club</h2>
          </div>
          
          <div className={styles.winnersGrid}>
            <div className={styles.winnerCard}>
              <div className={styles.winnerIcon} data-category="Literary">
                <Award size={24} />
              </div>
              <div className={styles.winnerInfo}>
                <span className={styles.eventName}>VerseFest 2025</span>
                <h3 className={styles.winnerName}>Ananya Rao</h3>
                <span className={styles.winnerType}>Winner &middot; Poetry Slam</span>
              </div>
            </div>
          </div>
        </section>

      </div>
    </div>
  );
};

export default Archive;
