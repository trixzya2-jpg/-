import React from 'react';
import { motion } from 'motion/react';
import { MapPin, Phone, Mail, Clock, Send } from 'lucide-react';

const ContactsPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <header className="mb-16 text-center">
        <h1 className="text-4xl md:text-5xl font-bold uppercase tracking-tighter mb-4">Контакты</h1>
        <div className="h-1 w-20 bg-brand-orange mx-auto mb-6"></div>
        <p className="text-gray-500 max-w-xl mx-auto uppercase tracking-widest text-xs font-bold">
          Мы всегда на связи, чтобы помочь вам создать безупречный образ
        </p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        {/* Contact Info */}
        <div className="space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-gray-50 p-8 border border-gray-100"
            >
              <MapPin className="text-brand-orange mb-4" size={24} />
              <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Адрес</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                г. Улан-Удэ, <br />
                ул. Каландаришвили, 30, <br />
                2 этаж
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-gray-50 p-8 border border-gray-100"
            >
              <Clock className="text-brand-orange mb-4" size={24} />
              <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Режим работы</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                Ежедневно: <br />
                с 10:00 до 20:00 <br />
                Без выходных
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-gray-50 p-8 border border-gray-100"
            >
              <Phone className="text-brand-orange mb-4" size={24} />
              <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Телефон</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                +7 (XXX) XXX-XX-XX <br />
                Звонок бесплатный
              </p>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-gray-50 p-8 border border-gray-100"
            >
              <Mail className="text-brand-orange mb-4" size={24} />
              <h3 className="text-sm font-bold uppercase tracking-widest mb-2">Email</h3>
              <p className="text-gray-600 text-sm leading-relaxed">
                info@classikamoda.ru <br />
                Для предложений
              </p>
            </motion.div>
          </div>

          <div className="bg-brand-black p-10 text-white shadow-2xl">
            <h3 className="text-xl font-bold uppercase tracking-tighter mb-6 italic font-serif">Социальные сети</h3>
            <p className="text-gray-400 text-sm mb-8 leading-relaxed">
              Следите за новыми поступлениями и участвуйте в закрытых распродажах в наших соцсетях.
            </p>
            <div className="flex gap-4">
              <a href="https://m.vk.com/classikamoda?ysclid=mok1ave1kg918222571" target="_blank" rel="noopener noreferrer" className="flex items-center gap-3 px-6 py-3 bg-white/10 hover:bg-white hover:text-brand-black transition-all text-xs font-bold uppercase tracking-widest border border-white/10">
                <Send size={18} /> Вконтакте
              </a>
            </div>
          </div>
        </div>

        {/* Map */}
        <div className="h-[600px] bg-gray-100 relative group">
           <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2551.4870503522247!2d107.5816!3d51.8348!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x5d0637699479b1df%3A0xc6cb56ec238541a!2z0YPQuy4g0JrQsNC70LDQvdC00LDRgNC40YjQstC40LvQuCwgMzAsINCj0LvQsNC9LdCj0LTQtSwg0KDQtdGB0L8uINCR0YPRgNGP0YLQuNGPLCA2NzAwMDA!5e0!3m2!1sru!2sru!4v1714900000000!5m2!1sru!2sru"
            className="w-full h-full grayscale group-hover:grayscale-0 transition-all duration-1000 border-none"
            allowFullScreen={true}
            loading="lazy"
          ></iframe>
          <div className="absolute top-6 left-6 bg-white p-4 shadow-xl border border-brand-black/5 hidden md:block max-w-[200px]">
             <p className="text-[10px] font-bold uppercase tracking-widest text-brand-orange mb-1">Мы здесь</p>
             <p className="text-xs font-bold uppercase tracking-tighter">ул. Каландаришвили, 30</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactsPage;
