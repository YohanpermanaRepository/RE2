import React from 'react';
import PropTypes from 'prop-types';

// Komponen tombol serbaguna untuk berbagai aksi
function ButtonAction({ title, onClick, icon }) {
    return (
        // Elemen tombol dengan gaya 'action'
        <button
            className='action'
            type='button' // jenis tombol
            title={title} // teks yang muncul saat diarahkan kursor
            onClick={onClick} // memanggil fungsi saat diklik
        >
            {/* Menampilkan ikon dari props */}
            {icon}
        </button>
    );
}

// Menentukan tipe data props agar sesuai penggunaan
ButtonAction.propTypes = {
    title: PropTypes.string.isRequired, 
    onClick: PropTypes.func.isRequired, 
    icon: PropTypes.object.isRequired 
};

export default ButtonAction;
