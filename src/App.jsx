import React from 'react';
import Header from './components/Header/Header';
import HeroSection from './components/HeroSection/HeroSection';
import GallerySection from './components/GallerySection/GallerySection';
import ReservationForm from './components/ReservationForm/ReservationForm';
import QnaSection from './components/QnaSection/QnaSection';
import LocationSection from './components/LocationSection/LocationSection';
import Footer from './components/Footer/Footer';
import FloatingContactBar from './components/FloatingContactBar/FloatingContactBar';
import './App.css';

function App() {
  return (
    <div className="app">
      <Header />
      <main>
        {/* 사이트의 주요 섹션들을 순서대로 배치합니다. */}
        <HeroSection />
        <GallerySection />
        <ReservationForm />
        <QnaSection />
        <LocationSection />
      </main>
      <Footer />
      {/* 모바일 화면 하단에 고정될 전화연결 바 */}
      <FloatingContactBar />
    </div>
  );
}

export default App;
