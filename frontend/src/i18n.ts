import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

const resources = {
  en: {
    translation: {
      welcome: 'Welcome to LibraAI',
      search:  'Search books, authors, topics...',
      login:   'Login',
      register: 'Register',
      logout:  'Logout',
      dashboard: 'Dashboard',
      books:   'Books',
      recommendations: 'Recommendations',
      reservations: 'Reservations',
      profile: 'Profile',
      settings: 'Settings',
      admin:   'Admin',
      librarian: 'Librarian',
      trending: 'Trending',
      newArrivals: 'New Arrivals',
      available: 'Available',
      borrowed: 'Borrowed',
      reserved: 'Reserved',
      outOfStock: 'Out of Stock',
    }
  },
  es: {
    translation: {
      welcome: 'Bienvenido a LibraAI',
      search:  'Buscar libros, autores, temas...',
      login:   'Iniciar sesión',
      register: 'Registrarse',
      dashboard: 'Panel',
      books:   'Libros',
    }
  },
  fr: {
    translation: {
      welcome: 'Bienvenue sur LibraAI',
      search:  'Rechercher des livres, auteurs, sujets...',
      login:   'Se connecter',
      register: "S'inscrire",
      dashboard: 'Tableau de bord',
      books:   'Livres',
    }
  },
}

i18n.use(initReactI18next).init({
  resources,
  lng: localStorage.getItem('libra_language') || 'en',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
})

export default i18n
