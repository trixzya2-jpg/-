import React from 'react';
import { motion } from 'motion/react';
import { ShieldCheck, History, Award, Users } from 'lucide-react';

const AboutPage = () => {
  return (
    <div className="flex flex-col">
      {/* Intro */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h1 className="text-5xl md:text-6xl font-bold uppercase tracking-tighter leading-tight mb-8">
              Более <span className="text-brand-orange italic font-serif capitalize">15 лет</span> <br /> создаем классический стиль
            </h1>
            <p className="text-xl text-gray-500 leading-relaxed font-light mb-12">
              «Классика Мода» — это не просто магазин одежды, это пространство, где традиции встречаются с современностью, помогая мужчинам выглядеть уверенно и стильно в любой ситуации.
            </p>
          </div>
        </div>
      </section>

      {/* Image Banner */}
      <section className="h-[60vh] bg-gray-200 overflow-hidden relative">
        <img 
          src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&q=80&w=2000" 
          alt="Retail Interior" 
          className="w-full h-full object-cover grayscale"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-brand-black/30 flex items-center justify-center">
           <div className="text-center text-white px-4">
              <p className="text-xs uppercase tracking-[0.5em] font-bold mb-4 opacity-70">Премиальный сервис</p>
              <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter italic font-serif">Ваш комфорт — наш приоритет</h2>
           </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
              <div className="space-y-6">
                 <div className="w-12 h-12 bg-gray-50 flex items-center justify-center text-brand-orange">
                    <ShieldCheck size={28} />
                 </div>
                 <h3 className="text-sm font-bold uppercase tracking-widest">Качество</h3>
                 <p className="text-xs text-gray-500 leading-relaxed">
                   Работаем только с проверенными поставщиками и натуральными тканями: шерсть, хлопок, шелк.
                 </p>
              </div>
              <div className="space-y-6">
                 <div className="w-12 h-12 bg-gray-50 flex items-center justify-center text-brand-orange">
                    <Award size={28} />
                 </div>
                 <h3 className="text-sm font-bold uppercase tracking-widest">Сервис</h3>
                 <p className="text-xs text-gray-500 leading-relaxed">
                   Индивидуальный подход к каждому клиенту. Помощь в подборе аксессуаров к основному образу.
                 </p>
              </div>
              <div className="space-y-6">
                 <div className="w-12 h-12 bg-gray-50 flex items-center justify-center text-brand-orange">
                    <History size={28} />
                 </div>
                 <h3 className="text-sm font-bold uppercase tracking-widest">Традиции</h3>
                 <p className="text-xs text-gray-500 leading-relaxed">
                   Мы придерживаемся канонов классической мужской моды, которые актуальны вне времени.
                 </p>
              </div>
              <div className="space-y-6">
                 <div className="w-12 h-12 bg-gray-50 flex items-center justify-center text-brand-orange">
                    <Users size={28} />
                 </div>
                 <h3 className="text-sm font-bold uppercase tracking-widest">Команда</h3>
                 <p className="text-xs text-gray-500 leading-relaxed">
                   Профессиональные стилисты-консультанты с опытом работы в премиальном сегменте мужской одежды.
                 </p>
              </div>
           </div>
        </div>
      </section>

      {/* Philosophy */}
      <section className="py-24 bg-gray-50 border-t border-brand-black/5">
         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row gap-16 items-center">
               <div className="flex-1 w-full aspect-square bg-gray-200 overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&q=80&w=1000" 
                    className="w-full h-full object-cover" 
                    alt="Process"
                    referrerPolicy="no-referrer"
                  />
               </div>
               <div className="flex-1">
                  <span className="text-[10px] uppercase tracking-widest font-bold text-brand-orange">Наша миссия</span>
                  <h2 className="text-4xl font-bold uppercase tracking-tighter mt-4 mb-8 italic font-serif">Больше чем просто одежда</h2>
                  <div className="space-y-6 text-gray-600 leading-relaxed">
                    <p>
                      В «Классика Мода» мы верим, что правильно подобранный костюм может изменить то, как мужчина чувствует себя и как его воспринимает мир. Наша миссия — сделать премиальное качество доступным для жителей Улан-Удэ.
                    </p>
                    <p>
                      Мы приглашаем вас посетить наш торговый дом на улице Каландаришвили, чтобы лично оценить качество тканей и мастерство кроя наших изделий.
                    </p>
                  </div>
                  <div className="mt-12 p-8 border-l-4 border-brand-orange bg-white shadow-sm italic text-lg font-serif">
                    "Стиль — это способ сказать, кто вы есть, не произнося ни слова."
                  </div>
               </div>
            </div>
         </div>
      </section>
    </div>
  );
};

export default AboutPage;
