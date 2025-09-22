// client/src/components/HeroSection.js (수정된 최종 코드)
import React from 'react';
import './HeroSection.css';

// 1. props로 onTestStart 함수를 받아옵니다.
const HeroSection = ({ onTestStart }) => {
  return (
    <section className="hero-section">
      <div className="hero-content">
        <h1>나와 꼭 맞는 장소를 찾다, MP (My Place)</h1>
        <p>성향 테스트를 통해 당신의 성향을 분석하고, 나와 결이 같은 사람들이 추천하는 특별한 장소를 발견하세요.</p>
        
        {/* 2. Link를 button으로 바꾸고, 클릭 시 onTestStart 함수를 실행합니다. */}
        <button onClick={onTestStart} className="cta-button">
          내 성향 찾고 장소 추천받기
        </button>
      </div>
    </section>
  );
};

export default HeroSection;