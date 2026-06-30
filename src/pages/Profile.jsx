import { useState, useEffect } from 'react'
import api from '../services/api'

function Profile() {
  const [profile, setProfile] = useState(null)
  const [form, setForm] = useState({ full_name: '' })
  const [isEditing, setIsEditing] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    api.get('/users/profile/').then((response) => {
      setProfile(response.data)
      setForm({ full_name: response.data.full_name })
    })
  }, [])

  const handleSave = async (event) => {
    event.preventDefault()
    try {
      const response = await api.patch('/users/profile/', { full_name: form.full_name })
      setProfile(response.data)
      localStorage.setItem('user', JSON.stringify(response.data))
      setMessage('Profile updated successfully.')
      setIsEditing(false)
    } catch (error) {
      setMessage('Unable to update profile. Please try again.')
    }
  }

  return (
    <section className="page profile-page">
      <h2>Profile</h2>
      {profile ? (
        <div className="profile-card">
          <p><strong>Name:</strong> {profile.full_name}</p>
          <p><strong>Email:</strong> {profile.email}</p>
          <p><strong>Role:</strong> {profile.role.replace('_', ' ')}</p>
          {isEditing ? (
            <form onSubmit={handleSave} className="form-card">
              <label>
                Full name
                <input value={form.full_name} onChange={(e) => setForm({ full_name: e.target.value })} required />
              </label>
              {message && <p className="error-text">{message}</p>}
              <button type="submit">Save</button>
              <button type="button" onClick={() => setIsEditing(false)}>Cancel</button>
            </form>
          ) : (
            <button type="button" onClick={() => setIsEditing(true)}>Edit Profile</button>
          )}
        </div>
      ) : (
        <p>Loading profile...</p>
      )}
    </section>
  )
}

export default Profile
