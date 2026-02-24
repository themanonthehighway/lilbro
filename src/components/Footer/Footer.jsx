import React from 'react';
import './Footer.css';

const Footer = () => {
    return (
        <footer className="footer">
            <div className="container footer-container">
                <div className="footer-content">
                    <div className="footer-info">
                        <h3 className="footer-title">작은형 신당</h3>
                        <p className="footer-desc">사주, 궁합, 택일, 신점 등 정성을 다해 모십니다.</p>
                    </div>
                    <div className="footer-contact">
                        <p><strong>전화번호:</strong> <a href="tel:010-0000-0000">010-0000-0000</a></p>
                        <p><strong>주소:</strong> 서울특별시 OOO 구 OOO 동 (상세주소 확인 요망)</p>
                        <p><strong>영업시간:</strong> 매일 09:00 - 20:00 (예약 필수)</p>
                    </div>
                </div>
                <div className="footer-bottom">
                    <div className="footer-copyright">
                        &copy; {new Date().getFullYear()} 작은형 홈페이지. All rights reserved.
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
