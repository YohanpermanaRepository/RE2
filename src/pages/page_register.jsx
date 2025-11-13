import React from 'react';
import InputRegister from '../components/input_register';
import LocaleContext from '../contexts/LocaleContext';
import { register } from '../utils/network-data';
import { Link, useNavigate } from 'react-router-dom';

// Halaman registrasi pengguna baru
function RegisterPage() {
    // Mengambil fungsi pemilihan bahasa dari context
    const { selectLanguage } = React.useContext(LocaleContext);

    // Hook untuk navigasi antar halaman
    const navigate = useNavigate();

    // Handler registrasi: memanggil API register dan navigasi ke login/home
    async function onRegisterHandler(user) {
        const { error, message } = await register(user);
        if (!error) {
            alert('User created successfully'); // Notifikasi sukses
            navigate('/'); // Navigasi ke halaman login/home
        }
    }

    return (
        <section className='register-page'>
            {/* Judul halaman registrasi */}
            <h2>{selectLanguage({ id: 'Daftar Akun', en: 'Register Account' })}</h2>

            {/* Form input registrasi */}
            <InputRegister register={onRegisterHandler} />

            {/* Link ke halaman login jika sudah punya akun */}
            <p>
                {selectLanguage({ id: 'Sudah punya akun?', en: 'Already have an account' })}{' '}
                <Link to='/'>{selectLanguage({ id: 'Login', en: 'Login' })}</Link>
            </p>
        </section>
    );
}

export default RegisterPage;
