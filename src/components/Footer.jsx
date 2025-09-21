import React from 'react'

function Footer() {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <div className="container">
        <div className="row">
          {/* Kolom kiri */}
          <div className="col-md-6">
            <h5 className="fw-bold">React.js</h5>
            <p className="mb-0">
              © {new Date().getFullYear()} rmailizar. All rights reserved.
            </p>
          </div>

          {/* Kolom kanan */}
          <div className="col-md-6 text-md-end mt-3 mt-md-0">
            <a href="#" className="text-light text-decoration-none me-3">
              Home
            </a>
            <a href="#" className="text-light text-decoration-none me-3">
              About
            </a>
            <a href="#" className="text-light text-decoration-none">
              Contact
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer