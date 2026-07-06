import React from 'react';
import logo from './logo.svg';

import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { Header } from './Components/Header';
import { HomePage } from './Pages/HomePage/HomePage';
import { MyProfilePage } from './Pages/MyProfile/MyProfile';
import { Routes, Route } from 'react-router-dom';

function App() {
  return (
    <div className="App container-scroller">
      <Header isAuthenticated={true} userName='Malin Yasantha'/>
      <div className="container-fluid page-body-wrapper">
        <div className="main-panel">
          <Routes>
            <Route path="/" element={<HomePage title="Home Page" />} />
            <Route path="/my-profile" element={<MyProfilePage title="My Profile Page" />} />
          </Routes>
        </div>
      </div>

    </div>
  );
}

export default App;
