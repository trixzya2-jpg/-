import React from 'react';
import { Link, Navigate } from 'react-router-dom';
import { useAuth } from '../../lib/AuthContext';
import { 
  Plus, 
  Package, 
  ShoppingBag, 
  TrendingUp, 
  Users, 
  BarChart3,
  Settings,
  ArrowUpRight,
  ChevronRight
} from 'lucide-react';
import { motion } from 'motion/react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const data = [
  { name: '01.05', sales: 4000 },
  { name: '02.05', sales: 3000 },
  { name: '03.05', sales: 5000 },
  { name: '04.05', sales: 2780 },
  { name: '05.05', sales: 1890 },
  { name: '06.05', sales: 2390 },
  { name: '07.05', sales: 3490 },
];

const AdminDashboard = () => {
  const { profile, loading, isAdmin } = useAuth();

  if (loading) return <div className="h-screen flex items-center justify-center">Загрузка...</div>;
  if (!isAdmin) return <Navigate to="/auth" />;

  const stats = [
    { label: 'Всего продаж', value: '124,500 ₽', icon: TrendingUp, delta: '+12%' },
    { label: 'Заказов', value: '48', icon: ShoppingBag, delta: '+5%' },
    { label: 'Клиентов', value: '256', icon: Users, delta: '+18%' },
    { label: 'Конверсия', value: '3.2%', icon: BarChart3, delta: '-1%' },
  ];

  return (
    <div className="flex bg-gray-50 min-h-screen">
      {/* Sidebar */}
      <aside className="w-64 bg-brand-black text-white p-8 space-y-12 shrink-0 hidden lg:block">
        <div className="flex flex-col">
          <span className="text-xl font-bold tracking-tighter leading-none">
            КЛАССИКА<span className="text-brand-orange">МОДА</span>
          </span>
          <span className="text-[8px] uppercase tracking-[0.3em] font-medium opacity-60">
            Control Panel
          </span>
        </div>

        <nav className="space-y-2">
          <Link to="/admin" className="flex items-center gap-3 p-3 bg-brand-orange text-white text-xs font-bold uppercase tracking-widest">
            <TrendingUp size={16} /> Дашборд
          </Link>
          <Link to="/admin/products" className="flex items-center gap-3 p-3 hover:bg-white/10 text-gray-400 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors">
            <Package size={16} /> Товары
          </Link>
          <Link to="/admin/orders" className="flex items-center gap-3 p-3 hover:bg-white/10 text-gray-400 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors">
            <ShoppingBag size={16} /> Заказы
          </Link>
          <Link to="/admin/customers" className="flex items-center gap-3 p-3 hover:bg-white/10 text-gray-400 hover:text-white text-xs font-bold uppercase tracking-widest transition-colors">
            <Users size={16} /> Клиенты
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-grow p-8 md:p-12">
        <header className="flex justify-between items-start mb-12">
          <div>
            <h1 className="text-3xl font-bold uppercase tracking-tighter mb-2">Рабочий стол</h1>
            <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">Добро пожаловать, {profile?.firstName}</p>
          </div>
          <Link to="/admin/products" className="px-6 py-3 bg-brand-black text-white hover:bg-brand-orange transition-all text-xs font-bold uppercase tracking-widest flex items-center gap-2">
            <Plus size={16} /> Добавить товар
          </Link>
        </header>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className="bg-white p-6 shadow-sm border border-brand-black/5"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="p-2 bg-gray-50 text-brand-black">
                  <stat.icon size={20} />
                </div>
                <span className={`text-[10px] font-bold ${stat.delta.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                  {stat.delta}
                </span>
              </div>
              <h3 className="text-xs text-gray-400 uppercase tracking-widest font-bold mb-1">{stat.label}</h3>
              <p className="text-2xl font-bold tracking-tight">{stat.value}</p>
            </motion.div>
          ))}
        </div>

        {/* Charts Section */}
        <div className="bg-white border border-brand-black/5 shadow-sm p-8 mb-12">
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-sm font-bold uppercase tracking-widest">Статистика продаж (неделя)</h2>
            <div className="flex gap-4">
               <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-brand-orange"></div>
                  <span className="text-[10px] font-bold uppercase tracking-widest opacity-40">Выручка</span>
               </div>
            </div>
          </div>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={data}>
                <defs>
                  <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#F27D26" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#F27D26" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 10, fill: '#9ca3af' }} 
                  dy={10} 
                />
                <YAxis 
                   axisLine={false} 
                   tickLine={false} 
                   tick={{ fontSize: 10, fill: '#9ca3af' }} 
                />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#141414', 
                    border: 'none', 
                    borderRadius: '0', 
                    fontSize: '12px',
                    color: '#fff'
                  }}
                  itemStyle={{ color: '#fff' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="sales" 
                  stroke="#F27D26" 
                  strokeWidth={2}
                  fillOpacity={1} 
                  fill="url(#colorSales)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Orders Placeholder */}
        <div className="bg-white border border-brand-black/5 shadow-sm p-8">
           <div className="flex justify-between items-center mb-8">
              <h2 className="text-sm font-bold uppercase tracking-widest">Последние заказы</h2>
              <Link to="/admin/orders" className="text-[10px] font-bold uppercase tracking-widest text-brand-orange flex items-center gap-1">
                 Все заказы <ArrowUpRight size={12} />
              </Link>
           </div>

           <div className="overflow-x-auto">
             <table className="w-full text-left text-sm">
                <thead className="text-[10px] uppercase tracking-widest text-gray-400 border-b border-gray-100">
                   <tr>
                      <th className="pb-4 font-bold">ID Заказа</th>
                      <th className="pb-4 font-bold">Клиент</th>
                      <th className="pb-4 font-bold">Дата</th>
                      <th className="pb-4 font-bold">Сумма</th>
                      <th className="pb-4 font-bold">Статус</th>
                   </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                   {[1,2,3,4,5].map(i => (
                     <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                        <td className="py-4 font-medium">#ORD-2024-{i}</td>
                        <td className="py-4">Александр И.</td>
                        <td className="py-4 text-gray-500">05.05.2026</td>
                        <td className="py-4 font-bold">24,500 ₽</td>
                        <td className="py-4">
                           <span className="px-2 py-1 bg-green-50 text-green-700 text-[10px] font-bold uppercase tracking-widest rounded-none">
                              Доставлен
                           </span>
                        </td>
                     </tr>
                   ))}
                </tbody>
             </table>
           </div>
        </div>
      </main>
    </div>
  );
};

export default AdminDashboard;
