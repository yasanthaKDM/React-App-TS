import React from 'react';
import logo from './logo.svg';

import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';

import { Header } from './Components/Header';
import { HomePage } from './Pages/HomePage/HomePage';
import { MyProfilePage } from './Pages/MyProfile/MyProfile';
import { Routes, Route } from 'react-router-dom';
import { Footer } from './Components/Footer';
import { Navigator } from './Components/Navigator';

function App() {
  return (
    <div className="App container-scroller">
      <Header isAuthenticated={true} userName='Malin Yasantha'/>
      <div className="container-fluid page-body-wrapper">
        <Navigator isAuthenticated={true} IsAdmin={true} />
        <div className="main-panel">
          <Routes>
            <Route path="/" element={<HomePage title="Home Page" />} />
            <Route path="/my-profile" element={<MyProfilePage title="My Profile Page" />} />
          </Routes>
          
        <Footer systemVersion={'V4.0.6'} />
        </div>
      </div>

    </div>
  );
}

export default App;
