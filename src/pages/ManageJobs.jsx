import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

function ManageJobs() {
  const [jobs, setJobs] = useState([])
  const navigate = useNavigate()

  useEffect(() => {
    api.get('/jobs/', { params: { mine: 'true' } }).then((response) => setJobs(response.data))
  }, [])

  const handleDelete = async (id) => {
    await api.delete(`/jobs/${id}/`)
    setJobs((current) => current.filter((job) => job.id !== id))
  }

  return (
    <section className="page manage-jobs-page">
      <div className="jobs-header">
        <h2>Manage Jobs</h2>
        <button onClick={() => navigate('/create-job')}>New Job</button>
      </div>
      <div className="job-grid">
        {jobs.map((job) => (
          <article key={job.id} className="job-card">
            <h3>{job.title}</h3>
            <p>{job.company}</p>
            <div className="job-actions">
              <button type="button" onClick={() => navigate(`/jobs/${job.id}`)}>View</button>
              <button type="button" onClick={() => handleDelete(job.id)}>Delete</button>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

export default ManageJobs
