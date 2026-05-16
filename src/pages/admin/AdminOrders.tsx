import React, { useState, useEffect } from 'react';
import { collection, query, getDocs, orderBy, updateDoc, doc } from 'firebase/firestore';
import { db } from '../../lib/firebase';
import { Order } from '../../types';
import { useAuth } from '../../lib/AuthContext';
import { ShoppingBag, Loader2, Search, ExternalLink } from 'lucide-react';

const AdminOrders = () => {
  const { isAdmin } = useAuth();
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const q = query(collection(db, 'orders'), orderBy('createdAt', 'desc'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as unknown as Order));
      setOrders(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  const updateStatus = async (orderId: string, status: string) => {
    try {
      await updateDoc(doc(db, 'orders', orderId), { status });
      fetchOrders();
    } catch (error) {
      console.error(error);
    }
  };

  if (!isAdmin) return <div>Доступ запрещен</div>;

  return (
    <div className="p-8 md:p-12 max-w-7xl mx-auto">
      <header className="mb-12">
        <h1 className="text-3xl font-bold uppercase tracking-tighter">Управление заказами</h1>
        <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">Просмотр и изменение статусов заказов</p>
      </header>

      {loading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="animate-spin text-brand-orange" size={48} />
        </div>
      ) : orders.length === 0 ? (
        <div className="py-24 text-center bg-gray-50 border border-brand-black/5">
           <ShoppingBag className="mx-auto text-gray-200 mb-6" size={48} />
           <p className="text-gray-400 font-bold uppercase tracking-widest text-sm">Заказов пока нет</p>
        </div>
      ) : (
        <div className="bg-white border border-brand-black/5 shadow-sm overflow-hidden">
           <table className="w-full text-left text-sm">
              <thead className="text-[10px] uppercase tracking-widest text-gray-400 border-b border-gray-100 bg-gray-50/50">
                 <tr>
                    <th className="px-6 py-4 font-bold">ID / Дата</th>
                    <th className="px-6 py-4 font-bold">Клиент</th>
                    <th className="px-6 py-4 font-bold">Товары</th>
                    <th className="px-6 py-4 font-bold">Сумма</th>
                    <th className="px-6 py-4 font-bold">Статус</th>
                 </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {orders.map(order => (
                  <tr key={order.id} className="hover:bg-gray-50/30 transition-colors">
                    <td className="px-6 py-6 font-medium">
                      <div className="flex flex-col">
                        <span className="text-brand-black">#{order.id.slice(0, 8)}</span>
                        <span className="text-[10px] text-gray-400 uppercase tracking-widest">
                          {order.createdAt?.toDate ? order.createdAt.toDate().toLocaleDateString() : 'N/A'}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex flex-col">
                        <span className="font-bold uppercase tracking-tighter">{order.customerInfo.name}</span>
                        <span className="text-xs text-gray-500">{order.customerInfo.phone}</span>
                      </div>
                    </td>
                    <td className="px-6 py-6">
                      <div className="flex -space-x-2">
                        {order.items.map((item, idx) => (
                           <div key={idx} className="w-10 h-10 border-2 border-white overflow-hidden bg-gray-100">
                             <img src={item.image} alt={item.name} className="w-full h-full object-cover" title={`${item.name} (${item.size}) x${item.quantity}`} />
                           </div>
                        ))}
                      </div>
                    </td>
                    <td className="px-6 py-6 font-bold">{order.total.toLocaleString()} ₽</td>
                    <td className="px-6 py-6">
                      <select 
                        value={order.status}
                        onChange={(e) => updateStatus(order.id, e.target.value)}
                        className={`text-[10px] font-bold uppercase tracking-widest px-3 py-2 border select-none outline-none transition-colors ${
                          order.status === 'delivered' ? 'bg-green-50 text-green-700 border-green-200' :
                          order.status === 'pending' ? 'bg-orange-50 text-orange-700 border-orange-200' :
                          'bg-gray-50 text-gray-700 border-gray-200'
                        }`}
                      >
                        <option value="pending">Ожидание</option>
                        <option value="processing">В работе</option>
                        <option value="shipped">Отправлен</option>
                        <option value="delivered">Доставлен</option>
                        <option value="cancelled">Отменен</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
           </table>
        </div>
      )}
    </div>
  );
};

export default AdminOrders;
