import React, { useEffect, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { useProductStore } from '../store/useProductStore';
import Header from '../components/Header';
import CartDrawer from '../components/CartDrawer';

const Home: React.FC = () => {
  const { products, loading, error, sortBy, selectedCategory, fetchProducts, setSorting, setCategory } = useProductStore();
  const [searchParams, setSearchParams] = useSearchParams();
  const [cols, setCols] = useState<3 | 4>(4);

  const currentLimit = Number(searchParams.get('limit')) || 12;

  useEffect(() => {
    fetchProducts();
  }, []);

  const changeLimit = (limit: number | string) => {
    setSearchParams({ limit: String(limit) });
  };

  const catMap: Record<string, string> = {
    'all': 'ВСЕ ТОВАРЫ',
    'smartphones': 'ЭЛЕКТРОНИКА',
    'laptops': 'LAPTOPS',
    'mens-shirts': 'ОДЕЖДА',
    'mobile-accessories': 'АКСЕССУАРЫ'
  };

  const categories = ['all', 'smartphones', 'laptops', 'mens-shirts', 'mobile-accessories'];

  let filtered = [...products];
  if (selectedCategory !== 'all') {
    filtered = filtered.filter(p => p.category === selectedCategory);
  }

  if (sortBy === 'price-low') filtered.sort((a, b) => a.price - b.price);
  else if (sortBy === 'price-high') filtered.sort((a, b) => b.price - a.price);
  else if (sortBy === 'title') filtered.sort((a, b) => a.title.localeCompare(b.title));
  else if (sortBy === 'discount') filtered.sort((a, b) => b.discountPercentage - a.discountPercentage);

  const displayed = filtered.slice(0, currentLimit === 100 ? filtered.length : currentLimit);

  return (
    <div className="light-premium-theme">
      <Header />
      <CartDrawer />

      <main className="container">
        <nav className="figma-categories">
          {categories.map(cat => (
            <button
              key={cat}
              className={`cat-btn ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => setCategory(cat)}
            >
              {catMap[cat] || cat.toUpperCase()}
            </button>
          ))}
        </nav>

        <div className="controls-row">
          <div className="control-group">
            <span className="lbl">СОРТИРОВКА:</span>
            <select value={sortBy} onChange={(e) => setSorting(e.target.value)}>
              <option value="">ПО УМОЛЧАНИЮ</option>
              <option value="price-low">ЦЕНА: МЕНЬШЕ → БОЛЬШЕ</option>
              <option value="price-high">ЦЕНА: БОЛЬШЕ → МЕНЬШЕ</option>
              <option value="discount">ПО РАЗМЕРУ СКИДКИ</option>
              <option value="title">ПО АЛФАВИТУ</option>
            </select>
          </div>

          <div className="control-group">
            <span className="lbl">ПОКАЗАТЬ:</span>
            <div className="limit-buttons">
              {[12, 30, 45, 100].map(val => (
                <button
                  key={val}
                  className={currentLimit === val ? 'active' : ''}
                  onClick={() => changeLimit(val)}
                >
                  {val === 100 ? 'ВСЕ' : val}
                </button>
              ))}
            </div>
          </div>

          <div className="right-controls">
            <span className="items-indicator">{displayed.length} ТОВАРОВ</span>
            <div className="grid-switcher">
              <button className={cols === 4 ? 'active' : ''} onClick={() => setCols(4)}>4 Колонки</button>
              <button className={cols === 3 ? 'active' : ''} onClick={() => setCols(3)}>3 Колонки</button>
            </div>
          </div>
        </div>

        {loading && products.length === 0 && (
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

        {!loading && !error && products.length > 0 && (
          <div className={`products-premium-grid cols-${cols}`}>
            {displayed.map(product => {
              const discPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(0);
              return (
                <Link to={`/product/${product.id}`} key={product.id} className="premium-card">
                  <div className="img-holder">
                    <img
                      src={product.thumbnail || (product.images && product.images[0]) || 'https://via.placeholder.com/300'}
                      alt={product.title}
                      onError={(e) => {
                        if (product.thumbnail && !e.currentTarget.src.includes('cdn.dummyjson.com')) {
                          e.currentTarget.src = product.thumbnail.replace('cdn.dummyjson.com', 'cdn.dummyjson.com');
                          // Если у тебя в базе ссылки старого формата вроде cdn.dummyjson.com, можно заменить на другую рабочую заглушку:
                        } else {
                          e.currentTarget.src = `https://picsum.photos/seed/${product.id}/300/300`; 
                        }
                      }}
                    />
                  </div>
                  <div className="meta">
                    <span className="card-cat">{catMap[product.category] || product.category.toUpperCase()}</span>
                    <h3>{product.title}</h3>
                    <div className="price-line">
                      <span className="new">${discPrice}</span>
                      <span className="old">${product.price}</span>
                      <span className="badge">-{Math.round(product.discountPercentage)}%</span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Home;