import { useState, useEffect } from 'react'
import api from '../services/api'

function Applicants() {
  const [applications, setApplications] = useState([])
  const [userRole, setUserRole] = useState(null)

  useEffect(() => {
    const user = localStorage.getItem('user')
    setUserRole(user ? JSON.parse(user).role : null)
    api.get('/applications/').then((response) => setApplications(response.data))
  }, [])

  const updateStatus = async (id, status) => {
    try {
      const response = await api.patch(`/applications/${id}/`, { status })
      setApplications((current) => current.map((application) => (application.id === id ? response.data : application)))
    } catch (error) {
      console.error('Status update failed', error)
    }
  }

  return (
    <section className="page applicants-page">
      <h2>Applicants</h2>
      {userRole !== 'employer' ? (
        <p>Only employers can manage application status. Please login with an employer account.</p>
      ) : (
        <div className="application-list">
          {applications.map((application) => (
            <article key={application.id} className="application-card">
              <strong>{application.job_detail?.title}</strong>
              <p>{application.applicant}</p>
              <p>{application.job_detail?.company}</p>
              <label>
                Status
                <select value={application.status} onChange={(e) => updateStatus(application.id, e.target.value)}>
                  <option value="applied">Applied</option>
                  <option value="reviewing">Reviewing</option>
                  <option value="accepted">Accepted</option>
                  <option value="rejected">Rejected</option>
                </select>
              </label>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

export default Applicants
