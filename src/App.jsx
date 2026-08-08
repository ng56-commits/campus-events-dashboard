import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Landing from './pages/Landing'
import EventFeed from './pages/EventFeed'
import EventDetail from './pages/EventDetail'
import CalendarView from './pages/CalendarView'
import PastEvents from './pages/PastEvents'
import ClubProfile from './pages/ClubProfile'
import ClubDashboard from './pages/ClubDashboard'
import Login from './pages/Login'
import AdminDashboard from './pages/AdminDashboard'

export default function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/events" element={<EventFeed />} />
        <Route path="/events/:id" element={<EventDetail />} />
        <Route path="/calendar" element={<CalendarView />} />
        <Route path="/past-events" element={<PastEvents />} />
        <Route path="/clubs/:id" element={<ClubProfile />} />
        <Route path="/club-dashboard" element={<ClubDashboard />} />
        <Route path="/login" element={<Login />} />
        <Route path="/admin" element={<AdminDashboard />} />
      </Routes>
    </Layout>
  )
}
