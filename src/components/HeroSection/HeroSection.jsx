import React from 'react';
import './HeroSection.css';

const HeroSection = () => {
    return (
        <section id="hero" className="hero-section">
            <div className="hero-overlay"></div>
            <div className="container hero-content">
                <h1 className="hero-title">
                    <span className="hero-subtitle">마음의 평안을 찾는 곳</span><br />
                    <span className="hero-main-title">작은형 신당</span>
                </h1>
                <p className="hero-description">
                    답답한 마음에 밝은 길을 안내해 드립니다.<br className="mobile-break" />
                    맑은 영과 진심을 다하는 상담으로 모십니다.
                </p>
                <div className="hero-actions">
                    <a href="#reservation" className="btn btn-primary hero-btn">예약 문의하기</a>
                    <a href="#location" className="btn btn-outline hero-btn hero-btn-outline">오시는 길</a>
                </div>
            </div>
        </section>
    );
};

export default HeroSection;
