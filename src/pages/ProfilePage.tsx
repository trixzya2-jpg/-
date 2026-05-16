import React, { useState, useEffect } from 'react';
import { collection, query, where, getDocs, orderBy } from 'firebase/firestore';
import { db } from '../lib/firebase';
import { useAuth } from '../lib/AuthContext';
import { Order } from '../types';
import { User, Package, MapPin, Phone, History, Loader2 } from 'lucide-react';
import { motion } from 'motion/react';

const ProfilePage = () => {
  const { user, profile, loading } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  useEffect(() => {
    if (user) {
      fetchUserOrders();
    }
  }, [user]);

  const fetchUserOrders = async () => {
    try {
      const q = query(
        collection(db, 'orders'), 
        where('userId', '==', user?.uid),
        orderBy('createdAt', 'desc')
      );
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as unknown as Order));
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoadingOrders(false);
    }
  };

  if (loading) return <div className="py-24 text-center">Загрузка...</div>;
  if (!user) return <div className="py-24 text-center">Пожалуйста, войдите в систему</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <div className="flex flex-col md:flex-row gap-12">
        {/* Profile Info */}
        <aside className="w-full md:w-80 shrink-0">
          <div className="bg-white border border-gray-100 p-8 shadow-sm space-y-8 sticky top-28">
            <div className="flex flex-col items-center text-center">
              <div className="w-20 h-20 bg-brand-black text-white flex items-center justify-center rounded-full mb-4 text-2xl font-bold">
                {profile?.firstName[0]}{profile?.lastName[0]}
              </div>
              <h2 className="text-xl font-bold uppercase tracking-tighter">{profile?.firstName} {profile?.lastName}</h2>
              <p className="text-xs text-gray-400 font-bold uppercase tracking-widest mt-1">{profile?.role}</p>
            </div>

            <div className="h-px bg-gray-50"></div>

            <div className="space-y-4">
              <div className="flex items-center gap-3 text-sm">
                <User size={16} className="text-brand-orange" />
                <span className="text-gray-600">{profile?.email}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Phone size={16} className="text-brand-orange" />
                <span className="text-gray-600">{(profile as any)?.phone || 'Не указан'}</span>
              </div>
            </div>

            <button className="w-full py-3 border border-brand-black text-xs font-bold uppercase tracking-widest hover:bg-brand-black hover:text-white transition-all">
              Редактировать
            </button>
          </div>
        </aside>

        {/* Orders History */}
        <div className="flex-grow">
          <div className="flex items-center gap-4 mb-10">
            <h2 className="text-3xl font-bold uppercase tracking-tighter">История заказов</h2>
            <div className="h-px bg-gray-100 flex-grow"></div>
          </div>

          {loadingOrders ? (
            <div className="flex justify-center py-12">
              <Loader2 className="animate-spin text-brand-orange" size={32} />
            </div>
          ) : orders.length === 0 ? (
            <div className="py-16 text-center bg-gray-50 border border-dashed border-gray-200">
               <History className="mx-auto text-gray-200 mb-4" size={32} />
               <p className="text-gray-500 uppercase tracking-widest font-medium text-xs">У вас пока нет заказов</p>
            </div>
          ) : (
            <div className="space-y-6">
              {orders.map((order) => (
                <motion.div 
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white border border-gray-100 p-6 flex flex-col md:flex-row justify-between gap-6 hover:shadow-md transition-shadow"
                >
                  <div className="flex gap-4">
                    <div className="w-16 h-20 bg-gray-50 shrink-0 overflow-hidden border border-gray-100">
                      <img src={order.items[0].image} alt="order-item" className="w-full h-full object-cover" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold uppercase tracking-tight">Заказ #{order.id.slice(0, 8)}</h4>
                      <p className="text-[10px] text-gray-400 font-bold uppercase mb-2">
                        {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString() : 'N/A'}
                      </p>
                      <div className="flex gap-1">
                        {order.items.map((item, i) => (
                          <span key={i} className="text-[9px] bg-gray-100 px-1 py-0.5 rounded uppercase font-medium">
                            {item.quantity}x {item.name.slice(0, 10)}...
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-col items-start md:items-end justify-between">
                     <span className={`text-[10px] font-bold uppercase tracking-widest px-2 py-1 rounded-none border ${
                       order.status === 'delivered' ? 'bg-green-50 text-green-700 border-green-200' :
                       order.status === 'pending' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                       'bg-gray-50 text-gray-700 border-gray-200'
                     }`}>
                       {order.status}
                     </span>
                     <span className="text-lg font-bold mt-2">{order.total.toLocaleString()} ₽</span>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
