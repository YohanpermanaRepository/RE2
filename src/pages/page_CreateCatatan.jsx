import React from 'react';
import InputCatatan from '../components/input_catatan';
import ButtonAction from '../components/ButtonAction';
import LocaleContext from '../contexts/LocaleContext';
import { addNote } from '../utils/network-data';
import { useNavigate } from 'react-router-dom';
import { FiCheck } from 'react-icons/fi';
import Swal from 'sweetalert2';

// Halaman untuk menambahkan catatan baru
function AddNotePage() {
    // Mengambil fungsi pemilihan bahasa dari context
    const { selectLanguage } = React.useContext(LocaleContext);

    // Hook untuk navigasi antar halaman
    const navigate = useNavigate();

    // State untuk menyimpan data catatan baru
    const [newNote, setNewNote] = React.useState({
        title: '',
        body: ''
    });

    // Handler untuk perubahan input judul
    function onTitleChangeEventHandler(event) {
        setNewNote((prevNewNote) => ({
            ...prevNewNote,
            title: event.target.value
        }));
    }

    // Handler untuk perubahan input isi catatan (contentEditable)
    function onBodyInputEventHandler(event) {
        setNewNote((prevNewNote) => ({
            ...prevNewNote,
            body: event.target.innerHTML
        }));
    }

    // Handler untuk menyimpan catatan baru
    async function onSaveNoteHandler() {
        try {
            await addNote(newNote); // Mengirim data ke server

            // Menampilkan notifikasi sukses
            await Swal.fire({
                icon: 'success',
                title: selectLanguage({
                    id: 'Catatan berhasil disimpan!',
                    en: 'Note saved successfully!',
                }),
                confirmButtonText: selectLanguage({
                    id: 'Oke',
                    en: 'OK',
                }),
            });

            navigate('/'); // Kembali ke halaman utama
        } catch (error) {
            // Menampilkan notifikasi error jika gagal
            await Swal.fire({
                icon: 'error',
                title: selectLanguage({
                    id: 'Gagal menyimpan catatan!',
                    en: 'Failed to save note!',
                }),
                text: error.message,
                confirmButtonText: selectLanguage({
                    id: 'Oke',
                    en: 'OK',
                }),
            });
        }
    }

    return (
        <section className='add-new-page'>
            {/* Komponen input catatan */}
            <InputCatatan
                state={newNote}
                onTitleChange={onTitleChangeEventHandler}
                onBodyInput={onBodyInputEventHandler}
            />

            {/* Tombol aksi untuk menyimpan catatan */}
            <div className='add-new-page__action'>
                <ButtonAction
                    title={selectLanguage({ id: 'Simpan', en: 'Save' })}
                    onClick={onSaveNoteHandler}
                    icon={<FiCheck />}
                />
            </div>
        </section>
    );
}

export default AddNotePage;
