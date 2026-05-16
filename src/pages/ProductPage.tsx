import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { doc, getDoc } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { Product } from '../types';
import { useCart } from '../lib/CartContext';
import { motion } from 'motion/react';
import { ShoppingBag, ChevronLeft, ShieldCheck, Truck, RotateCcw } from 'lucide-react';

const ProductPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [activeImage, setActiveImage] = useState(0);
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!id) return;
      const docRef = doc(db, 'products', id);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        setProduct({ id: docSnap.id, ...docSnap.data() } as Product);
      }
      setLoading(false);
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    if (!product || !selectedSize) return;
    addItem(product, selectedSize);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <div className="py-24 text-center">Загрузка...</div>;
  if (!product) return <div className="py-24 text-center">Товар не найден</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/shop" className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-brand-black mb-12 group">
        <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Назад в магазин
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Images */}
        <div className="space-y-6">
          <div className="aspect-[3/4] bg-gray-100 overflow-hidden">
            <motion.img 
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              src={product.images[activeImage]} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {product.images.map((img, i) => (
              <button 
                key={i} 
                onClick={() => setActiveImage(i)}
                className={`aspect-[3/4] border-2 transition-all overflow-hidden ${activeImage === i ? 'border-brand-orange' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={img} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-col">
          <p className="text-[10px] uppercase tracking-[0.3em] font-bold text-brand-orange mb-2">{product.brand}</p>
          <h1 className="text-4xl font-bold uppercase tracking-tighter mb-4">{product.name}</h1>
          <p className="text-2xl font-bold mb-8">{product.price.toLocaleString()} ₽</p>

          <div className="h-px bg-gray-100 w-full mb-8"></div>

          <p className="text-gray-500 leading-relaxed mb-10 text-sm">{product.description}</p>

          <div className="space-y-8 mb-10">
            <div>
              <h3 className="text-[10px] uppercase tracking-widest font-bold text-brand-black mb-4">Выберите размер</h3>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button 
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`min-w-[50px] py-3 px-4 border text-sm font-medium transition-all ${selectedSize === size ? 'bg-brand-black text-white border-brand-black shadow-lg translate-y-[-2px]' : 'border-gray-200 text-gray-500 hover:border-brand-black'}`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            <button 
              disabled={!selectedSize || added}
              onClick={handleAddToCart}
              className={`w-full py-5 font-bold uppercase tracking-widest flex items-center justify-center gap-3 transition-all ${added ? 'bg-green-500 text-white' : 'bg-brand-black text-white hover:bg-brand-orange disabled:opacity-50'}`}
            >
              <ShoppingBag size={20} />
              {added ? 'Добавлено!' : 'В корзину'}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-10 border-t border-gray-100">
             <div className="flex flex-col items-center text-center gap-3">
                <Truck className="text-brand-orange" size={24} />
                <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">Быстрая доставка</span>
             </div>
             <div className="flex flex-col items-center text-center gap-3">
                <RotateCcw className="text-brand-orange" size={24} />
                <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">14 днейврат</span>
             </div>
             <div className="flex flex-col items-center text-center gap-3">
                <ShieldCheck className="text-brand-orange" size={24} />
                <span className="text-[10px] font-bold uppercase tracking-widest leading-tight">100% Оригинал</span>
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;
