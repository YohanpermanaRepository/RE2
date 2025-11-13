import React from 'react';
import PropTypes from 'prop-types';
import useInput from '../hooks/useInput';
import LocaleContext from '../contexts/LocaleContext';

// Komponen form untuk registrasi akun baru
function InputRegister({ register }) {
    // Mengambil fungsi pemilih bahasa dari context
    const { selectLanguage } = React.useContext(LocaleContext);

    // Menggunakan custom hook untuk setiap input agar lebih efisien
    const [name, onNameChange] = useInput('');
    const [email, onEmailChange] = useInput('');
    const [password, onPasswordChange] = useInput('');
    const [confirmPassword, onConfirmPasswordChange] = useInput('');

    // Fungsi untuk menangani pengiriman form
    const onSubmitHandler = (event) => {
        event.preventDefault(); // mencegah reload halaman

        // Validasi: pastikan password dan konfirmasi sama
        if (password !== confirmPassword) {
            return alert('Password and password confirm must be same.');
        }

        // Jika valid, kirim data ke fungsi register
        register({
            name,
            email,
            password
        });
    };

    return (
        <div className='input-buat-akun'>
            {/* Form utama untuk pendaftaran */}
            <form onSubmit={onSubmitHandler}>
                {/* Input nama pengguna */}
                <label htmlFor='name'>
                    {selectLanguage({ id: 'Nama', en: 'Name' })}
                </label>
                <input
                    type='text'
                    id='name'
                    value={name}
                    onChange={onNameChange}
                />

                {/* Input email */}
                <label htmlFor='email'>Email</label>
                <input
                    type='email'
                    id='email'
                    value={email}
                    onChange={onEmailChange}
                    autoComplete='new-email'
                />

                {/* Input password */}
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

                {/* Input konfirmasi password */}
                <label htmlFor='confirmPassword'>
                    {selectLanguage({
                        id: 'Konfirmasi Kata Sandi',
                        en: 'Confirm Password'
                    })}
                </label>
                <input
                    type='password'
                    id='confirmPassword'
                    value={confirmPassword}
                    onChange={onConfirmPasswordChange}
                    autoComplete='new-confirm-password'
                />

                {/* Tombol untuk kirim data registrasi */}
                <button type='submit'>
                    {selectLanguage({ id: 'Daftar', en: 'Register' })}
                </button>
            </form>
        </div>
    );
}

// Validasi properti untuk memastikan fungsi register dikirim
InputRegister.propTypes = {
    register: PropTypes.func.isRequired
};

// Ekspor komponen agar dapat digunakan di halaman lain
export default InputRegister;
