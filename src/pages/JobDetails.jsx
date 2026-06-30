import { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'
import api from '../services/api'

function JobDetails() {
  const { id } = useParams()
  const [job, setJob] = useState(null)
  const [resume, setResume] = useState(null)
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get(`/jobs/${id}/`).then((response) => setJob(response.data))
  }, [id])

  const handleApply = async (event) => {
    event.preventDefault()
    if (!resume) {
      setMessage('Please select a resume to upload.')
      return
    }

    const data = new FormData()
    data.append('job', id)
    data.append('resume', resume)

    try {
      await api.post('/applications/', data)
      setMessage('Application submitted successfully.')
    } catch (error) {
      setMessage('Unable to submit application. Please try again.')
    }
  }

  return (
    <section className="page job-details-page">
      {job ? (
        <>
          <article className="job-card">
            <h2>{job.title}</h2>
            <p>{job.company}</p>
            <p>{job.location} • {job.job_type.replace('_', ' ')}</p>
            <p>{job.description}</p>
            <p>Salary: {job.salary || 'Not specified'}</p>
          </article>
          <form onSubmit={handleApply} className="form-card">
            <h3>Apply for this role</h3>
            <input type="file" accept="application/pdf,application/msword" onChange={(e) => setResume(e.target.files?.[0])} />
            {message && <p className="error-text">{message}</p>}
            <button type="submit">Submit Application</button>
          </form>
        </>
      ) : (
        <p>Loading job details...</p>
      )}
    </section>
  )
}

export default JobDetails
