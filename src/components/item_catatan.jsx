import React from 'react';
import PropTypes from 'prop-types';
import parser from 'html-react-parser';
import LocaleContext from '../contexts/LocaleContext';
import { showFormattedDate } from './../utils/index';
import { Link } from 'react-router-dom';

// Komponen untuk menampilkan ringkasan satu catatan
function NoteItem({ id, title, body, createdAt }) {
    // Mengambil fungsi pemilihan bahasa dari context
    const { selectLanguage } = React.useContext(LocaleContext);

    return (
        <article className='note-item'>
            {/* Judul catatan yang dapat diklik menuju halaman detail */}
            <h3 className='note-item__title'>
                <Link to={`/notes/${id}`}>{title}</Link>
            </h3>

            {/* Tanggal pembuatan dengan format berdasarkan bahasa */}
            <p className='note-item__createdAt'>
                {selectLanguage({
                    id: showFormattedDate(createdAt, 'id-ID'),
                    en: showFormattedDate(createdAt, 'en-US')
                })}
            </p>

            {/* Isi singkat catatan, mendukung elemen HTML */}
            <p className='note-item__body'>{parser(body)}</p>
        </article>
    );
}

// Validasi props untuk memastikan tipe data sesuai
NoteItem.propTypes = {
    id: PropTypes.string.isRequired,        // ID unik catatan
    title: PropTypes.string.isRequired,     // Judul catatan
    body: PropTypes.string.isRequired,      // Isi catatan
    createdAt: PropTypes.string.isRequired  // Tanggal pembuatan catatan
};

// Ekspor komponen agar bisa digunakan di file lain
export default NoteItem;
