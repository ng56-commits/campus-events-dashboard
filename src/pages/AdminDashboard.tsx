import React from 'react';
import { EVENTS, REGISTRATIONS } from '../data/mock';
import { BarChart3, Users, Calendar, TrendingUp } from 'lucide-react';
import styles from './AdminDashboard.module.css';

const AdminDashboard: React.FC = () => {
  const clubId = 'c-coding'; // Hardcoded for mockup (Acting as Coding Club Admin)
  
  const clubEvents = EVENTS.filter(e => e.clubId === clubId);
  const upcomingEventsCount = clubEvents.filter(e => e.status === 'Open').length;
  
  // Total registrations across club's events
  const totalRegistrations = clubEvents.reduce((acc, event) => acc + event.registeredCount, 0);

  return (
    <div className={styles.adminContainer}>
      
      {/* Sidebar for Admin - specific to admin layout requirement */}
      <aside className={styles.adminSidebar}>
        <div className={styles.adminLogo}>
          Coding Club Admin
        </div>
        <nav className={styles.adminNav}>
          <button className={styles.adminNavBtnActive}>Overview</button>
          <button className={styles.adminNavBtn}>Manage Events</button>
          <button className={styles.adminNavBtn}>Registrations</button>
          <button className={styles.adminNavBtn}>Analytics</button>
          <button className={styles.adminNavBtn}>Club Profile</button>
        </nav>
      </aside>

      <main className={styles.adminMain}>
        <header className={styles.adminHeader}>
          <h1 className={styles.title}>Dashboard Overview</h1>
          <button className={styles.createBtn}>+ Create Event</button>
        </header>

        <div className={styles.metricsGrid}>
          <div className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <span className={styles.metricLabel}>Upcoming Events</span>
              <Calendar size={16} className={styles.metricIcon} />
            </div>
            <div className={styles.metricValue}>{upcomingEventsCount}</div>
            <span className={styles.metricTrend}>+1 from last month</span>
          </div>
          
          <div className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <span className={styles.metricLabel}>Total Registrations</span>
              <Users size={16} className={styles.metricIcon} />
            </div>
            <div className={styles.metricValue}>{totalRegistrations}</div>
            <span className={styles.metricTrend}>+24% from last semester</span>
          </div>

          <div className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <span className={styles.metricLabel}>Avg. Attendance</span>
              <TrendingUp size={16} className={styles.metricIcon} />
            </div>
            <div className={styles.metricValue}>82%</div>
            <span className={styles.metricTrend}>Steady</span>
          </div>

          <div className={styles.metricCard}>
            <div className={styles.metricHeader}>
              <span className={styles.metricLabel}>Profile Views</span>
              <BarChart3 size={16} className={styles.metricIcon} />
            </div>
            <div className={styles.metricValue}>1,204</div>
            <span className={styles.metricTrend}>+12% this week</span>
          </div>
        </div>

        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Recent Registrations</h2>
          <div className={styles.tableContainer}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th>Participant / Team</th>
                  <th>Event</th>
                  <th>Registration Date</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {REGISTRATIONS.map(reg => (
                  <tr key={reg.id}>
                    <td className={styles.tdTeam}>{reg.teamName || 'Individual (u-current)'}</td>
                    <td className={styles.tdEvent}>TECHNOVA 2026</td>
                    <td className={styles.tdDate}>{new Date(reg.registrationDate).toLocaleDateString()}</td>
                    <td>
                      <span className={styles.statusBadge}>{reg.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

      </main>
    </div>
  );
};

export default AdminDashboard;
