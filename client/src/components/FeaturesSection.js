import React from 'react';
import './FeaturesSection.css';

const FeaturesSection = () => {
  const features = [
    { title: '성향 기반 추천', description: '간단한 테스트로 당신의 성향을 파악하고 맞춤 장소를 추천해 드립니다.' },
    { title: '나만의 장소 등록', description: '아직 알려지지 않은 당신만의 소중한 장소를 직접 등록하고 공유하세요.' },
    { title: '진짜들의 커뮤니티', description: '나와 비슷한 성향의 사람들이 남긴 솔직한 리뷰를 확인하고 소통해 보세요.' }
  ];

  return (
    <section className="features-section">
      <h2>My Place 핵심 기능</h2>
      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;