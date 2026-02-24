import React from 'react';
import { FaPhoneAlt } from 'react-icons/fa';
import './FloatingContactBar.css';

const FloatingContactBar = () => {
    return (
        <div className="floating-bar-wrapper">
            <div className="floating-bar">
                <a href="tel:010-0000-0000" className="floating-btn">
                    <FaPhoneAlt className="floating-icon" />
                    <span className="floating-text">전화 상담 / 예약하기</span>
                </a>
            </div>
        </div>
    );
};

export default FloatingContactBar;
