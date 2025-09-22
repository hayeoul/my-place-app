// client/src/components/Modal.js
import React from 'react';
import './Modal.css';

const Modal = ({ isOpen, onClose, children }) => {
  if (!isOpen) {
    return null; // isOpen이 false이면 아무것도 렌더링하지 않음
  }

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <button className="modal-close-button" onClick={onClose}>
          &times; {/* 닫기 버튼 (X) */}
        </button>
        {children} {/* Modal 안에 들어올 내용 */}
      </div>
    </div>
  );
};

export default Modal;