import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../lib/CartContext';
import { useAuth } from '../lib/AuthContext';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { motion } from 'motion/react';
import { Loader2, CheckCircle2, ChevronLeft } from 'lucide-react';

const CheckoutPage = () => {
  const { items, total, clearCart } = useCart();
  const { user, profile } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState(false);
  
  const [formData, setFormData] = useState({
    name: profile ? `${profile.firstName} ${profile.lastName}` : '',
    phone: '',
    address: '',
    promo: ''
  });

  const finalTotal = formData.promo.toUpperCase() === 'CLASSICA10' ? total * 0.9 : total;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!items.length) return;
    
    setLoading(true);
    try {
      await addDoc(collection(db, 'orders'), {
        userId: user?.uid || 'guest',
        items: items.map(item => ({
          productId: item.id,
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          size: item.selectedSize,
          image: item.images[0]
        })),
        total: finalTotal,
        status: 'pending',
        customerInfo: {
          name: formData.name,
          phone: formData.phone,
          address: formData.address
        },
        createdAt: serverTimestamp()
      });
      
      setCompleted(true);
      clearCart();
    } catch (error) {
      handleFirestoreError(error, OperationType.CREATE, 'orders');
    } finally {
      setLoading(false);
    }
  };

  if (completed) {
    return (
      <div className="max-w-xl mx-auto px-4 py-24 text-center">
        <motion.div 
          initial={{ scale: 0.5, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white p-12 shadow-2xl space-y-8"
        >
          <div className="w-20 h-20 bg-green-100 text-green-500 flex items-center justify-center mx-auto rounded-full">
            <CheckCircle2 size={40} />
          </div>
          <h1 className="text-3xl font-bold uppercase tracking-tighter">Заказ принят!</h1>
          <p className="text-gray-500 leading-relaxed font-medium">
            Спасибо за ваш заказ! Наш менеджер свяжется с вами в ближайшее время для подтверждения.
          </p>
          <button 
            onClick={() => navigate('/')}
            className="w-full py-4 bg-brand-black text-white font-bold uppercase tracking-widest hover:bg-brand-orange transition-all"
          >
            Вернуться на главную
          </button>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <button 
        onClick={() => navigate('/cart')}
        className="flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-400 hover:text-brand-black mb-12 group"
      >
        <ChevronLeft size={16} className="group-hover:-translate-x-1 transition-transform" /> Назад в корзину
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        <div className="lg:col-span-12">
          <h1 className="text-4xl font-bold uppercase tracking-tighter mb-12">Оформление заказа</h1>
        </div>

        {/* Form */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit} className="space-y-8">
            <div className="space-y-6 bg-white p-8 border border-gray-100 shadow-sm">
              <h2 className="text-lg font-bold uppercase tracking-tighter mb-6 border-b border-gray-50 pb-4">Контрактные данные</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">ФИО</label>
                  <input 
                    required
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    placeholder="Иван Иванов"
                    className="w-full px-4 py-3 border border-gray-100 focus:border-brand-black outline-none transition-colors text-sm bg-gray-50/30"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Телефон</label>
                  <input 
                    required
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                    placeholder="+7 999 000 00 00"
                    className="w-full px-4 py-3 border border-gray-100 focus:border-brand-black outline-none transition-colors text-sm bg-gray-50/30"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Адрес доставки</label>
                <textarea 
                  required
                  value={formData.address}
                  onChange={e => setFormData({...formData, address: e.target.value})}
                  placeholder="Город, улица, дом, квартира"
                  rows={3}
                  className="w-full px-4 py-3 border border-gray-100 focus:border-brand-black outline-none transition-colors text-sm bg-gray-50/30 resize-none"
                ></textarea>
              </div>
            </div>

            <div className="space-y-6 bg-white p-8 border border-gray-100 shadow-sm">
               <h2 className="text-lg font-bold uppercase tracking-tighter mb-6 border-b border-gray-50 pb-4">Промокод</h2>
               <div className="flex gap-4">
                  <input 
                    value={formData.promo}
                    onChange={e => setFormData({...formData, promo: e.target.value})}
                    placeholder="Введите код"
                    className="w-full px-4 py-3 border border-gray-100 focus:border-brand-black outline-none transition-colors text-sm uppercase"
                  />
                  {formData.promo.toUpperCase() === 'CLASSICA10' && (
                    <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest flex items-center shrink-0">
                      Скидка 10% применена!
                    </span>
                  )}
               </div>
            </div>

            <button 
              disabled={loading || !items.length}
              className="w-full py-5 bg-brand-black text-white font-bold uppercase tracking-widest hover:bg-brand-orange transition-all flex items-center justify-center gap-3 disabled:opacity-50 shadow-xl"
            >
              {loading && <Loader2 className="animate-spin" size={20} />}
              Подтвердить заказ на {finalTotal.toLocaleString()} ₽
            </button>
          </form>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-5">
           <div className="bg-gray-50 p-8 space-y-6">
              <h2 className="text-sm font-bold uppercase tracking-widest border-b border-gray-200 pb-4">Ваш заказ</h2>
              <div className="max-h-96 overflow-y-auto space-y-4 pr-2">
                 {items.map(item => (
                   <div key={`${item.id}-${item.selectedSize}`} className="flex gap-4">
                      <div className="w-12 h-16 bg-white shrink-0">
                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-grow">
                        <h4 className="text-[11px] font-bold uppercase tracking-tight">{item.name}</h4>
                        <p className="text-[9px] text-gray-400 font-bold uppercase">Размер: {item.selectedSize} | Кол-во: {item.quantity}</p>
                        <p className="text-xs font-bold mt-1">{(item.price * item.quantity).toLocaleString()} ₽</p>
                      </div>
                   </div>
                 ))}
              </div>
              
              <div className="pt-6 border-t border-gray-200 space-y-2">
                 <div className="flex justify-between text-xs text-gray-500 font-medium uppercase tracking-widest">
                    <span>Сумма</span>
                    <span>{total.toLocaleString()} ₽</span>
                 </div>
                 {formData.promo.toUpperCase() === 'CLASSICA10' && (
                   <div className="flex justify-between text-xs text-green-500 font-bold uppercase tracking-widest">
                      <span>Скидка 10%</span>
                      <span>-{(total * 0.1).toLocaleString()} ₽</span>
                   </div>
                 )}
                 <div className="flex justify-between text-xl font-bold pt-4">
                    <span className="uppercase tracking-tighter">Итого</span>
                    <span className="text-brand-orange">{finalTotal.toLocaleString()} ₽</span>
                 </div>
              </div>
           </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
