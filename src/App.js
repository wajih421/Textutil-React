import './App.css';
import Textform from './components/Textform';
import Navbar from './components/Navbar';
import React, { useState } from 'react';
// import About from './components/About';
import Alert from './components/Alert';

// React Router removed (commented out completely)

// import {
//   BrowserRouter as Router,
//   Routes,
//   Route
// } from "react-router-dom";

function App() {

  const [alert, setAlert] = useState(null);
  const [mode, setMode] = useState('dark');

  const toggleMode = () => {
    if (mode === 'light') {
      setMode('dark');
      document.body.style.backgroundColor = '#121212';
    } else {
      setMode('light');
      document.body.style.backgroundColor = '#F8BBD0';
    }
  };

  return (
    <>
      {/* Router removed */}

      <Navbar
        Homesection="My home"
        mode={mode}
        toggleMode={toggleMode}
      />

      <Alert alert={alert} />

      <div className="container">

        {/* About removed */}
        <Textform Heading="My Text Area" />

      </div>
    </>
  );
}

export default App;