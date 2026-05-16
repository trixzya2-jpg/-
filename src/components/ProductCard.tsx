import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Eye } from 'lucide-react';
import { motion } from 'motion/react';
import { Product } from '../types';
import { useCart } from '../lib/CartContext';

interface ProductCardProps {
  product: Product;
}

const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addItem } = useCart();

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    // Use first size as default for quick add or just navigate to product page
    // Actually, it's better to navigate since clothes need size selection
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <Link to={`/product/${product.id}`} className="block overflow-hidden relative">
        <div className="aspect-[3/4] overflow-hidden bg-gray-100">
          <img 
            src={product.images[0]} 
            alt={product.name} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
            referrerPolicy="no-referrer"
          />
        </div>
        
        {/* Overlay Actions */}
        <div className="absolute inset-0 bg-brand-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
           <div className="bg-white p-3 rounded-none shadow-xl hover:bg-brand-orange hover:text-white transition-colors">
              <Eye size={20} />
           </div>
        </div>

        {/* Promo tag if needed */}
        {product.brand === 'New Arrival' && (
          <span className="absolute top-4 left-4 bg-brand-black text-white px-2 py-1 text-[10px] uppercase tracking-widest font-bold">
            Новинка
          </span>
        )}
      </Link>

      <div className="mt-4 flex flex-col gap-1">
        <div className="flex justify-between items-start">
          <h3 className="text-sm font-bold uppercase tracking-tight line-clamp-1">{product.name}</h3>
          <span className="text-sm font-bold">{product.price.toLocaleString('ru-RU')} ₽</span>
        </div>
        <p className="text-[11px] text-gray-500 uppercase tracking-widest font-medium">{product.brand}</p>
        
        <div className="mt-2 flex gap-1">
          {product.sizes.map(size => (
            <span key={size} className="text-[9px] border border-gray-200 px-1 py-0.5 rounded uppercase">
              {size}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;
