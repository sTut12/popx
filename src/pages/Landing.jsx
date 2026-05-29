import { useNavigate } from 'react-router-dom'

export default function Landing() {
  const navigate = useNavigate()

  return (
    <div className="landing-page">
      <div className="landing-spacer" />

      <div className="landing-content">
        <h1>Welcome to PopX</h1>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit.
        </p>
      </div>

      <div className="landing-buttons">
        <button 
          className="button button-primary"
          onClick={() => navigate('/register')}
        >
          Create Account
        </button>
        <button 
          className="button button-secondary"
          onClick={() => navigate('/login')}
        >
          Already Registered? Login
        </button>
      </div>
    </div>
  )
}
