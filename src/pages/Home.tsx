import React, { useEffect, useState, type FC } from 'react';
import { Link } from 'react-router-dom';
import { useProductStore } from '../store/useProductStore';
import Header from '../components/Header';
import CartDrawer from '../components/CartDrawer';

const catDisplayNames: Record<string, string> = {
  'beauty': 'КОСМЕТИКА',
  'fragrances': 'ПАРФЮМЕРИЯ',
  'furniture': 'МЕБЕЛЬ',
  'groceries': 'ПРОДУКТЫ',
  'laptops': 'НОУТБУКИ',
  'smartphones': 'СМАРТФОНЫ',
  'skincare': 'УХОД ЗА КОЖЕЙ',
  'home-decoration': 'ДЕКОР ДОМА',
  'tops': 'ОДЕЖДА',
  'womens-dresses': 'ЖЕНСКИЕ ПЛАТЬЯ',
  'womens-shoes': 'ЖЕНСКАЯ ОБУВЬ',
  'mens-shirts': 'МУЖСКИЕ РУБАШКИ',
  'mens-shoes': 'МУЖСКАЯ ОБУВЬ',
  'mens-watches': 'ЧАСЫ',
  'womens-watches': 'ЧАСЫ',
  'womens-bags': 'СУМКИ',
  'womens-jewellery': 'ЮВЕЛИРНЫЕ ИЗДЕЛИЯ',
  'sunglasses': 'ОЧКИ',
  'automotive': 'АВТОТОВАРЫ',
  'motorcycle': 'МОТОТОВАРЫ',
  'lighting': 'ОСВЕЩЕНИЕ',
  'kitchen-accessories': 'КУХОННЫЕ АКСЕССУАРЫ',
  'mobile-accessories': 'АКСЕССУАРЫ ДЛЯ МОБИЛЬНЫХ'
};

const Home: FC = () => {
  const { 
    products, 
    loading, 
    error, 
    sortBy, 
    selectedCategory, 
    currentPage,       
    totalProducts,     
    fetchProducts, 
    setSorting, 
    setCategory,
    setCurrentPage     
  } = useProductStore();

  const [cols, setCols] = useState<3 | 4>(4);

  useEffect(() => {
    fetchProducts();
  }, [currentPage, sortBy, selectedCategory]); 

  const categories = [
    { id: 'all', name: 'ВСЕ ТОВАРЫ' },
    { id: 'beauty', name: 'КОСМЕТИКА' },
    { id: 'fragrances', name: 'ПАРФЮМЕРИЯ' },
    { id: 'furniture', name: 'МЕБЕЛЬ' },
    { id: 'groceries', name: 'ПРОДУКТЫ' },
    { id: 'laptops', name: 'НОУТБУКИ' }
  ];

  const safeProducts = Array.isArray(products) ? products : [];

  const filtered = safeProducts.filter(product => {
    if (!product || !product.category) return false;
    if (selectedCategory === 'all') return true;
    return product.category.toLowerCase() === selectedCategory.toLowerCase();
  });

 const pageCount = Math.ceil((totalProducts || 0) / 12);

  const handlePageChange = (page: number) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="light-premium-theme">
      <Header />
      <CartDrawer />

      <main className="container">
        <nav className="figma-categories">
          {categories.map(cat => (
            <button
              key={cat.id}
              className={`cat-btn ${selectedCategory === cat.id ? 'active' : ''}`}
              onClick={() => {
                setCategory(cat.id);
                setCurrentPage(1); 
              }}
            >
              {cat.name}
            </button>
          ))}
        </nav>

        <div className="controls-row">
          <div className="control-group">
            <span className="lbl">СОРТИРОВКА:</span>
            <select value={sortBy} onChange={(e) => { setSorting(e.target.value); setCurrentPage(1); }}>
              <option value="">ПО УМОЛЧАНИЮ</option>
              <option value="title">ПО НАЗВАНИЮ</option>
              <option value="price-low">ЦЕНА: МЕНЬШЕ → БОЛЬШЕ</option>
              <option value="price-high">ЦЕНА: БОЛЬШЕ → МЕНЬШЕ</option>
              <option value="stock-high">ПО КОЛИЧЕСТВУ</option>
            </select>
          </div>

          <div className="right-controls">
            <span className="items-indicator" translate="no">
              {filtered.length} ТОВАРОВ
            </span>
            <div className="grid-switcher">
              <button className={cols === 4 ? 'active' : ''} onClick={() => setCols(4)}>4 Колонки</button>
              <button className={cols === 3 ? 'active' : ''} onClick={() => setCols(3)}>3 Колонки</button>
            </div>
          </div>
        </div>

        {loading && (
          <div className="premium-loader">Загрузка каталога...</div>
        )}

        {error && !loading && (
          <div className="error-card">
            <p className="error-message">{error}</p>
            <button className="retry-btn" onClick={fetchProducts}>
              Повторить попытку
            </button>
          </div>
        )}

        {!loading && !error && filtered.length > 0 && (
          <>
            <div className={`products-premium-grid cols-${cols}`}>
              {filtered.map(product => {
                if (!product) return null;
                
                const price = product.price || 0;
                const discount = product.discountPercentage || 0;
                const discPrice = (price * (1 - discount / 100)).toFixed(0);

                return (
                  <Link to={`/product/${product.id}`} key={product.id} className="premium-card">
                    <div className="img-holder">
                      <img
                        src={product.thumbnail || (product.images && product.images[0]) || 'https://via.placeholder.com/300'}
                        alt={product.title || 'Товар'}
                        onError={(e) => {
                          e.currentTarget.src = `https://picsum.photos/seed/${product.id}/300/300`; 
                        }}
                      />
                    </div>
                    <div className="meta">
                      <span className="card-cat" translate="no">
                        {(product.category && catDisplayNames[product.category]) || (product.category ? product.category.toUpperCase() : 'ТОВАР')}
                      </span>
                      <h3>{product.title || 'Без названия'}</h3>
                      <p className="card-description">{product.description || ''}</p>
                      
                      <div className="card-footer" translate="no">
                        <div className="price-line">
                          <span className="new">${discPrice}</span>
                          <span className="old">${price}</span>
                          <span className="badge">-{Math.round(discount)}%</span>
                        </div>
                        <span className="card-stock">В наличии: {product.stock || 0} шт.</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>

            {pageCount > 1 && (
              <div className="premium-pagination-container">
                <button 
                  disabled={currentPage === 1} 
                  onClick={() => handlePageChange(currentPage - 1)}
                  className="pagination-arrow-btn"
                >
                  &lt; Назад
                </button>
                
                <div className="pagination-pages-list">
                  {Array.from({ length: pageCount }, (_, i) => i + 1).map(page => (
                    <button
                      key={page}
                      className={`pagination-page-btn ${currentPage === page ? 'active' : ''}`}
                      onClick={() => handlePageChange(page)}
                    >
                      {page}
                    </button>
                  ))}
                </div>

                <button 
                  disabled={currentPage === pageCount} 
                  onClick={() => handlePageChange(currentPage + 1)}
                  className="pagination-arrow-btn"
                >
                  Вперед &gt;
                </button>
              </div>
            )}
          </>
        )}

        {!loading && !error && filtered.length === 0 && (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#767676' }}>
            <h3>Товары в этой категории на текущей странице не найдены</h3>
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;