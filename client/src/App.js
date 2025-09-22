// client/src/App.js
import React from 'react';
import { Routes, Route } from 'react-router-dom'; // 👈 1. Routes와 Route 불러오기
import HomePage from './pages/HomePage'; // 👈 2. 안 썼던 HomePage 다시 불러오기
import Map from './components/Map';
import './index.css';

function App() {
  return (
    <div className="App">
      <Routes> {/* 👈 3. <Routes>로 전체 경로를 감싸기 */}
        {/* 주소가 "/"일 때는 HomePage를 보여줌 */}
        <Route path="/" element={<HomePage />} /> 

        {/* 주소가 "/map"일 때는 Map을 보여줌 */}
        <Route path="/map" element={<Map />} />
      </Routes>
    </div>
  );
}

export default App;