import React from 'react';
import './GallerySection.css';

const GallerySection = () => {
    // 실제 사진이 준비되기 전까지 사용할 임시 감성 이미지
    const images = [
        'https://images.unsplash.com/photo-1623067645161-0012cedba067?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1599388835263-54ba1d6c81bb?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1548651817-edb79ec6f2c6?auto=format&fit=crop&q=80&w=800',
        'https://images.unsplash.com/photo-1601262947472-3f114eaecdf3?auto=format&fit=crop&q=80&w=800'
    ];

    return (
        <section id="gallery" className="section gallery-section">
            <div className="container">
                <h2 className="section-title">활동 사진</h2>
                <p className="gallery-description">
                    정성을 다해 기도하고 모시는 일상의 기록입니다.
                </p>

                <div className="gallery-grid">
                    {images.map((src, index) => (
                        <div key={index} className="gallery-item">
                            <img src={src} alt={`갤러리 활동 사진 ${index + 1}`} loading="lazy" />
                            <div className="gallery-overlay">
                                <span className="gallery-overlay-text">사진 보기</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default GallerySection;
