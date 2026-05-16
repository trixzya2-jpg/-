import React, { useState, useEffect } from 'react';
import { collection, query, getDocs, addDoc, deleteDoc, doc, updateDoc } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../../lib/firebase';
import { Product } from '../../types';
import { useAuth } from '../../lib/AuthContext';
import { Plus, Trash2, Edit2, X, Image as ImageIcon, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useForm } from 'react-hook-form';

const AdminProducts = () => {
  const { isAdmin } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const { register, handleSubmit, reset, setValue, watch } = useForm();

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const q = query(collection(db, 'products'));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
      setProducts(data);
    } catch (error) {
      handleFirestoreError(error, OperationType.LIST, 'products');
    } finally {
      setLoading(false);
    }
  };

  const onSubmit = async (data: any) => {
    setSubmitting(true);
    try {
      const productData = {
        name: data.name,
        price: Number(data.price),
        brand: data.brand,
        category: data.category,
        description: data.description,
        sizes: data.sizes.split(',').map((s: string) => s.trim()),
        images: [data.imageUrl], // For now, just one URL input
        inStock: true,
        updatedAt: new Date(),
      };

      if (editingProduct) {
        await updateDoc(doc(db, 'products', editingProduct.id), productData);
      } else {
        await addDoc(collection(db, 'products'), {
          ...productData,
          createdAt: new Date(),
        });
      }
      
      setIsModalOpen(false);
      setEditingProduct(null);
      reset();
      fetchProducts();
    } catch (error) {
      handleFirestoreError(error, OperationType.WRITE, 'products');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!window.confirm('Удалить этот товар?')) return;
    try {
      await deleteDoc(doc(db, 'products', id));
      fetchProducts();
    } catch (error) {
      handleFirestoreError(error, OperationType.DELETE, 'products');
    }
  };

  if (!isAdmin) return <div>Доступ запрещен</div>;

  return (
    <div className="p-8 md:p-12 max-w-7xl mx-auto">
      <header className="flex justify-between items-center mb-12">
        <div>
          <h1 className="text-3xl font-bold uppercase tracking-tighter">Управление товарами</h1>
          <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">Добавление и редактирование каталога</p>
        </div>
        <button 
          onClick={() => { setEditingProduct(null); reset(); setIsModalOpen(true); }}
          className="px-6 py-3 bg-brand-black text-white hover:bg-brand-orange transition-all text-xs font-bold uppercase tracking-widest flex items-center gap-2"
        >
          <Plus size={16} /> Новый товар
        </button>
      </header>

      {loading ? (
        <div className="flex justify-center py-24">
          <Loader2 className="animate-spin text-brand-orange" size={48} />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map(p => (
            <div key={p.id} className="bg-white border border-brand-black/5 p-4 flex gap-4 group hover:shadow-xl transition-all">
              <div className="w-24 h-32 bg-gray-100 shrink-0 overflow-hidden">
                 <img src={p.images[0]} alt={p.name} className="w-full h-full object-cover" />
              </div>
              <div className="flex-grow flex flex-col justify-between py-1">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-tight">{p.name}</h3>
                  <p className="text-[10px] text-gray-400 font-bold uppercase">{p.brand}</p>
                  <p className="text-xs font-bold text-brand-orange mt-1">{p.price.toLocaleString()} ₽</p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => {
                      setEditingProduct(p);
                      reset({
                        name: p.name,
                        price: p.price,
                        brand: p.brand,
                        category: p.category,
                        description: p.description,
                        sizes: p.sizes.join(', '),
                        imageUrl: p.images[0]
                      });
                      setIsModalOpen(true);
                    }}
                    className="p-2 bg-gray-100 hover:bg-brand-black hover:text-white transition-colors"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button 
                    onClick={() => handleDelete(p.id)}
                    className="p-2 bg-gray-100 hover:bg-red-500 hover:text-white transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <>
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setIsModalOpen(false)}
               className="fixed inset-0 bg-black/60 z-[60] backdrop-blur-sm"
            />
            <motion.div 
               initial={{ opacity: 0, scale: 0.9, y: 20 }}
               animate={{ opacity: 1, scale: 1, y: 0 }}
               exit={{ opacity: 0, scale: 0.9, y: 20 }}
               className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-2xl w-full bg-white z-[70] p-10 overflow-y-auto max-h-[90vh]"
            >
              <div className="flex justify-between items-center mb-10">
                 <h2 className="text-2xl font-bold uppercase tracking-tighter">
                   {editingProduct ? 'Редактировать товар' : 'Добавить товар'}
                 </h2>
                 <button onClick={() => setIsModalOpen(false)} className="p-2 hover:bg-gray-100 transition-colors"><X size={24} /></button>
              </div>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Название</label>
                    <input {...register('name')} required className="w-full px-4 py-3 border border-gray-100 focus:border-brand-black outline-none transition-colors text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Бренд</label>
                    <input {...register('brand')} required className="w-full px-4 py-3 border border-gray-100 focus:border-brand-black outline-none transition-colors text-sm" />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Цена (₽)</label>
                    <input type="number" {...register('price')} required className="w-full px-4 py-3 border border-gray-100 focus:border-brand-black outline-none transition-colors text-sm" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Категория</label>
                    <select {...register('category')} required className="w-full px-4 py-3 border border-gray-100 focus:border-brand-black outline-none transition-colors text-sm bg-white">
                      <option value="Костюмы">Костюмы</option>
                      <option value="Рубашки">Рубашки</option>
                      <option value="Casual">Casual</option>
                      <option value="Аксессуары">Аксессуары</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Размеры (через запятую)</label>
                  <input {...register('sizes')} placeholder="48, 50, S, M" required className="w-full px-4 py-3 border border-gray-100 focus:border-brand-black outline-none transition-colors text-sm" />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">URL Изображения</label>
                  <div className="flex gap-2">
                    <div className="w-12 h-12 bg-gray-50 flex items-center justify-center shrink-0 border border-gray-100">
                       <ImageIcon size={20} className="text-gray-300" />
                    </div>
                    <input {...register('imageUrl')} placeholder="https://..." required className="w-full px-4 py-3 border border-gray-100 focus:border-brand-black outline-none transition-colors text-sm" />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Описание</label>
                  <textarea {...register('description')} rows={4} className="w-full px-4 py-3 border border-gray-100 focus:border-brand-black outline-none transition-colors text-sm resize-none"></textarea>
                </div>

                <button 
                  disabled={submitting}
                  className="w-full py-5 bg-brand-black text-white font-bold uppercase tracking-widest hover:bg-brand-orange transition-all flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {submitting && <Loader2 className="animate-spin" size={18} />}
                  {editingProduct ? 'Сохранить изменения' : 'Опубликовать товар'}
                </button>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AdminProducts;
