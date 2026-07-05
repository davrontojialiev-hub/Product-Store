import React from 'react';
import { useProductStore } from '../store/useProductStore';

const CartDrawer: React.FC = () => {
  const { cart, isCartOpen, toggleCart, updateCartQuantity, removeFromCart } = useProductStore();

  if (!isCartOpen) return null;

  const total = cart.reduce((sum, item) => {
    const price = Math.round(item.product.price * (1 - item.product.discountPercentage / 100));
    return sum + price * item.quantity;
  }, 0);

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="cart-overlay">
      <div className="cart-backdrop" onClick={toggleCart} />
      <div className="cart-drawer-body light-version">
        <div className="cart-header">
          <h2>ВЫБРАННЫЕ ТОВАРЫ <span>({totalItems})</span></h2>
          <button className="close-btn" onClick={toggleCart}>✕</button>
        </div>

        <div className="cart-items-list">
          {cart.length === 0 ? (
            <div className="empty-cart-msg">Ваша корзина пуста</div>
          ) : (
            cart.map(item => {
              const currentPrice = Math.round(item.product.price * (1 - item.product.discountPercentage / 100));
              return (
                <div key={item.product.id} className="cart-item-card-light">
                  <img src={item.product.thumbnail} alt={item.product.title} />
                  <div className="item-meta">
                    <h4>{item.product.title}</h4>
                    <span className="sub">{item.product.category.toUpperCase()}</span>
                    
                    <div className="qty-row">
                      <div className="mini-qty">
                        <button onClick={() => updateCartQuantity(item.product.id, -1)}>-</button>
                        <span>{item.quantity}</span>
                        <button onClick={() => updateCartQuantity(item.product.id, 1)}>+</button>
                      </div>
                      <span className="item-price">${currentPrice * item.quantity}</span>
                      <button className="del-btn" onClick={() => removeFromCart(item.product.id)}>✕</button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="cart-footer">
          <div className="total-row">
            <span className="lbl">ИТОГО</span>
            <span className="val">${total}</span>
          </div>
          <button className="checkout-btn" onClick={() => alert('Переход к оплате...')}>
            ОФОРМИТЬ ЗАКАЗ →
          </button>
          <button className="continue-btn" onClick={toggleCart}>ПРОДОЛЖИТЬ ПОКУПКИ</button>
        </div>
      </div>
    </div>
  );
};

export default CartDrawer;