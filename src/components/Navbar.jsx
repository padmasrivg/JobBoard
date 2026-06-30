import { Link } from 'react-router-dom'

function Navbar() {
  const token = localStorage.getItem('access_token')
  const user = localStorage.getItem('user') ? JSON.parse(localStorage.getItem('user')) : null
  const isEmployer = user?.role === 'employer'

  const handleLogout = () => {
    localStorage.removeItem('access_token')
    localStorage.removeItem('refresh_token')
    localStorage.removeItem('user')
    window.location.href = '/login'
  }

  return (
    <header className="navbar">
      <div className="brand">JobBoard</div>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/jobs">Jobs</Link>
        {token ? <Link to="/dashboard">Dashboard</Link> : null}
        {isEmployer ? <Link to="/manage-jobs">Manage Jobs</Link> : null}
        {isEmployer ? <Link to="/applicants">Applicants</Link> : null}
        {token ? <Link to="/profile">Profile</Link> : null}
        {token ? <button type="button" onClick={handleLogout}>Logout</button> : <><Link to="/login">Login</Link><Link to="/register">Register</Link></>}
      </nav>
    </header>
  )
}

export default Navbar
