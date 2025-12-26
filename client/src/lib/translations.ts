export const translations = {
  uz: {
    // Navigation & Header
    home: "Bosh sahifa",
    about: "Biz haqida",
    courses: "Kurslar",
    mentors: "Mentorlar",
    branches: "Filiallar",
    admin: "Admin Panel",
    logout: "Chiqish",
    
    // Auth
    login: "Kirish",
    password: "Parol",
    username: "Foydalanuvchi nomi",
    enterPassword: "Parolni kiriting",
    enterUsername: "Foydalanuvchi nomini kiriting",
    invalidCredentials: "Noto'g'ri foydalanuvchi nomi yoki parol",
    loginFailed: "Kirishda xato yuz berdi",
    
    // Admin Panel
    adminPanel: "Admin Panel",
    viewSite: "Saytni ko'rish",
    applications: "Ariza",
    banners: "Bannerlar",
    news: "Yangiliklar",
    content: "Kontentni tahrirlash",
    socials: "Ijtimoiy Tarmoqlar",
    partners: "Hamkorlar",
    changePassword: "Parolni o'zgartirish",
    oldPassword: "Eski parol",
    newPassword: "Yangi parol",
    confirmPassword: "Parolni tasdiqlang",
    passwordChanged: "Parol o'zgartirildi",
    passwordChangeFailed: "Parolni o'zgartirishda xato yuz berdi",
    
    // Common
    save: "Saqlash",
    cancel: "Bekor qilish",
    delete: "O'chirish",
    add: "Qo'shish",
    edit: "Tahrirlash",
    loading: "Yuklanmoqda...",
    noData: "Ma'lumot yo'q",
  },
  ru: {
    // Navigation & Header
    home: "Главная",
    about: "О нас",
    courses: "Курсы",
    mentors: "Менторы",
    branches: "Филиалы",
    admin: "Панель администратора",
    logout: "Выход",
    
    // Auth
    login: "Вход",
    password: "Пароль",
    username: "Имя пользователя",
    enterPassword: "Введите пароль",
    enterUsername: "Введите имя пользователя",
    invalidCredentials: "Неверное имя пользователя или пароль",
    loginFailed: "Ошибка при входе",
    
    // Admin Panel
    adminPanel: "Панель администратора",
    viewSite: "Просмотр сайта",
    applications: "Заявки",
    banners: "Баннеры",
    news: "Новости",
    content: "Редактировать контент",
    socials: "Социальные сети",
    partners: "Партнеры",
    changePassword: "Изменить пароль",
    oldPassword: "Старый пароль",
    newPassword: "Новый пароль",
    confirmPassword: "Подтвердите пароль",
    passwordChanged: "Пароль изменен",
    passwordChangeFailed: "Ошибка при изменении пароля",
    
    // Common
    save: "Сохранить",
    cancel: "Отмена",
    delete: "Удалить",
    add: "Добавить",
    edit: "Редактировать",
    loading: "Загрузка...",
    noData: "Нет данных",
  },
  en: {
    // Navigation & Header
    home: "Home",
    about: "About",
    courses: "Courses",
    mentors: "Mentors",
    branches: "Branches",
    admin: "Admin Panel",
    logout: "Logout",
    
    // Auth
    login: "Login",
    password: "Password",
    username: "Username",
    enterPassword: "Enter password",
    enterUsername: "Enter username",
    invalidCredentials: "Invalid username or password",
    loginFailed: "Login failed",
    
    // Admin Panel
    adminPanel: "Admin Panel",
    viewSite: "View Site",
    applications: "Applications",
    banners: "Banners",
    news: "News",
    content: "Edit Content",
    socials: "Social Links",
    partners: "Partners",
    changePassword: "Change Password",
    oldPassword: "Old Password",
    newPassword: "New Password",
    confirmPassword: "Confirm Password",
    passwordChanged: "Password changed",
    passwordChangeFailed: "Failed to change password",
    
    // Common
    save: "Save",
    cancel: "Cancel",
    delete: "Delete",
    add: "Add",
    edit: "Edit",
    loading: "Loading...",
    noData: "No data",
  },
};

export type Language = keyof typeof translations;
export type Translations = typeof translations[Language];
