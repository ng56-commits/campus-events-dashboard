import React, { useState } from 'react';
import { AlertTriangle, MapPin } from 'lucide-react';
import styles from './Calendar.module.css';

const Calendar: React.FC = () => {
  const [activeView, setActiveView] = useState<'Month' | 'Week' | 'Agenda'>('Week');

  return (
    <div className="container">
      <header className={styles.pageHeader}>
        <div className={styles.headerLeft}>
          <h1 className={styles.title}>Campus Schedule</h1>
          <p className={styles.subtitle}>April 2026</p>
        </div>
        
        <div className={styles.viewToggle}>
          <button 
            className={activeView === 'Month' ? styles.toggleBtnActive : styles.toggleBtn}
            onClick={() => setActiveView('Month')}
          >
            Month
          </button>
          <button 
            className={activeView === 'Week' ? styles.toggleBtnActive : styles.toggleBtn}
            onClick={() => setActiveView('Week')}
          >
            Week
          </button>
          <button 
            className={activeView === 'Agenda' ? styles.toggleBtnActive : styles.toggleBtn}
            onClick={() => setActiveView('Agenda')}
          >
            Agenda
          </button>
        </div>
      </header>

      <div className={styles.calendarContainer}>
        {/* Simplified Week View representation for the design requirement */}
        <div className={styles.timeline}>
          <div className={styles.timeSlot}>
            <span className={styles.timeLabel}>1:00 PM</span>
            <div className={styles.slotContent}></div>
          </div>
          
          <div className={styles.timeSlot}>
            <span className={styles.timeLabel}>2:00 PM</span>
            <div className={styles.slotContent}>
              
              {/* Conflict Container */}
              <div className={styles.conflictContainer}>
                <div className={styles.conflictHeader}>
                  <AlertTriangle size={14} />
                  <span>SCHEDULING CONFLICT</span>
                </div>
                
                <div className={styles.conflictEvents}>
                  <div className={styles.calendarEvent} data-category="Technology">
                    <div className={styles.eventAccent}></div>
                    <div className={styles.eventInfo}>
                      <span className={styles.eventTime}>2:00 PM - 4:00 PM</span>
                      <h4 className={styles.eventTitle}>Coding Club &mdash; Git Workshop</h4>
                      <div className={styles.eventMeta}>
                        <MapPin size={12} /> Innovation Lab
                      </div>
                    </div>
                  </div>
                  
                  <div className={styles.calendarEvent} data-category="Literary">
                    <div className={styles.eventAccent}></div>
                    <div className={styles.eventInfo}>
                      <span className={styles.eventTime}>2:00 PM - 3:30 PM</span>
                      <h4 className={styles.eventTitle}>Literature Club &mdash; Open Mic</h4>
                      <div className={styles.eventMeta}>
                        <MapPin size={12} /> Student Lounge
                      </div>
                    </div>
                  </div>
                </div>
              </div>

            </div>
          </div>
          
          <div className={styles.timeSlot}>
            <span className={styles.timeLabel}>3:00 PM</span>
            <div className={styles.slotContent}></div>
          </div>
          
          <div className={styles.timeSlot}>
            <span className={styles.timeLabel}>4:00 PM</span>
            <div className={styles.slotContent}></div>
          </div>

          <div className={styles.timeSlot}>
            <span className={styles.timeLabel}>5:00 PM</span>
            <div className={styles.slotContent}>
              <div className={styles.calendarEvent} data-category="Science" style={{width: '60%'}}>
                <div className={styles.eventAccent}></div>
                <div className={styles.eventInfo}>
                  <span className={styles.eventTime}>5:00 PM - 6:00 PM</span>
                  <h4 className={styles.eventTitle}>Astronomy Club &mdash; Solar Observation</h4>
                  <div className={styles.eventMeta}>
                    <MapPin size={12} /> Observatory Roof
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Calendar;
