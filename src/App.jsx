import React from 'react';
import './index.css';

const Header = () => {
  return (
    <header className="glass" style={{
      position: 'fixed',
      top: 0,
      width: '100%',
      zIndex: 1000,
      padding: '1rem 0'
    }}>
      <div className="container" style={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center'
      }}>
        <div className="logo" style={{
          fontSize: '1.5rem',
          fontWeight: 'bold',
          color: 'var(--primary)',
          letterSpacing: '-0.5px'
        }}>
          세종마케팅연구원
        </div>
        <nav>
          <ul style={{ display: 'flex', gap: '2rem' }}>
            <li><a href="#hero">홈</a></li>
            <li><a href="#about">연구원 소개</a></li>
            <li><a href="#services">주요 연구 분야</a></li>
            <li><a href="#contact">문의하기</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

const Footer = () => {
  return (
    <footer style={{
      backgroundColor: 'var(--primary)',
      color: 'white',
      padding: '4rem 0 2rem'
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
          gap: '2rem',
          marginBottom: '2rem'
        }}>
          <div>
            <h3>세종마케팅연구원</h3>
            <p style={{ marginTop: '1rem', opacity: 0.8 }}>
              데이터 기반의 혁신적인 마케팅 솔루션을 제공하는 최고의 연구 파트너입니다.
            </p>
          </div>
          <div>
            <h4>링크</h4>
            <ul style={{ marginTop: '1rem', opacity: 0.8 }}>
              <li>연구원 소개</li>
              <li>서비스 안내</li>
              <li>연구 실적</li>
            </ul>
          </div>
          <div>
            <h4>연락처</h4>
            <p style={{ marginTop: '1rem', opacity: 0.8 }}>
              이메일: info@sejong-marketing.re.kr<br />
              전화: 02-123-4567<br />
              주소: 서울특별시 세종구 마케팅길 123
            </p>
          </div>
        </div>
        <div style={{
          borderTop: '1px solid rgba(255,255,255,0.1)',
          paddingTop: '2rem',
          textAlign: 'center',
          fontSize: '0.9rem',
          opacity: 0.6
        }}>
          &copy; 2026 Sejong Marketing Research Institute. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

const Hero = () => {
  return (
    <section id="hero" className="section" style={{
      background: 'linear-gradient(135deg, #1A365D 0%, #2C5282 100%)',
      color: 'white',
      minHeight: '100vh',
      display: 'flex',
      alignItems: 'center',
      paddingTop: '80px'
    }}>
      <div className="container" style={{ textAlign: 'center' }}>
        <h1 className="animate-fade-in" style={{ fontSize: '4rem', color: 'white', marginBottom: '1.5rem' }}>
          미래를 읽는 마케팅의 정점
        </h1>
        <p className="animate-fade-in" style={{ fontSize: '1.5rem', opacity: 0.9, marginBottom: '2.5rem', animationDelay: '0.2s' }}>
          세종마케팅연구원은 데이터 분석과 통찰력을 통해 <br />브랜드의 새로운 가치를 창조합니다.
        </p>
        <div className="animate-fade-in" style={{ animationDelay: '0.4s' }}>
          <a href="#services" className="btn-primary" style={{
            display: 'inline-block',
            background: 'var(--accent)',
            color: 'var(--primary)',
            padding: '1rem 2.5rem',
            borderRadius: '50px',
            fontWeight: 'bold',
            fontSize: '1.1rem',
            boxShadow: '0 4px 15px rgba(212, 175, 55, 0.4)'
          }}>자세히 보기</a>
        </div>
      </div>
    </section>
  );
};

const About = () => {
  return (
    <section id="about" className="section">
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
          <div className="animate-fade-in">
            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>브랜드의 목소리를 찾다</h2>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', marginBottom: '1.5rem' }}>
              우리는 단순한 마케팅 대행사가 아닙니다. 시장의 흐름을 분석하고 브랜드의 본질적인 경쟁력을 강화하는 연구 기관입니다.
            </p>
            <p style={{ fontSize: '1.1rem', color: 'var(--text-light)', marginBottom: '2rem' }}>
              10년 이상의 전문 연구 인력과 독자적인 데이터 분석 모델을 바탕으로 성공적인 솔루션을 제안합니다.
            </p>
            <div style={{ display: 'flex', gap: '2rem' }}>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>500+</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>성공 프로젝트</div>
              </div>
              <div>
                <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--primary)' }}>50+</div>
                <div style={{ fontSize: '0.9rem', color: 'var(--text-light)' }}>전문 연구진</div>
              </div>
            </div>
          </div>
          <div className="animate-fade-in" style={{
            background: 'linear-gradient(rgba(0,0,0,0.1), rgba(0,0,0,0.1)), url("https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            height: '400px',
            borderRadius: '20px',
            boxShadow: 'var(--shadow-lg)'
          }}>
          </div>
        </div>
      </div>
    </section>
  );
};

const Services = () => {
  const serviceList = [
    { title: '시장 분석', desc: '빅데이터를 통한 시장 트렌드 및 소비자 행동 패턴 정밀 분석', icon: '📊' },
    { title: '브랜드 전략', desc: '브랜드 아이덴티티 수립 및 중장기 성장 전략 컨설팅', icon: '💡' },
    { title: '디지털 마케팅', desc: '채널별 최적화된 콘텐츠 전략 및 성과 측정 모델링', icon: '🚀' },
  ];

  return (
    <section id="services" className="section" style={{ backgroundColor: 'var(--bg-gray)' }}>
      <div className="container">
        <h2 style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3.5rem' }}>주요 연구 분야</h2>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
          gap: '2.5rem'
        }}>
          {serviceList.map((service, index) => (
            <div key={index} className="glass service-card" style={{
              padding: '3.5rem 2rem',
              borderRadius: '24px',
              backgroundColor: 'white',
              textAlign: 'center',
              border: '1px solid transparent'
            }}>
              <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{service.icon}</div>
              <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>{service.title}</h3>
              <p style={{ color: 'var(--text-light)', lineHeight: '1.7' }}>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const Contact = () => {
  return (
    <section id="contact" className="section">
      <div className="container" style={{ maxWidth: '800px', textAlign: 'center' }}>
        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>성공을 위한 첫 걸음</h2>
        <p style={{ color: 'var(--text-light)', marginBottom: '3rem' }}>
          귀하의 비즈니스 고민을 들려주세요. 전문 연구원이 24시간 이내에 연락드립니다.
        </p>
        <form style={{ display: 'grid', gap: '1rem', textAlign: 'left' }}>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
            <input type="text" placeholder="성함" style={{ padding: '1rem', borderRadius: '10px', border: '1px solid #ddd' }} />
            <input type="email" placeholder="이메일" style={{ padding: '1rem', borderRadius: '10px', border: '1px solid #ddd' }} />
          </div>
          <textarea placeholder="문의 내용" style={{ padding: '1rem', borderRadius: '10px', border: '1px solid #ddd', height: '150px' }}></textarea>
          <button style={{
            background: 'var(--primary)',
            color: 'white',
            padding: '1rem',
            borderRadius: '10px',
            fontWeight: 'bold',
            border: 'none',
            cursor: 'pointer'
          }}>문의 보내기</button>
        </form>
      </div>
    </section>
  );
};

function App() {
  return (
    <div className="App">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
