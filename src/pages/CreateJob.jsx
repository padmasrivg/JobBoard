import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../services/api'

function CreateJob() {
  const navigate = useNavigate()
  const [form, setForm] = useState({ title: '', company: '', location: '', salary: '', job_type: 'full_time', description: '' })
  const [error, setError] = useState('')

  const handleSubmit = async (event) => {
    event.preventDefault()
    try {
      await api.post('/jobs/', form)
      navigate('/manage-jobs')
    } catch (err) {
      setError('Unable to create job. Please check the fields.')
    }
  }

  return (
    <section className="page create-job-page">
      <h2>Create Job</h2>
      <form onSubmit={handleSubmit} className="form-card">
        <label>
          Title
          <input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} required />
        </label>
        <label>
          Company
          <input value={form.company} onChange={(e) => setForm({ ...form, company: e.target.value })} required />
        </label>
        <label>
          Location
          <input value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} required />
        </label>
        <label>
          Salary
          <input value={form.salary} onChange={(e) => setForm({ ...form, salary: e.target.value })} />
        </label>
        <label>
          Job Type
          <select value={form.job_type} onChange={(e) => setForm({ ...form, job_type: e.target.value })}>
            <option value="full_time">Full Time</option>
            <option value="part_time">Part Time</option>
            <option value="contract">Contract</option>
            <option value="internship">Internship</option>
          </select>
        </label>
        <label>
          Description
          <textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} rows={6} required />
        </label>
        {error && <p className="error-text">{error}</p>}
        <button type="submit">Create</button>
      </form>
    </section>
  )
}

export default CreateJob
