import React from 'react';
import PropTypes from 'prop-types';
import parser from 'html-react-parser';
import LocaleContext from '../contexts/LocaleContext';
import { showFormattedDate } from './../utils/index';

// Komponen untuk menampilkan detail catatan
function DetailCatatan({ title, body, createdAt }) {
    // Mengambil fungsi pemilihan bahasa dari context
    const { selectLanguage } = React.useContext(LocaleContext);

    return (
        <>
            {/* Judul catatan */}
            <h3 className='detail-page__title'>{title}</h3>

            {/* Tanggal dibuat, menyesuaikan bahasa */}
            <p className='detail-page__createdAt'>
                {selectLanguage({
                    id: showFormattedDate(createdAt, 'id-ID'), // format tanggal Indonesia
                    en: showFormattedDate(createdAt, 'en-US')  // format tanggal Inggris
                })}
            </p>

            {/* Isi catatan yang bisa berisi tag HTML */}
            <div className='detail-page__body'>{parser(body)}</div>
        </>
    );
}

// Validasi properti yang wajib dikirim
DetailCatatan.propTypes = {
    title: PropTypes.string.isRequired, // judul catatan
    body: PropTypes.string.isRequired,  // isi catatan
    createdAt: PropTypes.string.isRequired // tanggal pembuatan
};

// Ekspor komponen agar dapat digunakan di file lain
export default DetailCatatan;
