import React, { useState } from 'react';
import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
import './QnaSection.css';

const faqs = [
    {
        question: "전화 상담도 가능한가요?",
        answer: "네, 거리가 멀거나 방문이 어려우신 분들을 위해 전화 상담도 진행하고 있습니다. 예약 폼에 '전화 상담 희망'이라고 남겨주시거나 하단의 전화 버튼으로 문의해 주세요."
    },
    {
        question: "복채(상담 비용)는 어떻게 되나요?",
        answer: "상담 종류(신점, 사주, 궁합, 택일 등)와 필요한 시간에 따라 차이가 있습니다. 기본 상담은 5만 원부터 시작하며, 자세한 비용은 예약 시 친절하게 안내해 드립니다."
    },
    {
        question: "예약 없이 방문해도 상담받을 수 있나요?",
        answer: "기도 일정이나 다른 분의 예약 상담이 있을 수 있어, 100% 예약제로 우선 운영하고 있습니다. 오시기 전에 꼭 연락을 주시어 편안한 시간에 일정을 잡아주시기 바랍니다."
    }
];

const QnaSection = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <section id="qna" className="section qna-section">
            <div className="container">
                <h2 className="section-title">자주 묻는 질문</h2>

                <div className="qna-list">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className={`qna-item ${activeIndex === index ? 'active' : ''}`}
                            onClick={() => toggleAccordion(index)}
                        >
                            <div className="qna-question">
                                <h3>{faq.question}</h3>
                                <span className="qna-icon">
                                    {activeIndex === index ? <FaChevronUp /> : <FaChevronDown />}
                                </span>
                            </div>
                            <div className="qna-answer-wrapper">
                                <div className="qna-answer">
                                    <p>{faq.answer}</p>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default QnaSection;
