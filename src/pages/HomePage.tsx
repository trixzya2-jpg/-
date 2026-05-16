import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, Star, Shield, Truck } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="flex flex-col">
      {/* Promo Banner */}
      <div className="bg-brand-orange text-white py-2 px-4 text-center">
        <p className="text-sm font-bold tracking-tight uppercase">
          Акция: Скидка 10% на первый заказ! Используйте код: <span className="underline">CLASSICA10</span>
        </p>
      </div>

      {/* Hero Section */}
      <section className="relative h-[80vh] flex items-center overflow-hidden bg-brand-black">
        <div className="absolute inset-0 opacity-60">
          <img 
            src="https://sun9-52.userapi.com/s/v1/ig2/xNmn6bJIiUtlwLSqpF0UFLd3OdqEWArBiTI679e8bB8Bl3vZxA9FEEPv8HKXAA6hd9NNefd5L3CPRNqjNi8Oe-tE.jpg?quality=95&as=32x43,48x64,72x96,108x144,160x213,240x320,360x480,480x640,540x720,640x853,720x960,1080x1440&from=bu&u=FruXlcBByRfoB25PIg-OeESLpNRNGdAAJVAJNf3epkw&cs=540x0" 
            alt="Hero Background" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full text-white">
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-2xl"
          >
            <h1 className="text-5xl md:text-7xl font-bold tracking-tighter leading-tight mb-6 uppercase">
              Искусство <br /> <span className="text-brand-orange italic font-serif capitalize">Классики</span>
            </h1>
            <p className="text-lg md:text-xl text-gray-200 mb-10 leading-relaxed font-light">
              Безупречные костюмы, элитные рубашки и аксессуары для истинных ценителей мужского стиля в Улан-Удэ.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link 
                to="/shop" 
                className="px-8 py-4 bg-brand-orange text-white font-bold uppercase tracking-widest hover:bg-white hover:text-brand-black transition-all flex items-center gap-2 group"
              >
                В каталог
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <Link 
                to="/about" 
                className="px-8 py-4 border-2 border-white text-white font-bold uppercase tracking-widest hover:bg-white hover:text-brand-black transition-all"
              >
                О магазине
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 bg-white border-b border-brand-black/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-brand-orange/10 flex items-center justify-center rounded-full mb-6">
                <Star className="text-brand-orange" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter">Высшее качество</h3>
              <p className="text-gray-500 leading-relaxed">
                Тщательно отобранные материалы и безупречный крой от ведущих брендов классической моды.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-brand-orange/10 flex items-center justify-center rounded-full mb-6">
                <Shield className="text-brand-orange" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter">Гарантия стиля</h3>
              <p className="text-gray-500 leading-relaxed">
                Наши консультанты помогут подобрать идеальный образ для любого случая, от свадьбы до бизнес-встречи.
              </p>
            </div>
            <div className="flex flex-col items-center text-center">
              <div className="w-16 h-16 bg-brand-orange/10 flex items-center justify-center rounded-full mb-6">
                <Truck className="text-brand-orange" size={28} />
              </div>
              <h3 className="text-xl font-bold mb-4 uppercase tracking-tighter">Удобство покупки</h3>
              <p className="text-gray-500 leading-relaxed">
                Примерка в магазине, удобный онлайн-каталог и возможность индивидуального заказа.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Categories / Grid */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl font-bold tracking-tighter uppercase mb-4">Наши коллекции</h2>
              <div className="h-1 w-20 bg-brand-orange"></div>
            </div>
            <Link to="/shop" className="text-sm font-bold uppercase tracking-widest text-brand-orange hover:translate-x-2 transition-transform inline-flex items-center gap-2">
              Смотреть все <ArrowRight size={16} />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Link to="/shop?category=костюмы" className="group relative h-[500px] overflow-hidden bg-brand-black">
              <img 
                src="https://sun9-5.userapi.com/s/v1/ig2/ATrnlAGhaEM4eYwPL27bbAOi04pWcQZ8uAFhJlkKqlxQ_LR7BSxM1KfF7wZMXM3-HuVtReyRU_pmGUwPOxdAU9u6.jpg?quality=96&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,828x828&from=bu&u=LpKG4tyTvs6vHzLaih617F_ydSid10zvO9cIIkkPT_w&cs=360x0" 
                alt="Suits" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-brand-black to-transparent">
                <h3 className="text-2xl font-bold text-white uppercase tracking-tighter mb-2">Костюмы</h3>
                <p className="text-gray-300 text-sm font-medium">Безупречный крой и статус</p>
              </div>
            </Link>
            <Link to="/shop?category=рубашки" className="group relative h-[500px] overflow-hidden bg-brand-black">
              <img 
                src="https://sun9-56.userapi.com/s/v1/ig2/KnbZG9bOYnaMi-r6nZiqjtfEnh4GqoMIufHZ-wjCY4RX60dhAr_PI9bLbSiXFSdbD8CnIS1ddCJaAVLaC0A0ptKi.jpg?quality=95&as=32x40,48x60,72x90,108x135,160x200,240x300,360x450,480x600,540x675,640x800,720x900,960x1200&from=bu&u=d_fRoA11NjLEMrtk9WPL-Cltpjt1jbt3xCa-hA4Ud2Q&cs=540x0" 
                alt="Shirts" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-brand-black to-transparent">
                <h3 className="text-2xl font-bold text-white uppercase tracking-tighter mb-2">Рубашки</h3>
                <p className="text-gray-300 text-sm font-medium">Элегантность в каждой детали</p>
              </div>
            </Link>
            <Link to="/shop?category=casual" className="group relative h-[500px] overflow-hidden bg-brand-black lg:col-span-1">
              <img 
                src="https://sun9-23.userapi.com/s/v1/ig2/1XG-K4-QzU1rZt18HQhj0L2OKI_2kZz4OGaQC355M4v0ze5eXqzaDW3qnaQTtSFW2iQNFj9wJ7HiSqjwu29rbKHt.jpg?quality=96&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,1080x1080&from=bu&u=wP5vnsxIOPrsx9HQin9mCLFbqPJfaMkr4MwRj7Qv1dI&cs=360x0" 
                alt="Casual" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80" 
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 flex flex-col justify-end p-8 bg-gradient-to-t from-brand-black to-transparent">
                <h3 className="text-2xl font-bold text-white uppercase tracking-tighter mb-2">Casual</h3>
                <p className="text-gray-300 text-sm font-medium">Стиль вне формальностей</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-16 items-center">
            <div className="flex-1">
              <h2 className="text-3xl font-bold tracking-tighter uppercase mb-6 italic font-serif">Ждем вас в гости</h2>
              <p className="text-gray-600 mb-8 leading-relaxed text-sm">
                Наш магазин расположен в самом центре города. Приходите на примерку и получите профессиональную консультацию по стилю.
              </p>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-black text-white flex items-center justify-center shrink-0">
                    <Star size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-tight text-[10px] text-gray-400">Адрес</h4>
                    <p className="text-brand-black font-bold text-sm">г. Улан-Удэ, ул. Каландаришвили, 30, 2 этаж</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-brand-black text-white flex items-center justify-center shrink-0">
                    <Truck size={20} />
                  </div>
                  <div>
                    <h4 className="font-bold uppercase tracking-tight text-[10px] text-gray-400">График работы</h4>
                    <p className="text-brand-black font-bold text-sm">Ежедневно: 10:00 — 20:00</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="flex-1 w-full h-[350px] bg-gray-100 relative overflow-hidden group">
               <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2551.4870503522247!2d107.5816!3d51.8348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d0637699479b1df%3A0xc6cb56ec238541a!2z0YPQuy4g0JrQsNC70LDQvdC00LDRgNC40YjQstC40LvQuCwgMzAsINCj0LvQsNC9LdCj0LTQtSwg0KDQtdGB0L8uINCR0YPRgNGP0YLQuNGPLCA2NzAwMDA!5e0!3m2!1sru!2sru!4v1714900000000!5m2!1sru!2sru"
                className="w-full h-full grayscale hover:grayscale-0 transition-all duration-1000 border-none"
                allowFullScreen={true}
                loading="lazy"
              ></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* Special Offer Section */}
      <section className="py-20 bg-brand-orange text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
           <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="space-y-6"
           >
             <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter italic font-serif">Ваша первая покупка</h2>
             <p className="text-xl opacity-90 max-w-2xl mx-auto font-medium">
               Подпишитесь на наши обновления и получите скидку 10% на ваш первый заказ в Классика Мода.
             </p>
             <div className="flex flex-col md:flex-row justify-center items-center gap-4 mt-8">
                <input 
                  type="email" 
                  placeholder="Ваш Email" 
                  className="px-6 py-4 bg-white text-brand-black outline-none w-full md:w-80 text-sm font-bold uppercase tracking-widest placeholder:text-gray-300"
                />
                <button className="px-10 py-4 bg-brand-black text-white hover:bg-white hover:text-brand-black transition-all font-bold uppercase tracking-widest text-sm">
                  Получить скидку
                </button>
             </div>
             <p className="text-[10px] uppercase tracking-widest opacity-60">
               * Предложение действительно только для новых клиентов и при заказе от 5000 ₽.
             </p>
           </motion.div>
        </div>
      </section>
    </div>
  );
};

export default HomePage;
