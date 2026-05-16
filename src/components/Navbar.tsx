import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, User, LogOut, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useAuth } from '../lib/AuthContext';
import { useCart } from '../lib/CartContext';
import { auth } from '../lib/firebase';

const Navbar = () => {
  const { user, isAdmin } = useAuth();
  const { items } = useCart();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const navigate = useNavigate();

  const handleLogout = async () => {
    await auth.signOut();
    navigate('/');
  };

  const cartCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-black/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-2 group">
              <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tighter leading-none">
                  КЛАССИКА<span className="text-brand-orange">МОДА</span>
                </span>
                <span className="text-[10px] uppercase tracking-[0.3em] font-medium opacity-60">
                  Торговый Дом
                </span>
              </div>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link to="/shop" className="text-sm font-medium hover:text-brand-orange transition-colors">Магазин</Link>
              <Link to="/about" className="text-sm font-medium hover:text-brand-orange transition-colors">О нас</Link>
              <Link to="/contacts" className="text-sm font-medium hover:text-brand-orange transition-colors">Контакты</Link>
            </div>
          </div>

          <div className="hidden md:flex items-center gap-6">
            {isAdmin && (
              <Link to="/admin" className="text-xs uppercase tracking-widest font-bold bg-brand-black text-white px-3 py-1 rounded">
                Admin
              </Link>
            )}
            
            <Link to="/cart" className="relative p-2 hover:bg-brand-orange/10 rounded-full transition-colors">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-brand-orange text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-4">
                <Link to="/profile" className="p-2 hover:bg-brand-orange/10 rounded-full transition-colors">
                  <User size={20} />
                </Link>
                <button onClick={handleLogout} className="p-2 hover:text-brand-orange transition-colors">
                  <LogOut size={20} />
                </button>
              </div>
            ) : (
              <Link to="/auth" className="text-sm font-semibold px-4 py-2 bg-brand-black text-white hover:bg-brand-orange transition-colors rounded-none">
                Войти
              </Link>
            )}
          </div>

          <div className="md:hidden flex items-center gap-4">
            <Link to="/cart" className="relative p-2">
              <ShoppingBag size={20} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 bg-brand-orange text-white text-[10px] font-bold h-4 w-4 flex items-center justify-center rounded-full">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-brand-black/5"
          >
            <div className="px-4 py-6 flex flex-col gap-4">
              <Link to="/shop" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Магазин</Link>
              <Link to="/about" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">О нас</Link>
              <Link to="/contacts" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Контакты</Link>
              <hr className="border-brand-black/5" />
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Профиль</Link>
                  {isAdmin && <Link to="/admin" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Админ-панель</Link>}
                  <button onClick={handleLogout} className="text-lg font-medium text-left text-brand-orange">Выйти</button>
                </>
              ) : (
                <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="text-lg font-medium">Войти</Link>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
