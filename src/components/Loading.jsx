import React from 'react';
import { FaSpinner } from 'react-icons/fa';
import ThemeContext from '../contexts/ThemeContext';
import '../styles/style.css'; 

// Komponen animasi loading
function Loading() {
    // Mengambil tema aktif (gelap / terang) dari context
    const { theme } = React.useContext(ThemeContext);

    // Menentukan warna spinner berdasarkan tema
    const color = theme === 'dark' ? '#fbff00ff' : '#006affff';

    return (
        // Container untuk animasi spinner
        <div className='loader-container'>
            {/* Ikon spinner dengan warna yang menyesuaikan tema */}
            <FaSpinner className='spinner' style={{ color }} />
        </div>
    );
}

// Ekspor komponen agar dapat digunakan di bagian lain aplikasi
export default Loading;
