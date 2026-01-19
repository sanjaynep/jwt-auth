import { Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css'

function App() {

  return (
    <div className="app-container">
      <div className="container">
        <div className="row justify-content-center">
          <div className="col-12 col-lg-7">
            <div className="form-box">
              <div className="text-center mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="70" height="70" viewBox="0 0 24 24" fill="none" stroke="#f1f1f5" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                  <circle cx="12" cy="7" r="4"></circle>
                </svg>
              </div>
              
              <h1 className="text-center mb-4">Welcome</h1>
              
              <div className="content-wrapper ms-5 me-5">
                <p className="text-center mb-4">Please register to continue and explore our platform</p>
                
                <div className="d-grid gap-2 mb-4">
                  <Link to="/register" className="btn btn-primary py-2">
                    Register Now
                  </Link>
                </div>
                
                <div className="divider-container mb-4">
                  <hr className="divider-line" />
                  <span className="divider-text">or</span>
                  <hr className="divider-line" />
                </div>
                
                <p className="text-center">
                  Already have an account? <Link to="/login">Sign In</Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

}

export default App
