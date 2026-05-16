import React, { useState, useEffect } from 'react';
import { collection, query, getDocs, where } from 'firebase/firestore';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { Product } from '../types';
import ProductCard from '../components/ProductCard';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

const ShopPage = () => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);
  
  // Filters
  const [search, setSearch] = useState('');
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  // Hardcoded categories and values for UI
  const categories = ['Костюмы', 'Рубашки', 'Casual', 'Аксессуары'];
  const sizes = ['46', '48', '50', '52', '54', '56', '58', 'S', 'M', 'L', 'XL', 'XXL'];
  const brands = ['Henderson', 'Kanzler', 'Valenti', 'Classica', 'Stager', 'Digel'];

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, 'products'));
        const querySnapshot = await getDocs(q);
        const productsData = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        
        if (productsData.length === 0) {
          // Dummy data if empty
          const dummy: Product[] = [
            {
              id: '1',
              name: 'Классический шерстяной костюм',
              description: 'Превосходный темно-синий костюм из итальянской шерсти. Идеален для торжества и бизнеса.',
              price: 24500,
              brand: 'Henderson',
              sizes: ['48', '50', '52'],
              images: ['https://sun9-43.userapi.com/s/v1/ig2/3UuoDkQxpurIdeFCgMUXJtMwwPe2X5JBgdaaX3Te2180Wq3M8Cwst-_MChF2J70Yh_UsNYNgGTmlNQpgDd_7zVF0.jpg?quality=96&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,828x828&from=bu&u=IyH74yDRxPFrOiGdTsJxuXo1Q-jZOPQYvJCMBoXp834&cs=240x0'],
              category: 'Костюмы',
              inStock: true,
              createdAt: new Date(),
              updatedAt: new Date()
            },
            {
              id: '2',
              name: 'Белая хлопковая рубашка',
              description: 'Классическая рубашка с воротником акула. Ткань non-iron.',
              price: 4900,
              brand: 'Kanzler',
              sizes: ['S', 'M', 'L'],
              images: ['https://sun9-36.userapi.com/s/v1/ig2/Wr5rcUB5Pr--jN4bP8kTKrnNFG-WFfR7lfklyBZ-Jnv5VTNvaC0OcRhnWBbWaYiN1LL7DUks8nMz6ZodNhy2AzZU.jpg?quality=96&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,541x541&from=bu&u=4We6KD6rgPp2pvaXc7Uff9Z0aOSJQr9Sv4_nU0kJ6P4&cs=360x0'],
              category: 'Рубашки',
              inStock: true,
              createdAt: new Date(),
              updatedAt: new Date()
            },
            {
                id: '3',
                name: 'Пиджак в клетку Casual',
                description: 'Стильный пиджак для повседневной носки.',
                price: 15900,
                brand: 'Stager',
                sizes: ['50', '52', '54'],
                images: ['https://sun9-72.userapi.com/s/v1/ig2/ab6NqUc5UW8TBj_A5UF-dwDhDNcM1wE3KSENrWBf96aCm3fWM4Orrc_y0zlDNXVkm9d2PdfobcyFdnM85MeRhwl2.jpg?quality=96&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,828x828&from=bu&u=1goEtEJyceOTX48SXd-mwSa-Uuj9QYlNzkqYcAOHIxQ&cs=360x0'],
                category: 'Casual',
                inStock: true,
                createdAt: new Date(),
                updatedAt: new Date()
            }
          ];
          setProducts(dummy);
        } else {
          setProducts(productsData);
        }
      } catch (error) {
        handleFirestoreError(error, OperationType.LIST, 'products');
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  const toggleBrand = (brand: string) => {
    setSelectedBrands(prev => 
      prev.includes(brand) ? prev.filter(b => b !== brand) : [...prev, brand]
    );
  };

  const toggleSize = (size: string) => {
    setSelectedSizes(prev => 
      prev.includes(size) ? prev.filter(s => s !== size) : [...prev, size]
    );
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase()) || p.brand.toLowerCase().includes(search.toLowerCase());
    const matchesBrand = selectedBrands.length === 0 || selectedBrands.includes(p.brand);
    const matchesSize = selectedSizes.length === 0 || p.sizes.some(s => selectedSizes.includes(s));
    const matchesCategory = selectedCategory === 'all' || p.category.toLowerCase() === selectedCategory.toLowerCase();
    
    return matchesSearch && matchesBrand && matchesSize && matchesCategory;
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col md:flex-row gap-8">
        
        {/* sidebar Desktop */}
        <aside className="hidden md:block w-64 shrink-0">
          <div className="sticky top-28 space-y-10">
             <div>
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 flex items-center gap-2">
                   <span className="w-4 h-px bg-brand-black"></span> Категории
                </h3>
                <div className="flex flex-col gap-3">
                   <button 
                    onClick={() => setSelectedCategory('all')}
                    className={`text-sm text-left transition-colors ${selectedCategory === 'all' ? 'text-brand-orange font-bold' : 'text-gray-500 hover:text-brand-black'}`}
                   >
                     Все изделия
                   </button>
                   {categories.map(c => (
                     <button 
                        key={c}
                        onClick={() => setSelectedCategory(c)}
                        className={`text-sm text-left transition-colors ${selectedCategory === c ? 'text-brand-orange font-bold' : 'text-gray-500 hover:text-brand-black'}`}
                     >
                        {c}
                     </button>
                   ))}
                </div>
             </div>

             <div>
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 flex items-center gap-2">
                   <span className="w-4 h-px bg-brand-black"></span> Бренды
                </h3>
                <div className="flex flex-col gap-3 max-h-64 overflow-y-auto pr-2 custom-scrollbar">
                   {brands.map(b => (
                     <label key={b} className="flex items-center gap-3 cursor-pointer group">
                        <input 
                          type="checkbox" 
                          checked={selectedBrands.includes(b)}
                          onChange={() => toggleBrand(b)}
                          className="accent-brand-orange w-4 h-4"
                        />
                        <span className={`text-sm transition-colors ${selectedBrands.includes(b) ? 'text-brand-black font-medium' : 'text-gray-500 group-hover:text-brand-black'}`}>
                          {b}
                        </span>
                     </label>
                   ))}
                </div>
             </div>

             <div>
                <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-6 flex items-center gap-2">
                   <span className="w-4 h-px bg-brand-black"></span> Размеры
                </h3>
                <div className="grid grid-cols-4 gap-2">
                   {sizes.map(s => (
                     <button 
                        key={s}
                        onClick={() => toggleSize(s)}
                        className={`text-xs py-2 border transition-all ${selectedSizes.includes(s) ? 'bg-brand-black text-white border-brand-black' : 'border-gray-200 text-gray-500 hover:border-brand-black'}`}
                      >
                        {s}
                     </button>
                   ))}
                </div>
             </div>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex-grow">
          {/* Header & Mobile Filter Toggle */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-12">
             <div className="relative flex-grow max-w-md">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input 
                  type="text" 
                  placeholder="Поиск по названию или бренду..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-gray-50 border-none focus:ring-1 focus:ring-brand-black text-sm"
                />
             </div>

             <div className="flex items-center gap-4">
                <p className="text-xs text-gray-400 uppercase tracking-widest font-bold">
                   Найдено: {filteredProducts.length}
                </p>
                <button 
                  onClick={() => setShowFilters(true)}
                  className="md:hidden flex items-center gap-2 px-4 py-2 bg-brand-black text-white text-xs uppercase tracking-widest font-bold"
                >
                  <SlidersHorizontal size={14} /> Фильтры
                </button>
             </div>
          </div>

          {loading ? (
             <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
                {[1,2,3,4,5,6].map(i => (
                  <div key={i} className="animate-pulse space-y-4">
                    <div className="aspect-[3/4] bg-gray-200"></div>
                    <div className="h-4 bg-gray-200 w-3/4"></div>
                    <div className="h-4 bg-gray-200 w-1/4"></div>
                  </div>
                ))}
             </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-y-12 gap-x-8">
              {filteredProducts.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          ) : (
            <div className="py-24 text-center">
              <p className="text-gray-400 uppercase tracking-widest text-sm font-bold">Изделий не найдено</p>
              <button 
                onClick={() => {
                  setSelectedBrands([]);
                  setSelectedSizes([]);
                  setSearch('');
                  setSelectedCategory('all');
                }}
                className="mt-4 text-brand-orange underline text-xs uppercase tracking-widest font-bold"
              >
                Сбросить фильтры
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filters Drawer */}
      <AnimatePresence>
        {showFilters && (
          <>
            <motion.div 
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               exit={{ opacity: 0 }}
               onClick={() => setShowFilters(false)}
               className="fixed inset-0 bg-black/60 z-[60]"
            />
            <motion.div 
               initial={{ x: '100%' }}
               animate={{ x: 0 }}
               exit={{ x: '100%' }}
               transition={{ type: 'spring', damping: 25, stiffness: 200 }}
               className="fixed right-0 top-0 bottom-0 w-[85%] bg-white z-[70] p-6 overflow-y-auto"
            >
              <div className="flex justify-between items-center mb-10">
                 <h2 className="text-lg font-bold uppercase tracking-tighter">Фильтры</h2>
                 <button onClick={() => setShowFilters(false)} className="p-2"><X size={24} /></button>
              </div>

              <div className="space-y-10">
                 {/* Same filters as desktop but in a drawer */}
                 <div>
                    <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-6">Бренды</h3>
                    <div className="grid grid-cols-2 gap-3">
                       {brands.map(b => (
                        <button 
                          key={b}
                          onClick={() => toggleBrand(b)}
                          className={`text-xs py-2 px-3 border transition-all text-left ${selectedBrands.includes(b) ? 'bg-brand-black text-white border-brand-black' : 'border-gray-200 text-gray-500'}`}
                        >
                          {b}
                        </button>
                       ))}
                    </div>
                 </div>

                 <div>
                    <h3 className="text-xs uppercase tracking-[0.2em] font-bold mb-6">Размеры</h3>
                    <div className="grid grid-cols-4 gap-2">
                       {sizes.map(s => (
                         <button 
                            key={s}
                            onClick={() => toggleSize(s)}
                            className={`text-xs py-2 border transition-all ${selectedSizes.includes(s) ? 'bg-brand-black text-white border-brand-black' : 'border-gray-200 text-gray-500'}`}
                          >
                            {s}
                         </button>
                       ))}
                    </div>
                 </div>

                 <button 
                  onClick={() => setShowFilters(false)}
                  className="w-full py-4 bg-brand-orange text-white font-bold uppercase tracking-widest shadow-lg"
                 >
                   Применить
                 </button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ShopPage;
