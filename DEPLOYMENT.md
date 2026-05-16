# Инструкция по деплою Classica Moda

Этот проект построен на React (Vite) и Firebase.

## 1. Firebase (База данных и Аутентификация)
База данных уже настроена в облаке Google Cloud. Все данные хранятся в Firestore.
- Конфигурация находится в файле `firebase-applet-config.json`.
- Правила безопасности находятся в `firestore.rules`.

## 2. Хостинг
Вы можете выложить сайт на любой современный хостинг:

### Вариант А: Firebase Hosting (Рекомендуется)
1. Установите Firebase CLI: `npm install -g firebase-tools`
2. Авторизуйтесь: `firebase login`
3. Инициализируйте хостинг: `firebase init hosting`
4. Выберите созданный проект.
5. Укажите `dist` как папку для деплоя.
6. Выполните: `npm run build && firebase deploy`

### Вариант Б: Vercel / Netlify
1. Загрузите код в GitHub.
2. Подключите репозиторий к Vercel/Netlify.
3. Команда сборки: `npm run build`
4. Папка вывода: `dist`
5. Переменные окружения: Добавьте `GEMINI_API_KEY` (если используете AI функции).

## 3. Роль Админа
Чтобы войти в админ-панель зайдите в Firebase Console -> Firestore -> users.
Найдите своего пользователя (после регистрации) и измените поле `role` с `"user"` на `"admin"`.

## 4. Схема БД
Схема коллекций описана в файле `firebase-blueprint.json`.
- `products`: Каталог товаров.
- `users`: Профили пользователей.
- `orders`: Заказы клиентов.
