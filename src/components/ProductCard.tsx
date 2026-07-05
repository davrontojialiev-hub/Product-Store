import React from 'react';
import { Link } from 'react-router-dom';

interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  stock: number;
  thumbnail: string;
  images: string[];
  category: string;
}

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const discountedPrice = (product.price * (1 - product.discountPercentage / 100)).toFixed(0);

  return (
    <Link to={`/product/${product.id}`} className="premium-product-card">
      <div className="card-img-wrapper">
        <img src={product.thumbnail} alt={product.title} />
      </div>
      <div className="card-info">
        <span className="card-category-label">{product.category.toUpperCase()}</span>
        <h3>{product.title}</h3>
        <p className="description">{product.description}</p>
        
        <div className="price-block">
          <span className="current-price">${discountedPrice}</span>
          <span className="old-price">${product.price}</span>
          <span className="discount">-{Math.round(product.discountPercentage)}%</span>
        </div>
        
        <p className="stock-info">В наличии: <strong>{product.stock}</strong> шт.</p>
      </div>
    </Link>
  );
};

export default ProductCard;