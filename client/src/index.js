// client/src/index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom'; // 👈 1. BrowserRouter 불러오기
import './index.css';
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter> {/* 👈 2. <App />을 이걸로 감싸기 */}
      <App />
    </BrowserRouter>
  </React.StrictMode>
);