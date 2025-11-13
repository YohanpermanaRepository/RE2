import React from 'react';
import PropTypes from 'prop-types';
import LocaleContext from '../contexts/LocaleContext';

// Komponen input untuk menulis catatan baru
function InputCatatan({ state, onTitleChange, onBodyInput }) {
    // Mengambil fungsi pemilihan bahasa dari context
    const { selectLanguage } = React.useContext(LocaleContext);

    return (
        <div className='tambahpage__input'>
            {/* Input judul catatan */}
            <input
                className='tambahpage__input__title'
                placeholder={selectLanguage({
                    id: 'Tulis Judul disini',
                    en: 'Write a Title here'
                })}
                value={state.title} // nilai judul berasal dari state
                onChange={onTitleChange} // ubah judul sesuai input pengguna
                spellCheck='false' // menonaktifkan pemeriksaan ejaan
            />

            {/* Area untuk menulis isi catatan */}
            <div
                className='tambahpage__input__body'
                contentEditable='true' // memungkinkan pengguna mengetik langsung
                data-placeholder={selectLanguage({
                    id: 'Tulis Catatan disini',
                    en: 'Write Notes here'
                })}
                onInput={onBodyInput} // menangani input pengguna
                spellCheck='false'
                suppressContentEditableWarning={true} // menghindari peringatan React
            ></div>
        </div>
    );
}

// Validasi props agar tipe data sesuai kebutuhan
InputCatatan.propTypes = {
    state: PropTypes.object.isRequired, // menyimpan nilai judul
    onTitleChange: PropTypes.func.isRequired, // handler perubahan judul
    onBodyInput: PropTypes.func.isRequired // handler perubahan isi catatan
};

// Ekspor komponen agar bisa digunakan di bagian lain aplikasi
export default InputCatatan;
