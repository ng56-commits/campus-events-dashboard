import React, { useState } from 'react';
import { PAST_EVENTS_DETAILS, getClub, EVENTS } from '../data/mock';
import { Trophy, Calendar, CheckCircle } from 'lucide-react';
import styles from './PastEvents.module.css';

const PastEvents: React.FC = () => {
  const [activeYear, setActiveYear] = useState('2025');

  return (
    <div className="container">
      <header className={styles.pageHeader}>
        <div className={styles.headerContent}>
          <h1 className={styles.title}>Past Events & Hall of Fame</h1>
          <p className={styles.subtitle}>Relive the memories and celebrate institutional excellence.</p>
        </div>
        
        <div className={styles.yearSelector}>
          <button 
            className={activeYear === '2026' ? styles.yearBtnActive : styles.yearBtn}
            onClick={() => setActiveYear('2026')}
          >
            2026
          </button>
          <button 
            className={activeYear === '2025' ? styles.yearBtnActive : styles.yearBtn}
            onClick={() => setActiveYear('2025')}
          >
            2025
          </button>
          <button 
            className={activeYear === '2024' ? styles.yearBtnActive : styles.yearBtn}
            onClick={() => setActiveYear('2024')}
          >
            2024
          </button>
        </div>
      </header>

      <div className={styles.archiveContent}>
        {PAST_EVENTS_DETAILS.map(pastEvent => {
          // If this was real data, we'd filter by activeYear.
          // For mock, we'll just show them.
          
          // Find the original event data if it exists in mock (for some it might not)
          const baseEvent = EVENTS.find(e => e.id === pastEvent.eventId);
          const club = baseEvent ? getClub(baseEvent.clubId) : null;
          
          const endDateObj = new Date(pastEvent.endDate);
          const formattedEnd = endDateObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });

          return (
            <section key={pastEvent.id} className={styles.eventSection}>
              
              <div className={styles.eventHeader}>
                <div className={styles.clubLine} data-category={baseEvent?.category || 'Technology'}></div>
                <div>
                  <h2 className={styles.eventTitle}>{baseEvent ? baseEvent.title : 'Past Event'}</h2>
                  <p className={styles.clubName}>{club ? club.name : 'Various Clubs'}</p>
                </div>
              </div>

              <div className={styles.eventBody}>
                <div className={styles.eventDetails}>
                  <div className={styles.metaRow}>
                    <Calendar size={16} className={styles.metaIcon} />
                    <span>Concluded on {formattedEnd}</span>
                  </div>
                  
                  <p className={styles.description}>
                    {baseEvent ? baseEvent.description : 'A fantastic event that brought students together.'}
                  </p>
                  
                  <h4 className={styles.subHeading}>Event Highlights</h4>
                  <ul className={styles.highlightsList}>
                    {pastEvent.highlights.map((highlight, idx) => (
                      <li key={idx}>
                        <CheckCircle size={14} className={styles.bulletIcon} />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className={styles.winnersPanel}>
                  <h4 className={styles.subHeading}>Winners / Results</h4>
                  <div className={styles.winnersGrid}>
                    {pastEvent.winners.map((winner, idx) => (
                      <div key={idx} className={styles.winnerCard}>
                        <div className={styles.winnerIcon} data-category={baseEvent?.category || 'Technology'}>
                          <Trophy size={20} />
                        </div>
                        <div className={styles.winnerInfo}>
                          <h3 className={styles.winnerName}>{winner.name}</h3>
                          <span className={styles.winnerType}>{winner.placement}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

            </section>
          );
        })}
      </div>
    </div>
  );
};

export default PastEvents;
