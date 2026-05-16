import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../lib/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const CartPage = () => {
  const { items, removeItem, updateQuantity, total } = useCart();
  const navigate = useNavigate();

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <h1 className="text-4xl font-bold uppercase tracking-tighter mb-12">Ваша корзина</h1>

      {items.length === 0 ? (
        <div className="py-24 text-center bg-gray-50 border border-dashed border-gray-200">
          <div className="w-20 h-20 bg-white shadow-sm flex items-center justify-center mx-auto mb-6 rounded-full">
            <ShoppingBag className="text-gray-300" size={32} />
          </div>
          <p className="text-gray-500 uppercase tracking-widest font-medium mb-8">Корзина пуста</p>
          <Link to="/shop" className="px-8 py-4 bg-brand-black text-white font-bold uppercase tracking-widest hover:bg-brand-orange transition-all inline-block">
            Перейти к покупкам
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Items List */}
          <div className="lg:col-span-8 space-y-6">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div 
                  key={`${item.id}-${item.selectedSize}`}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex gap-6 p-6 bg-white border border-gray-100 shadow-sm group"
                >
                  <div className="w-24 h-32 bg-gray-100 shrink-0 overflow-hidden">
                    <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  
                  <div className="flex-grow flex flex-col justify-between">
                    <div className="flex justify-between items-start">
                      <div>
                        <h3 className="text-sm font-bold uppercase tracking-tight">{item.name}</h3>
                        <p className="text-[10px] text-gray-400 font-bold uppercase mt-1">Размер: {item.selectedSize}</p>
                      </div>
                      <button 
                        onClick={() => removeItem(item.id, item.selectedSize)}
                        className="text-gray-300 hover:text-red-500 transition-colors p-1"
                      >
                        <Trash2 size={18} />
                      </button>
                    </div>

                    <div className="flex justify-between items-end">
                      <div className="flex items-center border border-gray-100">
                        <button 
                          onClick={() => updateQuantity(item.id, item.selectedSize, Math.max(1, item.quantity - 1))}
                          className="p-2 hover:bg-gray-50"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="w-10 text-center text-sm font-bold">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.selectedSize, item.quantity + 1)}
                          className="p-2 hover:bg-gray-50"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="text-lg font-bold">{(item.price * item.quantity).toLocaleString()} ₽</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Checkout sidebar */}
          <div className="lg:col-span-4">
            <div className="bg-brand-black text-white p-8 sticky top-28 shadow-xl">
               <h2 className="text-lg font-bold uppercase tracking-tighter mb-8 border-b border-white/10 pb-4">Итого</h2>
               
               <div className="space-y-4 mb-8">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Товары ({items.length})</span>
                    <span>{total.toLocaleString()} ₽</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Доставка</span>
                    <span className="text-green-400 font-medium">Бесплатно</span>
                  </div>
                  <div className="h-px bg-white/10 my-4"></div>
                  <div className="flex justify-between text-xl font-bold">
                    <span>К оплате</span>
                    <span className="text-brand-orange">{total.toLocaleString()} ₽</span>
                  </div>
               </div>

               <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mb-8">
                  * Скидка на первый заказ применится на этапе оплаты
               </p>

               <button 
                onClick={() => navigate('/checkout')}
                className="w-full py-5 bg-brand-orange text-white font-bold uppercase tracking-widest hover:bg-white hover:text-brand-black transition-all flex items-center justify-center gap-2 group shadow-lg"
               >
                 Оформить заказ
                 <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
               </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;
