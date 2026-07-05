import React, { useState } from 'react';
import { useProductStore } from '../store/useProductStore';
import { useNavigate } from 'react-router-dom';

const Header: React.FC = () => {
  const { cart, toggleCart } = useProductStore();
  const navigate = useNavigate();
  
  const [activeModal, setActiveModal] = useState<'about' | 'contacts' | null>(null);
  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <header className="premium-header">
        <div className="header-container">
          <div className="logo" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>
            TECH<span>STORE</span>
          </div>

          <nav className="header-nav">
            <span className="nav-link" onClick={() => navigate('/')} style={{ cursor: 'pointer' }}>Каталог</span>
            <span className="nav-link" onClick={() => setActiveModal('about')} style={{ cursor: 'pointer' }}>О нас</span>
            <span className="nav-link" onClick={() => setActiveModal('contacts')} style={{ cursor: 'pointer' }}>Контакты</span>
          </nav>

          <button className="cart-trigger-btn" onClick={toggleCart}>
            <span className="cart-icon">🛒</span>
            <span className="cart-text">Корзина</span>
            {totalItems > 0 && <span className="cart-badge-count">{totalItems}</span>}
          </button>
        </div>
      </header>

      {activeModal === 'about' && (
        <div className="info-modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="info-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={() => setActiveModal(null)}>✕</button>
            <h2>О магазине TECHSTORE</h2>
            <p>
              Добро пожаловать в <strong>TECHSTORE</strong> — современную экосистему оригинальной электроники, премиальных ноутбуков и стильных аксессуаров. Мы создали этот проект для тех, кто ценит идеальный баланс между передовыми технологиями и высоким уровнем сервиса. Наша цель — предоставлять доступ к лучшим мировым новинкам с максимальной скоростью и честными условиями.
            </p>
            <p>
              Мы напрямую работаем с проверенными поставщиками, благодаря чему гарантируем 100% оригинальность каждого смартфона, ноутбука или наушников на нашем складе. В TECHSTORE мы убрали всё лишнее, сосредоточившись на быстрой логистике, удобной системе скидок и прозрачной обратной связи с нашими клиентами.
            </p>
          </div>
        </div>
      )}

      {activeModal === 'contacts' && (
        <div className="info-modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="info-modal-content" onClick={(e) => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={() => setActiveModal(null)}>✕</button>
            <h2>Связаться с нами</h2>
            <p>Есть вопросы по поводу заказа или сотрудничества? Мы всегда на связи в удобном для вас формате:</p>
            
            <div className="modal-contacts-list">
              <div className="modal-contact-item">
                <span className="icon">📱</span>
                <div>
                  <span className="lbl">Телефон</span>
                  <a href="tel:+998977443656">+998 (97) 744-36-56</a>
                </div>
              </div>
              
              <div className="modal-contact-item">
                <span className="icon">✈️</span>
                <div>
                  <span className="lbl">Telegram</span>
                  <a href="https://t.me/Davrik__15" target="_blank" rel="noreferrer">@Davrik__15</a>
                </div>
              </div>

              <div className="modal-contact-item">
                <span className="icon">📸</span>
                <div>
                  <span className="lbl">Instagram</span>
                  <a href="https://instagram.com/davrik.t" target="_blank" rel="noreferrer">@davrik.t</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Header;