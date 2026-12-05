import {Link, useLocation} from 'react-router-dom'
import { FileText } from 'lucide-react'

function Navbar() {
  const location = useLocation()
  const isResults = location.pathname === '/results'

  return (
    <nav className='navbar'>
      <div className="navbar-brand">
        <div className="navbar-logo"><FileText size={16} /></div>
        <span className="navbar-name">
          Resume<span className="navbar-name-accent">AI</span>
        </span>
      </div>

      <div className="navbar-tabs">
        <Link
          to="/"
          className={`navbar-tab ${!isResults ? 'active' : ''}`}
        >
          Upload
        </Link>
        <Link
          to="/results"
          className={`navbar-tab ${isResults ? 'active' : ''}`}
        >
          Results
        </Link>
      </div>

      <Link to="/" className="navbar-btn">New analysis</Link>
    </nav>
  )
}

export default Navbar