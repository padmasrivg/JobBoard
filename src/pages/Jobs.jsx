import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import api from '../services/api'

function Jobs() {
  const [jobs, setJobs] = useState([])
  const [filters, setFilters] = useState({ search: '', location: '', job_type: '' })

  useEffect(() => {
    const fetchJobs = async () => {
      const params = {}
      if (filters.search) params.search = filters.search
      if (filters.location) params.location = filters.location
      if (filters.job_type) params.job_type = filters.job_type
      const response = await api.get('/jobs/', { params })
      setJobs(response.data)
    }
    fetchJobs()
  }, [filters])

  return (
    <section className="page jobs-page">
      <div className="jobs-header">
        <h2>Jobs</h2>
        <div className="filter-row">
          <input placeholder="Search role or company" value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} />
          <input placeholder="Location" value={filters.location} onChange={(e) => setFilters({ ...filters, location: e.target.value })} />
          <select value={filters.job_type} onChange={(e) => setFilters({ ...filters, job_type: e.target.value })}>
            <option value="">All types</option>
            <option value="full_time">Full Time</option>
            <option value="part_time">Part Time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
          </select>
        </div>
      </div>
      <div className="job-grid">
        {jobs.map((job) => (
          <article key={job.id} className="job-card">
            <Link to={`/jobs/${job.id}`} className="job-card-link">
              <h3>{job.title}</h3>
              <p>{job.company}</p>
              <p>{job.location} • {job.job_type.replace('_', ' ')}</p>
            </Link>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Jobs
