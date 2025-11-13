import React from 'react';
import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';
import LocaleContext from '../contexts/LocaleContext';

// Komponen form login pengguna
function FormLogin({ login }) {
    // Mengambil fungsi pemilihan bahasa dari context
    const { selectLanguage } = React.useContext(LocaleContext);

    // State input email dan password menggunakan custom hook
    const [email, onEmailChange] = useInput('');
    const [password, onPasswordChange] = useInput('');

    // Handler saat form dikirim
    const onSubmitHandler = (event) => {
        event.preventDefault(); // mencegah reload halaman
        login({
            email,
            password, // kirim data login ke fungsi induk
        });
    };

    return (
        <div className='input-login'>
            {/* Form utama untuk login */}
            <form onSubmit={onSubmitHandler}>
                {/* Input email */}
                <label htmlFor='email'>Email</label>
                <input
                    type='email'
                    id='email'
                    value={email}
                    onChange={onEmailChange}
                    autoComplete='new-email'
                />

                {/* Input password dengan dukungan multi-bahasa */}
                <label htmlFor='password'>
                    {selectLanguage({ id: 'Kata Sandi', en: 'Password' })}
                </label>
                <input
                    type='password'
                    id='password'
                    value={password}
                    onChange={onPasswordChange}
                    autoComplete='new-password'
                />

                {/* Tombol submit */}
                <button type='submit'>Login</button>
            </form>
        </div>
    );
}

// Validasi props untuk memastikan fungsi login dikirim
FormLogin.propTypes = {
    login: PropTypes.func.isRequired,
};

// Ekspor komponen agar bisa digunakan di halaman lain
export default FormLogin;
