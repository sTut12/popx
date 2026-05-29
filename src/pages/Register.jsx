import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Register() {
  const navigate = useNavigate()
  const [fullName, setFullName] = useState('')
  const [phoneNumber, setPhoneNumber] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [companyName, setCompanyName] = useState('')
  const [isAgency, setIsAgency] = useState('no')

  const handleRegister = (e) => {
    e.preventDefault()
    if (fullName && phoneNumber && email && password && companyName) {
      navigate('/profile')
    }
  }

  return (
    <div className="register-page">
      <div className="form-header">
        <h1>Create your PopX account</h1>
      </div>

      <form onSubmit={handleRegister}>
        <div className="form-group">
          <label htmlFor="fullName">Full Name*</label>
          <input
            type="text"
            id="fullName"
            placeholder="Marry Doe"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="phoneNumber">Phone number*</label>
          <input
            type="tel"
            id="phoneNumber"
            placeholder="Marry Doe"
            value={phoneNumber}
            onChange={(e) => setPhoneNumber(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="email">Email address*</label>
          <input
            type="email"
            id="email"
            placeholder="Marry Doe"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="password">Password*</label>
          <input
            type="password"
            id="password"
            placeholder="Marry Doe"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="companyName">Company name</label>
          <input
            type="text"
            id="companyName"
            placeholder="Marry Doe"
            value={companyName}
            onChange={(e) => setCompanyName(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>Are you an Agency?*</label>
          <div className="radio-group">
            <div className="radio-option">
              <input
                type="radio"
                id="agencyYes"
                name="agency"
                value="yes"
                checked={isAgency === 'yes'}
                onChange={(e) => setIsAgency(e.target.value)}
              />
              <label htmlFor="agencyYes">Yes</label>
            </div>
            <div className="radio-option">
              <input
                type="radio"
                id="agencyNo"
                name="agency"
                value="no"
                checked={isAgency === 'no'}
                onChange={(e) => setIsAgency(e.target.value)}
              />
              <label htmlFor="agencyNo">No</label>
            </div>
          </div>
        </div>

        <div className="form-submit">
          <button type="submit" className="button button-primary">
            Create Account
          </button>
        </div>
      </form>
    </div>
  )
}
