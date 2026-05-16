import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MapPin, Mail, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-brand-black text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="flex flex-col gap-6">
            <Link to="/" className="flex flex-col">
              <span className="text-2xl font-bold tracking-tighter leading-none">
                КЛАССИКА<span className="text-brand-orange">МОДА</span>
              </span>
              <span className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-60">
                Торговый Дом
              </span>
            </Link>
            <p className="text-sm text-gray-400 max-w-xs leading-relaxed">
              Ваш идеальный стиль начинается здесь. Классическая мужская одежда высшего качества в Улан-Удэ.
            </p>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Навигация</h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-400">
              <li><Link to="/shop" className="hover:text-brand-orange transition-colors">Магазин</Link></li>
              <li><Link to="/about" className="hover:text-brand-orange transition-colors">О нас</Link></li>
              <li><Link to="/contacts" className="hover:text-brand-orange transition-colors">Контакты</Link></li>
              <li><Link to="/shipping" className="hover:text-brand-orange transition-colors">Доставка и возврат</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Контакты</h4>
            <ul className="flex flex-col gap-4 text-sm text-gray-400">
              <li className="flex items-center gap-3">
                <MapPin size={16} className="text-brand-orange" />
                <span>г. Улан-Удэ, ул. Каландаришвили, 30, 2 этаж</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={16} className="text-brand-orange" />
                <span>+7 (XXX) XXX-XX-XX</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={16} className="text-brand-orange" />
                <span>info@classikamoda.ru</span>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-bold uppercase tracking-widest mb-6">Мы в соцсетях</h4>
            <div className="flex gap-4 mb-6">
              <a href="https://m.vk.com/classikamoda?ysclid=mok1ave1kg918222571" target="_blank" rel="noopener noreferrer" className="p-2 bg-white/10 hover:bg-brand-orange transition-colors rounded-full">
                <Send size={18} />
              </a>
            </div>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">
              Подпишитесь на новости и акции
            </p>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[11px] text-gray-500 uppercase tracking-widest font-medium">
            © {new Date().getFullYear()} КЛАССИКА МОДА. Все права защищены.
          </p>
          <div className="flex gap-6 text-[11px] text-gray-500 uppercase tracking-widest font-medium">
            <Link to="/privacy" className="hover:text-white transition-colors">Политика конфиденциальности</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Условия использования</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
