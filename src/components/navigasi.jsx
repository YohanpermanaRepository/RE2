import React from 'react';
import PropTypes from 'prop-types';
import ThemeContext from '../contexts/ThemeContext';
import LocaleContext from '../contexts/LocaleContext';
import { Link } from 'react-router-dom';
import { FiLogOut, FiMoon, FiSun } from 'react-icons/fi';
import { SiGoogletranslate } from 'react-icons/si';

// Komponen navigasi utama aplikasi
function Navigation({ logout, name }) {
    // Mengambil data dan fungsi dari context tema
    const { theme, toggleTheme } = React.useContext(ThemeContext);

    // Mengambil data dan fungsi dari context bahasa
    const { toggleLocale, selectLanguage } = React.useContext(LocaleContext);

    return (
        <>
            {/* Judul aplikasi yang dapat diklik ke halaman utama */}
            <h1>
                <Link to='/'>
                    {selectLanguage({ id: 'Catatanku', en: 'My Notes' })}
                </Link>
            </h1>

            {/* Navigasi hanya muncul jika pengguna sudah login */}
            {logout !== undefined && (
                <nav className='navigation'>
                    <ul>
                        <li>
                            <Link to='/archives'>
                                {selectLanguage({
                                    id: 'Daftar Arsip Catatanku',
                                    en: 'Archived MyNotes List'
                                })}
                            </Link>
                        </li>
                    </ul>
                </nav>
            )}

            {/* Tombol untuk mengganti bahasa */}
            <button className='toggle-locale' onClick={toggleLocale}>
                <SiGoogletranslate />
            </button>

            {/* Tombol untuk mengganti tema (gelap / terang) */}
            <button className='toggle-theme' onClick={toggleTheme}>
                {theme === 'light' ? <FiMoon /> : <FiSun />}
            </button>

            {/* Tombol logout, tampil jika user sudah login */}
            {logout !== undefined && (
                <button
                    className='button-logout'
                    onClick={logout}
                    title='Logout'
                >
                    <FiLogOut /> {name}
                </button>
            )}
        </>
    );
}

// Validasi properti untuk memastikan data yang dikirim sesuai
Navigation.propTypes = {
    logout: PropTypes.func,  // fungsi logout opsional
    name: PropTypes.string   // nama pengguna opsional
};

// Ekspor komponen agar dapat digunakan di bagian lain aplikasi
export default Navigation;
