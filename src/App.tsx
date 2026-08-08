import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Calendar from './pages/Calendar';
import Clubs from './pages/Clubs';
import MyRegistrations from './pages/MyRegistrations';
import PastEvents from './pages/PastEvents';
import EventDetail from './pages/EventDetail';
import AdminDashboard from './pages/AdminDashboard';

const App: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<AppLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="events/:id" element={<EventDetail />} />
          <Route path="calendar" element={<Calendar />} />
          <Route path="clubs" element={<Clubs />} />
          <Route path="my-registrations" element={<MyRegistrations />} />
          <Route path="past-events" element={<PastEvents />} />
          <Route path="admin" element={<AdminDashboard />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
};

export default App;
