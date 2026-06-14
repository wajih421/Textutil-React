import React from 'react';
import PropTypes from 'prop-types';

export default function Navbar(props) {

  return (
    <nav className={`navbar navbar-expand-lg navbar-${props.mode} bg-${props.mode}`}>

      <div className="container-fluid">

        {/* Brand */}
        <a className="navbar-brand" href="/">
          Textutils
        </a>

        {/* Toggle Button */}
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        {/* Navbar Content */}
        <div className="collapse navbar-collapse" id="navbarSupportedContent">

          {/* Left Links */}
          <ul className="navbar-nav me-auto mb-2 mb-lg-0">

            <li className="nav-item">
              <a className="nav-link active" href="/">
                {props.Homesection}
              </a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="/">
                About
              </a>
            </li>

          </ul>

          {/* Dark Mode Switch */}
          <div className={`form-check form-switch text-${props.mode === 'light' ? 'dark' : 'light'}`}>

            <input
              className="form-check-input"
              onClick={props.toggleMode}
              type="checkbox"
              role="switch"
              id="switchCheckDefault"
            />

            <label className="form-check-label" htmlFor="switchCheckDefault">
              Enable dark mode
            </label>

          </div>

        </div>
      </div>
    </nav>
  );
}

Navbar.propTypes = {
  Homesection: PropTypes.string,
  mode: PropTypes.string,
  toggleMode: PropTypes.func
};