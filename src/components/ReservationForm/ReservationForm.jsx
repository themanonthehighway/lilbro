import React, { useState } from 'react';
import './ReservationForm.css';

const ReservationForm = () => {
    const [formData, setFormData] = useState({
        name: '',
        phone: '',
        date: '',
        message: ''
    });

    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState(null); // 'success' 또는 null

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);

        // HTML5 required 속성으로 1차 검증, 여기서 별도 추가 검증을 할 수도 있습니다.

        // 이메일이나 서버로 데이터를 전송하는 로직 대신 임시 딜레이로 시뮬레이션
        setTimeout(() => {
            setIsSubmitting(false);
            setSubmitStatus('success');
            setFormData({ name: '', phone: '', date: '', message: '' }); // 폼 초기화

            // 5초 후 알림창 닫기
            setTimeout(() => setSubmitStatus(null), 5000);
        }, 1500);
    };

    return (
        <section id="reservation" className="section reservation-section">
            <div className="container">
                <h2 className="section-title">예약 안내 및 문의</h2>
                <p className="reservation-desc">
                    원하시는 날짜와 시간을 남겨주시면, 확인 후 연락을 드려 예약 확정을 안내해 드립니다.<br />
                    (100% 예약제로 운영됩니다.)
                </p>

                <div className="form-container">
                    <form onSubmit={handleSubmit} className="reservation-form">
                        <div className="form-group row">
                            <div className="form-field">
                                <label htmlFor="name">성함 (필수)</label>
                                <input
                                    type="text"
                                    id="name"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="예: 홍길동"
                                />
                            </div>
                            <div className="form-field">
                                <label htmlFor="phone">연락처 (필수)</label>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    required
                                    placeholder="예: 010-0000-0000"
                                />
                            </div>
                        </div>

                        <div className="form-group">
                            <label htmlFor="date">희망 방문 날짜 및 시간</label>
                            <input
                                type="text"
                                id="date"
                                name="date"
                                value={formData.date}
                                onChange={handleChange}
                                placeholder="예: 10월 24일 오후 2시쯤"
                            />
                        </div>

                        <div className="form-group">
                            <label htmlFor="message">간단한 문의 내용</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                rows="4"
                                placeholder="어떤 점이 궁금하신지 간단히 적어주시면 상담 준비에 큰 도움이 됩니다. (예: 신년 운세, 이사 방향 등)"
                            ></textarea>
                        </div>

                        <button type="submit" className="btn btn-primary submit-btn" disabled={isSubmitting}>
                            {isSubmitting ? '전송 중입니다...' : '예약 문의하기'}
                        </button>

                        {submitStatus === 'success' && (
                            <div className="submit-success-msg">
                                접수가 완료되었습니다! 빠른 시일 내에 기재해주신 연락처로 안내 연락을 드리겠습니다.
                            </div>
                        )}
                    </form>
                </div>
            </div>
        </section>
    );
};

export default ReservationForm;
