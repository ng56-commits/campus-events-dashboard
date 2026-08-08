import React from 'react';
import { REGISTRATIONS, EVENTS, getClub } from '../data/mock';
import { Calendar, MapPin, CheckCircle, Clock } from 'lucide-react';
import styles from './MyRegistrations.module.css';

const MyRegistrations: React.FC = () => {
  return (
    <div className="container">
      <header className={styles.pageHeader}>
        <h1 className={styles.title}>My Registrations</h1>
        <p className={styles.subtitle}>Track your upcoming and past event participation.</p>
      </header>

      <div className={styles.registrationsTableContainer}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Event</th>
              <th>Date & Time</th>
              <th>Venue</th>
              <th>Team/Type</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {REGISTRATIONS.map(reg => {
              const event = EVENTS.find(e => e.id === reg.eventId);
              if (!event) return null;
              
              const club = getClub(event.clubId);
              const dateObj = new Date(event.date);
              const dateFormatted = `${dateObj.toLocaleString('en-US', { month: 'short' })} ${dateObj.getDate()}, ${dateObj.getFullYear()}`;

              return (
                <tr key={reg.id}>
                  <td>
                    <div className={styles.eventCell}>
                      <span className={styles.clubName}>{club?.name}</span>
                      <span className={styles.eventTitle}>{event.title}</span>
                    </div>
                  </td>
                  <td>
                    <div className={styles.metaCell}>
                      <span className={styles.metaText}><Calendar size={14}/> {dateFormatted}</span>
                      <span className={styles.metaText}><Clock size={14}/> {event.time}</span>
                    </div>
                  </td>
                  <td>
                    <div className={styles.metaCell}>
                      <span className={styles.metaText}><MapPin size={14}/> {event.venue}</span>
                    </div>
                  </td>
                  <td>
                    <span className={styles.teamText}>
                      {reg.teamName ? `Team: ${reg.teamName}` : 'Individual'}
                    </span>
                  </td>
                  <td>
                    <span className={styles.statusBadge} data-status={reg.status}>
                      {reg.status === 'Confirmed' && <CheckCircle size={14} />}
                      {reg.status}
                    </span>
                  </td>
                  <td>
                    <button className={styles.actionBtn}>View Details</button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyRegistrations;
