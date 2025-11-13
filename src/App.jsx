import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navigation from './components/navigasi';
import Home from './pages/Home';
import Archived from './pages/archive';
import AddNotePage from './pages/page_CreateCatatan';
import DetailNotePage from './pages/page_DetailCatatan';
import NotFoundPag from './pages/page_notfound';
import LocaleContext from './contexts/LocaleContext';
import ThemeContext from './contexts/ThemeContext';
import RegisterPage from './pages/page_register';
import LoginPage from './pages/page_login';
import { getUserLogged, putAccessToken } from './utils/network-data';

function App() {
  // State user, inisialisasi, locale, dan tema
  const [authedUser, setAuthedUser] = React.useState(null);
  const [initializing, setInitializing] = React.useState(true);
  const [locale, setLocale] = React.useState(localStorage.getItem('locale') || 'id');
  const [theme, setTheme] = React.useState(localStorage.getItem('theme') || 'dark');

  // Toggle bahasa antara id dan en
  const toggleLocale = () => {
    setLocale((prevLocale) => {
      const newLocale = prevLocale === 'id' ? 'en' : 'id';
      localStorage.setItem('locale', newLocale);
      return newLocale;
    });
  };

  // Fungsi untuk memilih bahasa sesuai locale
  const selectLanguage = ({ id, en }) => {
    if (id === undefined || en === undefined) {
      return 'language options is empty';
    }
    return locale === 'id' ? id : en;
  };

  // Context value untuk LocaleContext
  const localeContextValue = React.useMemo(() => {
    return {
      locale,
      toggleLocale,
      selectLanguage
    };
  }, [locale]);

  // Toggle tema antara light dan dark
  const toggleTheme = () => {
    setTheme((prevTheme) => {
      const newTheme = prevTheme === 'light' ? 'dark' : 'light';
      localStorage.setItem('theme', newTheme);
      return newTheme;
    });
  };

  // Context value untuk ThemeContext
  const themeContextValue = React.useMemo(() => {
    return {
      theme,
      toggleTheme
    };
  }, [theme]);

  // Ambil data user saat aplikasi pertama kali dijalankan
  React.useEffect(() => {
    getUserLogged().then(({ data }) => {
      setAuthedUser(data);
      setInitializing(false); // selesai inisialisasi
    });
  }, []);

  // Set atribut data-theme di HTML root untuk CSS
  React.useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Login sukses: simpan token dan ambil data user
  const onLoginSuccess = async ({ accessToken }) => {
    putAccessToken(accessToken);
    const { data } = await getUserLogged();
    setAuthedUser(data);
  };  

  // Logout user
  const onLogout = () => {
    setAuthedUser(null);
    putAccessToken(''); // hapus token
  };

  // Tampilkan null saat masih inisialisasi
  if (initializing) {
    return null;
  }

  // Jika user belum login, tampilkan halaman login/register
  if (authedUser === null) {
    return (
      <LocaleContext.Provider value={localeContextValue}>
        <ThemeContext.Provider value={themeContextValue}>
          <div className='app-container'>
            <header>
              <Navigation /> {/* Navigasi umum */}
            </header>
            <main>
              <Routes>
                <Route path='/*' element={<LoginPage loginSuccess={onLoginSuccess} />} />
                <Route path='/register' element={<RegisterPage />} />
              </Routes>
            </main>
          </div>
        </ThemeContext.Provider>
      </LocaleContext.Provider>
    );
  }

  // Jika user sudah login, tampilkan aplikasi utama
  return (
    <LocaleContext.Provider value={localeContextValue}>
      <ThemeContext.Provider value={themeContextValue}>
        <div className='app-container'>
          <header>
            <Navigation logout={onLogout} name={authedUser.name} toggleTheme={toggleTheme} />
          </header>
          <main>
            <Routes>
              <Route path='/' element={<Home />} />
              <Route path='/archives' element={<Archived />} />
              <Route path='/notes/new' element={<AddNotePage />} />
              <Route path='/notes/:id' element={<DetailNotePage />} />
              <Route path='*' element={<NotFoundPag />} /> {/* Halaman 404 */}
            </Routes>
          </main>
        </div>
      </ThemeContext.Provider>
    </LocaleContext.Provider>
  );
}

export default App;
