import React from 'react';
import { Outlet } from 'react-router-dom';
import TopNav from './TopNav.tsx';
import styles from './AppLayout.module.css';

const AppLayout: React.FC = () => {
  return (
    <div className={styles.appContainer}>
      <TopNav />
      <main className={styles.mainContent}>
        <Outlet />
      </main>
    </div>
  );
};

export default AppLayout;
