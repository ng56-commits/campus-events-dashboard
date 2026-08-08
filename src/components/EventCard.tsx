import React from 'react';
import { Link } from 'react-router-dom';
import { Calendar, MapPin, Clock, Users } from 'lucide-react';
import clsx from 'clsx';
import { getClub } from '../data/mock';
import type { CampusEvent } from '../data/mock';
import styles from './EventCard.module.css';

interface EventCardProps {
  event: CampusEvent;
  featured?: boolean;
}

const EventCard: React.FC<EventCardProps> = ({ event, featured }) => {
  const club = getClub(event.clubId);
  
  const dateObj = new Date(event.date);
  const month = dateObj.toLocaleString('en-US', { month: 'short' }).toUpperCase();
  const day = dateObj.getDate();

  if (featured) {
    return (
      <div className={clsx(styles.card, styles.featuredCard)}>
        <div className={styles.featuredContent}>
          <div className={styles.featuredHeader}>
            <span className={styles.categoryBadge} data-category={event.category}>
              {event.category}
            </span>
            <span className={styles.clubName}>{club?.name}</span>
          </div>
          
          <h3 className={styles.featuredTitle}>{event.title}</h3>
          
          <div className={styles.featuredMeta}>
            <div className={styles.metaItem}>
              <Calendar size={16} />
              <span>{month} {day}, {dateObj.getFullYear()}</span>
            </div>
            <div className={styles.metaItem}>
              <Clock size={16} />
              <span>{event.time}</span>
            </div>
            <div className={styles.metaItem}>
              <MapPin size={16} />
              <span>{event.venue}</span>
            </div>
          </div>
          
          {event.description && (
            <p className={styles.featuredDescription}>{event.description}</p>
          )}
          
          <div className={styles.featuredFooter}>
            <div className={styles.footerInfo}>
              {event.prizes && <span className={styles.highlight}>{event.prizes}</span>}
              {event.teamSize && <span className={styles.teamInfo}><Users size={14}/> Teams of {event.teamSize}</span>}
            </div>
            <Link to={`/events/${event.id}`} className={styles.primaryButton}>Register Now</Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.card}>
      <div className={styles.dateBlock}>
        <span className={styles.dateMonth}>{month}</span>
        <span className={styles.dateDay}>{day}</span>
      </div>
      
      <div className={styles.cardContent}>
        <div className={styles.cardHeader}>
          <span className={styles.clubName}>{club?.name}</span>
          <span className={styles.categoryDot} data-category={event.category} title={event.category}></span>
        </div>
        
        <h4 className={styles.title}>{event.title}</h4>
        
        <div className={styles.metaGrid}>
          <div className={styles.metaItem}>
            <Clock size={14} />
            <span>{event.time}</span>
          </div>
          <div className={styles.metaItem}>
            <MapPin size={14} />
            <span className={styles.truncate}>{event.venue}</span>
          </div>
        </div>
        
        <div className={styles.cardFooter}>
          <span className={clsx(styles.registrationStatus, styles[`status${event.status}`])}>
            {event.status === 'Open' ? 'Registration Open' : event.status}
          </span>
          <Link to={`/events/${event.id}`} className={styles.secondaryButton}>View event</Link>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
