import { useNavigate } from 'react-router-dom'

export default function Profile() {
  const navigate = useNavigate()

  const handleLogout = () => {
    navigate('/')
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <h1>Account Settings</h1>
      </div>

      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-image">
            👤
          </div>

          <div className="profile-info">
            <h2>Marry Doe</h2>
            <p className="email">MarryDoe@gmail.com</p>
          </div>
        </div>

        <div className="profile-description">
          <p>
            Lorem Ipsum Dolor Sit Amet. Consectetur Adipiscing Elitр. Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquuyam Erat, Sed Diam
          </p>
        </div>

        <div className="profile-actions">
          <button className="button button-primary" onClick={handleLogout}>
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}
