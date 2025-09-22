// client/src/components/PersonalityTest.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // 페이지 이동을 위한 hook
import './PersonalityTest.css';

const PersonalityTest = ({ onClose }) => {
  const [answers, setAnswers] = useState({ q1: null, q2: null });
  const navigate = useNavigate();

  const handleAnswer = (question, answer) => {
    setAnswers({ ...answers, [question]: answer });
  };

  const handleSubmit = () => {
    if (answers.q1 && answers.q2) {
      const result = answers.q1 + answers.q2;
      alert(`당신의 성향은 ${result} 타입입니다! 맞춤 장소를 추천해 드릴게요.`);
      onClose(); // 모달을 닫고
      navigate('/map'); // 지도 페이지로 이동
    } else {
      alert('모든 질문에 답변해주세요!');
    }
  };

  return (
    <div className="test-container">
      <h2>간단 성향 테스트</h2>
      <div className="question">
        <p>Q1. 주말에 당신은?</p>
        <button onClick={() => handleAnswer('q1', 'E')} className={answers.q1 === 'E' ? 'selected' : ''}>
          친구들과 약속을 잡는다
        </button>
        <button onClick={() => handleAnswer('q1', 'I')} className={answers.q1 === 'I' ? 'selected' : ''}>
          집에서 조용히 쉰다
        </button>
      </div>
      <div className="question">
        <p>Q2. 여행을 갈 때 당신은?</p>
        <button onClick={() => handleAnswer('q2', 'J')} className={answers.q2 === 'J' ? 'selected' : ''}>
          꼼꼼하게 계획을 세운다
        </button>
        <button onClick={() => handleAnswer('q2', 'P')} className={answers.q2 === 'P' ? 'selected' : ''}>
          즉흥적으로 움직인다
        </button>
      </div>
      <button className="submit-button" onClick={handleSubmit}>
        결과 보기
      </button>
    </div>
  );
};

export default PersonalityTest;