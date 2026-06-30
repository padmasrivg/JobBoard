import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import Home from './pages/Home'
import Jobs from './pages/Jobs'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Profile from './pages/Profile'
import JobDetails from './pages/JobDetails'
import CreateJob from './pages/CreateJob'
import ManageJobs from './pages/ManageJobs'
import Applicants from './pages/Applicants'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import ProtectedRoute from './components/ProtectedRoute'

function App() {
  const token = localStorage.getItem('access_token')

  return (
    <BrowserRouter>
      <Navbar />
      <main className="app-shell">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/jobs" element={<Jobs />} />
          <Route path="/jobs/:id" element={<JobDetails />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
          <Route path="/profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
          <Route path="/create-job" element={<ProtectedRoute requireEmployer><CreateJob /></ProtectedRoute>} />
          <Route path="/manage-jobs" element={<ProtectedRoute requireEmployer><ManageJobs /></ProtectedRoute>} />
          <Route path="/applicants" element={<ProtectedRoute requireEmployer><Applicants /></ProtectedRoute>} />
        </Routes>
      </main>
      <Footer />
    </BrowserRouter>
  )
}

export default App
