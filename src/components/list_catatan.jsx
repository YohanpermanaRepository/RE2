import React from 'react';
import NoteItem from './item_catatan';
import PropTypes from 'prop-types';
import LocaleContext from '../contexts/LocaleContext';

// Komponen untuk menampilkan daftar catatan
function NoteList({ notes }) {
    // Mengambil fungsi pemilihan bahasa dari context
    const { selectLanguage } = React.useContext(LocaleContext);

    return (
        <div>
            {/* Mengecek apakah ada catatan yang tersedia */}
            {notes?.length > 0 ? (
                <section className='notes-list'>
                    {/* Menampilkan setiap catatan menggunakan komponen NoteItem */}
                    {notes.map(({ id, title, body, createdAt }) => (
                        <NoteItem
                            key={id}
                            id={id}
                            title={title}
                            body={body}
                            createdAt={createdAt}
                        />
                    ))}
                </section>
            ) : (
                // Jika tidak ada catatan, tampilkan pesan kosong
                <section className='notes-list-empty'>
                    <p className='notes-list__empty'>
                        {selectLanguage({
                            id: 'Tidak ada catatan.',
                            en: 'No notes.'
                        })}
                    </p>
                </section>
            )}
        </div>
    );
}

// Validasi props agar data yang dikirim sesuai format
NoteList.propTypes = {
    notes: PropTypes.arrayOf(PropTypes.object).isRequired
};

// Ekspor komponen agar bisa digunakan di file lain
export default NoteList;
