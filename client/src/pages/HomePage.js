// client/src/pages/HomePage.js
import React, { useState } from 'react';
import Header from '../components/Header';
import HeroSection from '../components/HeroSection';
import FeaturesSection from '../components/FeaturesSection';
import Footer from '../components/Footer';
import Modal from '../components/Modal';
import PersonalityTest from '../components/PersonalityTest';

const HomePage = () => {
  // 팝업창(Modal)의 열림/닫힘 상태를 관리하는 state
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Modal을 여는 함수
  const openModal = () => {
    setIsModalOpen(true);
  };

  // Modal을 닫는 함수
  const closeModal = () => {
    setIsModalOpen(false);
  };

  return (
    <div>
      <Header />
      <main>
        {/* HeroSection의 버튼이 클릭되면 openModal 함수가 실행되도록 props로 전달 */}
        <HeroSection onTestStart={openModal} />
        <FeaturesSection />
      </main>
      <Footer />

      {/* isModalOpen state에 따라 Modal의 표시 여부가 결정됨 */}
      <Modal isOpen={isModalOpen} onClose={closeModal}>
        {/* Modal 안에 PersonalityTest 컴포넌트를 넣어줌 */}
        <PersonalityTest onClose={closeModal} />
      </Modal>
    </div>
  );
};

export default HomePage;