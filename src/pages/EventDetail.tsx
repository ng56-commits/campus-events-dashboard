import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { EVENTS, getClub } from '../data/mock';
import { Calendar, MapPin, Clock, Users, ChevronLeft, Award, FileText } from 'lucide-react';
import styles from './EventDetail.module.css';

const EventDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [isRegistered, setIsRegistered] = useState(false);
  // For demo, if no ID is passed or found, just use the first event
  const event = EVENTS.find(e => e.id === id) || EVENTS[0];
  const club = getClub(event.clubId);

  const dateObj = new Date(event.date);
  const formattedDate = dateObj.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const deadlineObj = new Date(event.registrationDeadline);
  const formattedDeadline = deadlineObj.toLocaleDateString('en-US', { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' });

  return (
    <div className="container">
      <Link to="/" className={styles.backLink}>
        <ChevronLeft size={16} /> Back to Dashboard
      </Link>

      <div className={styles.layout}>
        {/* Main Content */}
        <div className={styles.mainContent}>
          <header className={styles.header}>
            <div className={styles.categoryBadge} data-category={event.category}>
              {event.category}
            </div>
            <h1 className={styles.title}>{event.title}</h1>
            <p className={styles.clubName}>Organized by <Link to="/clubs">{club?.name}</Link></p>
          </header>

          <div className={styles.heroMeta}>
            <div className={styles.metaBox}>
              <Calendar size={20} className={styles.metaIcon} />
              <div>
                <span className={styles.metaLabel}>Date</span>
                <span className={styles.metaValue}>{formattedDate}</span>
              </div>
            </div>
            <div className={styles.metaBox}>
              <Clock size={20} className={styles.metaIcon} />
              <div>
                <span className={styles.metaLabel}>Time</span>
                <span className={styles.metaValue}>{event.time}</span>
              </div>
            </div>
            <div className={styles.metaBox}>
              <MapPin size={20} className={styles.metaIcon} />
              <div>
                <span className={styles.metaLabel}>Venue</span>
                <span className={styles.metaValue}>{event.venue}</span>
              </div>
            </div>
          </div>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>About the Event</h2>
            <p className={styles.description}>{event.description}</p>
            <p className={styles.description}>
              This is an expanded description that typically contains a lot of details about what will happen, the schedule of events, and why you should attend. We're filling this in with placeholder text for the mock data, but it would typically be a rich text field.
            </p>
          </section>

          <div className={styles.detailsGrid}>
            {event.prizes && (
              <div className={styles.detailCard}>
                <div className={styles.detailIcon}><Award size={20}/></div>
                <h3 className={styles.detailTitle}>Prizes</h3>
                <p className={styles.detailText}>{event.prizes}</p>
              </div>
            )}
            
            <div className={styles.detailCard}>
              <div className={styles.detailIcon}><Users size={20}/></div>
              <h3 className={styles.detailTitle}>Team Requirements</h3>
              <p className={styles.detailText}>{event.teamSize === 'Individual' ? 'Individual Participation' : `Teams of ${event.teamSize} members`}</p>
            </div>
            
            <div className={styles.detailCard}>
              <div className={styles.detailIcon}><FileText size={20}/></div>
              <h3 className={styles.detailTitle}>Eligibility</h3>
              <p className={styles.detailText}>Open to all currently enrolled students.</p>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <aside className={styles.sidebar}>
          <div className={styles.registrationCard}>
            <h3 className={styles.regTitle}>Registration</h3>
            
            <div className={styles.regMeta}>
              <div className={styles.regMetaRow}>
                <span className={styles.regMetaLabel}>Status:</span>
                <span className={styles.regStatusOpen}>Open</span>
              </div>
              <div className={styles.regMetaRow}>
                <span className={styles.regMetaLabel}>Deadline:</span>
                <span className={styles.regMetaValue}>{formattedDeadline}</span>
              </div>
              <div className={styles.regMetaRow}>
                <span className={styles.regMetaLabel}>Registered:</span>
                <span className={styles.regMetaValue}>{event.registeredCount} {event.teamSize === 'Individual' ? 'Participants' : 'Teams'}</span>
              </div>
            </div>

            <button 
              className={isRegistered ? styles.primaryBtnSuccess : styles.primaryBtn}
              onClick={() => setIsRegistered(true)}
              disabled={isRegistered}
            >
              {isRegistered ? 'Successfully Registered!' : 'Register Now'}
            </button>
            <p className={styles.regHelperText}>
              {isRegistered ? 'Check your email for confirmation details.' : 'You can register as a team leader or join an existing team.'}
            </p>
          </div>
          
          <div className={styles.organizerCard}>
            <h3 className={styles.sidebarTitle}>Organizers</h3>
            <div className={styles.organizerInfo}>
              <div className={styles.clubLogoPlaceholder} data-category={event.category}>
                {club?.name.charAt(0)}
              </div>
              <div>
                <p className={styles.organizerName}>{club?.name}</p>
                <Link to="/clubs" className={styles.organizerLink}>View Club Profile</Link>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default EventDetail;
