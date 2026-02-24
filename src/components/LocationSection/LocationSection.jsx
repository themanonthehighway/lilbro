import React from 'react';
import { FaMapMarkerAlt, FaSubway, FaParking } from 'react-icons/fa';
import './LocationSection.css';

const LocationSection = () => {
    return (
        <section id="location" className="section bg-light location-section">
            <div className="container">
                <h2 className="section-title">오시는 길</h2>

                <div className="location-content">
                    <div className="map-container">
                        {/* 서울 시청 좌표로 임시 설정되어 있습니다. 추후 수정 필요 */}
                        <iframe
                            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3162.9234857731737!2d126.97538961556637!3d37.56623667979822!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x357ca2eb421c448d%3A0x7d6c6e760c41072a!2z7ISc7Jq47Yq567OE7Iuc7LKt!5e0!3m2!1sko!2skr!4v1680000000000!5m2!1sko!2skr"
                            width="100%"
                            height="100%"
                            style={{ border: 0 }}
                            allowFullScreen=""
                            loading="lazy"
                            referrerPolicy="no-referrer-when-downgrade"
                            title="오시는 길 지도"
                        ></iframe>
                    </div>

                    <div className="location-info">
                        <div className="info-block">
                            <div className="info-icon"><FaMapMarkerAlt /></div>
                            <div className="info-text">
                                <h3>주소</h3>
                                <p>서울특별시 OOO구 OOO동 123-45</p>
                                <p className="detail-address">ㅇㅇ건물 2층 작은형 신당</p>
                            </div>
                        </div>

                        <div className="info-block">
                            <div className="info-icon"><FaSubway /></div>
                            <div className="info-text">
                                <h3>대중교통</h3>
                                <p>ㅇㅇ역 1번 출구에서 도보 5분 거리</p>
                                <p>버스: 123, 456번 'ㅇㅇ사거리' 정류장 하차</p>
                            </div>
                        </div>

                        <div className="info-block">
                            <div className="info-icon"><FaParking /></div>
                            <div className="info-text">
                                <h3>주차 안내</h3>
                                <p>건물 뒷편 전용 주차장 무료 이용 가능합니다.</p>
                                <p className="detail-address">(만차 시 인근 공영주차장 이용)</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default LocationSection;
