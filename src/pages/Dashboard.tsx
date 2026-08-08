import React, { useState } from 'react';
import { EVENTS } from '../data/mock';
import EventCard from '../components/EventCard';
import styles from './Dashboard.module.css';

const Dashboard: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  
  const featuredEvent = EVENTS.find(e => e.featured);
  
  // Filter events based on active category
  let upcomingEvents = EVENTS.filter(e => !e.featured);
  if (activeFilter !== 'All') {
    upcomingEvents = upcomingEvents.filter(e => e.category === activeFilter);
  }
  upcomingEvents = upcomingEvents.slice(0, 6);

  const filterOptions = ['All', 'Technology', 'Cultural', 'Literary', 'Sports'];

  return (
    <div className="container">
      <header className={styles.pageHeader}>
        <h1 className={styles.title}>What's happening on campus</h1>
        <p className={styles.subtitle}>12 events this week &middot; 5 registration deadlines approaching</p>
      </header>
      
      {featuredEvent && (
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Next on Campus</h2>
          <EventCard event={featuredEvent} featured={true} />
        </section>
      )}

      <section className={styles.section}>
        <div className={styles.sectionHeader}>
          <h2 className={styles.sectionTitle}>Upcoming Events</h2>
          
          <div className={styles.filterBar}>
            {filterOptions.map(option => (
              <button 
                key={option}
                className={activeFilter === option ? styles.filterActive : styles.filterBtn}
                onClick={() => setActiveFilter(option)}
              >
                {option}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.eventsGrid}>
          {upcomingEvents.map(event => (
            <EventCard key={event.id} event={event} />
          ))}
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
