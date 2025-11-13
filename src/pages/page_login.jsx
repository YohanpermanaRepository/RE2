import React from 'react';
import PropTypes from 'prop-types';
import LocaleContext from '../contexts/LocaleContext';
import FormLogin from '../components/form_login';
import { Link } from 'react-router-dom';
import { login } from '../utils/network-data';

// Halaman login pengguna
function LoginPage({ loginSuccess }) {
    // Mengambil fungsi pemilihan bahasa dari context
    const { selectLanguage } = React.useContext(LocaleContext);

    // Handler login: memanggil API login dan menjalankan callback sukses
    async function onLogin({ email, password }) {
        const { error, data } = await login({ email, password });

        if (!error) {
            loginSuccess(data); // Jika login berhasil, simpan data user
        }
    }

    return (
        <section className='login-page'>
            {/* Judul halaman */}
            <h2>{selectLanguage({ id: 'Login', en: 'Login' })}</h2>

            {/* Form login */}
            <FormLogin login={onLogin} />

            {/* Link ke halaman registrasi jika belum punya akun */}
            <p>
                {selectLanguage({ id: 'Belum punya akun?', en: "Don't have an account?" })}{' '}
                <Link to='/register'>
                    {selectLanguage({ id: 'Buat Akun', en: 'Create Account' })}
                </Link>
            </p>
        </section>
    );
}

LoginPage.propTypes = {
    loginSuccess: PropTypes.func.isRequired
};

export default LoginPage;
