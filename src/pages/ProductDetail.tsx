import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination } from 'swiper/modules';
import { useProductStore } from '../store/useProductStore';
import Header from '../components/Header';
import CartDrawer from '../components/CartDrawer';

import 'swiper/swiper-bundle.css';

const ProductDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { currentProduct, loading, fetchProductById, addToCart } = useProductStore();
  
  const [qty, setQty] = useState(1);
  const [isAdded, setIsAdded] = useState(false);

  useEffect(() => {
    if (id) fetchProductById(id);
  }, [id]);

  if (loading) return <div className="premium-loader">Загрузка информации о товаре...</div>;
  if (!currentProduct) return <div className="premium-loader">Товар не найден.</div>;

  const originalPrice = currentProduct.price;
  const discountPrice = Math.round(originalPrice * (1 - currentProduct.discountPercentage / 100));
  const moneySaved = Math.round((originalPrice - discountPrice) * qty);

  let stockColor = '#24b26b'; 
  if (currentProduct.stock < 10) stockColor = '#ff5a36';
  else if (currentProduct.stock < 30) stockColor = '#ffb800';

  const handleAddToCart = () => {
    addToCart(currentProduct, qty);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 2000);
  };

  return (
    <div className="light-premium-theme">
      <Header />
      <CartDrawer />

      <main className="container detail-view-layout">
        <div className="gallery-section">
          <Link to="/" className="back-link">← НАЗАД В КАТАЛОГ</Link>
          <div className="view-display" style={{ width: '100%', maxWidth: '500px', margin: '0 auto' }}>
            {currentProduct.images && currentProduct.images.length > 0 ? (
              <Swiper
                modules={[Navigation, Pagination]}
                spaceBetween={10}
                slidesPerView={1}
                navigation
                pagination={{ clickable: true }}
                loop={currentProduct.images.length > 1}
                style={{ width: '100%', height: 'auto' }}
              >
                {currentProduct.images.map((img, idx) => (
                  <SwiperSlide key={idx}>
                    <img 
                      src={img} 
                      alt={`${currentProduct.title} - ${idx + 1}`} 
                      style={{ width: '100%', height: '100%', objectFit: 'contain' }}
                    />
                  </SwiperSlide>
                ))}
              </Swiper>
            ) : (
              <img src={currentProduct.thumbnail} alt={currentProduct.title} />
            )}
          </div>
        </div>

        <div className="specs-section">
          <span className="category-tag">{currentProduct.category.toUpperCase()}</span>
          <h1>{currentProduct.title}</h1>
          <p className="main-desc">{currentProduct.description}</p>

          <div className="price-box-premium">
            <div className="price-row-main">
              <span className="big-price">${discountPrice}</span>
              <span className="old-strike">${originalPrice}</span>
              <span className="disc-tag">-{Math.round(currentProduct.discountPercentage)}% СКИДКА</span>
            </div>

            <div className="stock-status-line">
              <span className="dot" style={{ backgroundColor: stockColor }}></span>
              <span className="txt">В НАЛИЧИИ — <strong>{currentProduct.stock} ШТ.</strong></span>
            </div>
          </div>

          <div className="interactive-actions">
            <div className="qty-selector">
              <button onClick={() => setQty(Math.max(1, qty - 1))}>-</button>
              <input type="text" value={qty} readOnly />
              <button onClick={() => setQty(qty + 1)}>+</button>
            </div>

            <button 
              className={`add-to-cart-btn ${isAdded ? 'success' : ''}`}
              onClick={handleAddToCart}
            >
              {isAdded ? '✓ ДОБАВЛЕНО' : 'ДОБАВИТЬ В КОРЗИНУ'}
            </button>
          </div>

          <div className="savings-alert">
            Вы экономите <span className="highlight">${moneySaved}</span> при этом заказе
          </div>

          <div className="luxury-table">
            <div className="row"><span className="L">Категория</span><span className="R">{currentProduct.category}</span></div>
            <div className="row"><span className="L">Доступность</span><span className="R">{currentProduct.stock} шт. на складе</span></div>
            <div className="row"><span className="L">Доставка</span><span className="R">{currentProduct.shippingInformation || 'БЕСПЛАТНО от $50'}</span></div>
            <div className="row"><span className="L">Гарантия</span><span className="R">{currentProduct.warrantyInformation || '12 месяцев'}</span></div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ProductDetail;