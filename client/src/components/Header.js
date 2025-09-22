import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="logo">MP (My Place)</div>
      <nav>
        <button className="nav-btn login">로그인</button>
        <button className="nav-btn signup">회원가입</button>
      </nav>
    </header>
  );
};

export default Header;