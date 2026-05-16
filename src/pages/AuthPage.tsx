import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { doc, setDoc } from 'firebase/firestore';
import { auth, db } from '../lib/firebase';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, EyeOff, Loader2 } from 'lucide-react';

const loginSchema = z.object({
  email: z.string().email('Некорректный email'),
  password: z.string().min(6, 'Минимум 6 символов'),
});

const registerSchema = z.object({
  email: z.string().email('Некорректный email'),
  password: z.string().min(6, 'Минимум 6 символов'),
  firstName: z.string().min(2, 'Минимум 2 символа'),
  lastName: z.string().min(2, 'Минимум 2 символа'),
  phone: z.string().min(10, 'Некорректный телефон'),
});

type LoginForm = z.infer<typeof loginSchema>;
type RegisterForm = z.infer<typeof registerSchema>;

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm<any>({
    resolver: zodResolver(isLogin ? loginSchema : registerSchema),
  });

  const onSubmit = async (data: any) => {
    setLoading(true);
    setError(null);
    try {
      if (isLogin) {
        await signInWithEmailAndPassword(auth, data.email, data.password);
      } else {
        const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
        const user = userCredential.user;
        
        // Save profile
        await setDoc(doc(db, 'users', user.uid), {
          uid: user.uid,
          email: user.email,
          firstName: data.firstName,
          lastName: data.lastName,
          phone: data.phone,
          role: 'user',
          createdAt: new Date()
        });
      }
      navigate('/shop');
    } catch (err: any) {
      console.error(err);
      setError(err.message.includes('auth/user-not-found') ? 'Пользователь не найден' : 
                err.message.includes('auth/wrong-password') ? 'Неверный пароль' : 
                err.message.includes('auth/email-already-in-use') ? 'Email уже используется' : 'Ошибка авторизации');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-6 bg-[url('https://www.transparenttextures.com/patterns/black-linen.png')]">
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-md bg-white p-8 md:p-12 shadow-2xl space-y-8"
      >
        <div className="text-center">
          <h2 className="text-3xl font-bold uppercase tracking-tighter mb-2">
            {isLogin ? 'С возвращением' : 'Создать аккаунт'}
          </h2>
          <p className="text-gray-500 text-sm font-medium uppercase tracking-widest">
            {isLogin ? 'Войдите в личный кабинет' : 'Заполните данные для регистрации'}
          </p>
        </div>

        <div className="flex bg-gray-100 p-1 mb-8">
          <button 
            onClick={() => { setIsLogin(true); setError(null); }}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest transition-all ${isLogin ? 'bg-white shadow-sm' : 'text-gray-400'}`}
          >
            Вход
          </button>
          <button 
            onClick={() => { setIsLogin(false); setError(null); }}
            className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest transition-all ${!isLogin ? 'bg-white shadow-sm' : 'text-gray-400'}`}
          >
            Регистрация
          </button>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <AnimatePresence mode="wait">
            {!isLogin && (
              <motion.div 
                key="register-fields"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="space-y-6 overflow-hidden"
              >
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Имя</label>
                    <input 
                      {...register('firstName')}
                      className="w-full px-4 py-3 border border-gray-200 focus:border-brand-black outline-none transition-colors text-sm"
                    />
                    {errors.firstName && <p className="text-[10px] text-red-500">{errors.firstName.message}</p>}
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Фамилия</label>
                    <input 
                      {...register('lastName')}
                      className="w-full px-4 py-3 border border-gray-200 focus:border-brand-black outline-none transition-colors text-sm"
                    />
                    {errors.lastName && <p className="text-[10px] text-red-500">{errors.lastName.message}</p>}
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Телефон</label>
                  <input 
                    {...register('phone')}
                    placeholder="+7"
                    className="w-full px-4 py-3 border border-gray-200 focus:border-brand-black outline-none transition-colors text-sm"
                  />
                  {errors.phone && <p className="text-[10px] text-red-500">{errors.phone.message}</p>}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Email</label>
            <input 
              {...register('email')}
              className="w-full px-4 py-3 border border-gray-200 focus:border-brand-black outline-none transition-colors text-sm"
            />
            {errors.email && <p className="text-[10px] text-red-500">{errors.email.message}</p>}
          </div>

          <div className="space-y-2">
            <label className="text-[10px] uppercase tracking-widest font-bold text-gray-400">Пароль</label>
            <div className="relative">
              <input 
                type={showPassword ? 'text' : 'password'}
                {...register('password')}
                className="w-full px-4 py-3 border border-gray-200 focus:border-brand-black outline-none transition-colors text-sm"
              />
              <button 
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
            {errors.password && <p className="text-[10px] text-red-500">{errors.password.message}</p>}
          </div>

          {error && (
            <div className="p-3 bg-red-50 border-l-2 border-red-500 text-[10px] text-red-700 font-bold uppercase tracking-widest">
              {error}
            </div>
          )}

          <button 
            disabled={loading}
            className="w-full py-4 bg-brand-black text-white font-bold uppercase tracking-widest hover:bg-brand-orange transition-all disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {loading && <Loader2 className="animate-spin" size={18} />}
            {isLogin ? 'Войти' : 'Зарегистрироваться'}
          </button>
        </form>

        <p className="text-center text-[10px] uppercase tracking-[0.2em] font-medium text-gray-400">
          При входе вы соглашаетесь с условиями сервиса
        </p>
      </motion.div>
    </div>
  );
};

export default AuthPage;
