import { useState, useEffect } from 'react'
import api from '../services/api'

function Dashboard() {
  const [profile, setProfile] = useState(null)
  const [applications, setApplications] = useState([])
  const [jobs, setJobs] = useState([])

  useEffect(() => {
    const loadData = async () => {
      const profileResponse = await api.get('/users/profile/')
      setProfile(profileResponse.data)
      if (profileResponse.data.role === 'employer') {
        const jobsResponse = await api.get('/jobs/', { params: { mine: 'true' } })
        setJobs(jobsResponse.data)
        const applicantResponse = await api.get('/applications/')
        setApplications(applicantResponse.data)
      } else {
        const applicationResponse = await api.get('/applications/')
        setApplications(applicationResponse.data)
      }
    }
    loadData()
  }, [])

  return (
    <section className="page dashboard-page">
      <h2>Dashboard</h2>
      {profile && (
        <div className="dashboard-summary">
          <p>Welcome, {profile.full_name}</p>
          <p>Role: {profile.role.replace('_', ' ')}</p>
        </div>
      )}
      <div className="dashboard-grid">
        {profile?.role === 'employer' ? (
          <>
            <div className="card">
              <h3>Total Jobs</h3>
              <p>{jobs.length}</p>
            </div>
            <div className="card">
              <h3>Total Applicants</h3>
              <p>{applications.length}</p>
            </div>
          </>
        ) : (
          <>
            <div className="card">
              <h3>Applied Jobs</h3>
              <p>{applications.length}</p>
            </div>
          </>
        )}
      </div>
      <div className="application-list">
        {applications.map((app) => (
          <article key={app.id} className="application-card">
            <strong>{app.job_detail?.title}</strong>
            <p>{app.job_detail?.company}</p>
            <span>{app.status}</span>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Dashboard
